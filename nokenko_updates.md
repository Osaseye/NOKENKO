# Nokenko — Full Codebase Audit & Fix Specification

**Prepared for:** Copilot-assisted remediation  
**Scope:** Doctor portal, Admin portal, shared services, architecture, security  
**Stack:** React 19 · TypeScript · Vite · Firebase (Auth, Firestore, Storage, Functions, AI Logic)

---

## How to use this document

Each issue entry contains:
- **File** — exact path from project root
- **Line / symbol** — where the bug lives
- **Severity** — `CRITICAL` (broken), `HIGH` (wrong behaviour), `MEDIUM` (UX gap), `LOW` (code quality)
- **Root cause** — what is wrong and why
- **Fix** — specific code change or pattern to apply

Issues are grouped by portal, then by file. Architecture issues are in a separate section at the end.

---

## Part 1 — Doctor Portal

---

### 1.1 `src/pages/doctor/DoctorDashboardPage.tsx`

---

#### BUG-D01 · CRITICAL · Hardcoded patient ID in Quick Add Record

**Line:** `onClick={() => navigate('/doctor/patients/1/new-record')}`

**Root cause:** The "Quick Add Record" button on the dashboard navigates to `/doctor/patients/1/new-record` with the literal string `"1"` as the patient ID. This will always open the record form for a non-existent patient.

**Fix:**
```tsx
// Remove the Quick Add Record button from the dashboard entirely,
// OR require the doctor to select a patient first. Replace with:
onClick={() => navigate('/doctor/patients')}
// and label it "Select Patient to Add Record"
```

---

#### BUG-D02 · CRITICAL · QR scan uses window.prompt() — blocks UI thread

**Line:** `const sessionId = window.prompt("Simulate Camera Scan: Enter the Patient's QR Session ID...")`

**Root cause:** `window.prompt()` is a synchronous blocking call. It freezes the React event loop, breaks on mobile browsers that suppress prompts, and is completely broken UX. It also means the scan flow never uses the real `Scanner` component from `@yudiel/react-qr-scanner`.

**Fix:** Replace with a proper modal state flow. Create a `ScanQRModal` component that uses the `Scanner` from `@yudiel/react-qr-scanner` (which is already used correctly in `PatientListPage`). The QR value from `PatientListPage` should be the pattern for the dashboard too.

---

#### BUG-D03 · HIGH · Search bar is entirely decorative

**Line:** `<input ... placeholder="Search by Patient Name, NIN, or Health ID..." type="text"/>`

**Root cause:** The search input in the header has no `value`, no `onChange`, and no search trigger. It is a non-functional UI element on the primary doctor screen.

**Fix:**
```tsx
const [searchQuery, setSearchQuery] = useState('');

// Wire up the input:
<input
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
  onKeyDown={(e) => e.key === 'Enter' && navigate(`/doctor/patients?q=${searchQuery}`)}
  ...
/>
```
Then read the `?q=` param in `PatientListPage` to pre-populate and trigger search.

---

#### BUG-D04 · HIGH · `recentPatients` has no deterministic ordering

**Line:** `setRecentPatients(patientsData.slice(0, 5))`

**Root cause:** `getMyPatients` returns patients in whatever order Firestore returns the delegated access requests — not by last visit or last record date. The "Recent Activity" table is therefore arbitrary.

**Fix:** After fetching patients, sort by `createdAt` of the access request descending, or add a `lastVisit` timestamp to each access request document updated when a doctor views a patient.

---

#### BUG-D05 · MEDIUM · No audit log on manual code access attempt

**Root cause:** When a doctor uses the manual code modal and successfully finds a patient, there is no audit log entry created for the access attempt — successful or failed. This is a compliance gap.

**Fix:** After `checkActiveAccess` resolves (either true or false), call `createAuditLog` from `api/auditService.ts`:
```ts
await createAuditLog(
  user.uid, 'provider', 'PATIENT_SEARCH_ATTEMPT',
  'user', patient.uid,
  { method: 'manual_code', success: hasAccess }
);
```

---

### 1.2 `src/pages/doctor/DoctorAuditLogPage.tsx`

---

#### BUG-D06 · CRITICAL · Two incompatible `AuditLog` types being mixed

**Root cause:** There are two completely different `AuditLog` interfaces in the codebase:

- `src/services/api/auditService.ts` — fields: `actorId`, `actorRole`, `action`, `resourceType`, `resourceId`, `timestamp` (ISO string), `metadata`
- `src/services/db/auditService.ts` — fields: `userId`, `action`, `details`, `timestamp` (Firestore Timestamp), `resourceType`, `status`, `ipAddress`

`DoctorAuditLogPage` imports `AuditLog` from `@/types` (yet a third definition in `src/types/index.ts`) and calls `getUserAuditHistory` from `api/auditService.ts`. The table then accesses `log.resourceId` and formats `log.timestamp` as an ISO string — but the Firestore documents being written by `AuditTrailPage` use the db schema with `userId` and `details`.

**Fix:** Consolidate to a single canonical type. Recommend keeping the `db/auditService.ts` schema (Firestore Timestamp is correct for server writes) and updating `api/auditService.ts` to match:

```ts
// Canonical AuditLog — src/types/schema.ts (add here, delete from types/index.ts)
export interface AuditLog {
  id: string;
  actorId: string;        // who performed the action
  userId: string;         // who the action affected (the patient)
  actorRole: UserRole;
  action: string;
  details: string;
  resourceType: string;
  resourceId?: string;
  timestamp: Timestamp;
  ipAddress?: string;
  status: 'success' | 'failure' | 'warning';
}
```

---

#### BUG-D07 · HIGH · `formatDateTime(log.timestamp)` will throw on Firestore Timestamps

**Line:** `<td ...>{formatDateTime(log.timestamp)}</td>`

**Root cause:** `formatDateTime` in `dateFormatter.ts` only handles `string | Date` — it does `new Date(date)` which fails silently (returns Invalid Date) for a Firestore `Timestamp` object. Use `getSafeDate()` instead:

```tsx
import { getSafeDate, formatDateTime } from '@/utils/dateFormatter';
// in render:
{formatDateTime(getSafeDate(log.timestamp))}
```

---

#### BUG-D08 · HIGH · All filter buttons are decorative

**Lines:** Filter chips for "All Actions", "Viewed Records", "Added Prescription", "Last 30 Days"

**Root cause:** None of these buttons have `onClick` handlers. They cannot filter anything. The search input also has no `onChange`.

**Fix:** Wire up client-side filtering:
```tsx
const [actionFilter, setActionFilter] = useState<string>('all');
const [searchTerm, setSearchTerm] = useState('');

const filteredLogs = useMemo(() =>
  logs.filter(log => {
    const matchesAction = actionFilter === 'all' || log.action.includes(actionFilter.toUpperCase());
    const matchesSearch = !searchTerm ||
      log.resourceId?.includes(searchTerm) ||
      log.action.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesAction && matchesSearch;
  }), [logs, actionFilter, searchTerm]
);
```

---

#### BUG-D09 · MEDIUM · Hardcoded record count and IP address

**Lines:**
- `"Showing 1-15 of 124 entries"` — never reflects real data
- `String((log.metadata as any)?.ip || '192.168.x.x')` — fake fallback IP

**Fix:**
```tsx
// Real count:
`Showing 1-${Math.min(filteredLogs.length, 15)} of ${filteredLogs.length} entries`

// IP — only show if it exists, otherwise omit:
{(log.metadata as any)?.ip ?? '—'}
```

---

### 1.3 `src/pages/doctor/DoctorSettingsPage.tsx`

---

#### BUG-D10 · CRITICAL · "Save All Settings" footer button has no onClick

**Line:** `<button className="...">Save All Settings</button>` (footer area)

**Root cause:** There are two save mechanisms on this page: the `handleSave` button at the top of the profile section, and a "Save All Settings" button at the very bottom. The bottom button has no `onClick`. Any user who scrolls to the bottom and clicks it will see no feedback and nothing will save.

**Fix:**
```tsx
<button onClick={handleSave} disabled={isSaving} className="...">
  {isSaving ? 'Saving...' : 'Save All Settings'}
</button>
```

---

#### BUG-D11 · CRITICAL · "Change Password" has zero implementation

**Lines:** The password change form with "Current Password", "New Password", and "Change Password" button

**Root cause:** The "Change Password" button fires no function. Firebase Auth requires calling `updatePassword(currentUser, newPassword)` after re-authenticating with `reauthenticateWithCredential`. None of this is wired up.

**Fix:**
```tsx
const handleChangePassword = async () => {
  if (!auth.currentUser || !currentPassword || !newPassword) return;
  try {
    const credential = EmailAuthProvider.credential(auth.currentUser.email!, currentPassword);
    await reauthenticateWithCredential(auth.currentUser, credential);
    await updatePassword(auth.currentUser, newPassword);
    toast.success('Password updated successfully');
  } catch (err: any) {
    toast.error(err.message);
  }
};
```

---

#### BUG-D12 · HIGH · `facility` type mismatch crashes settings load

**Line:** `'facility.name': formData.facilityName` in `handleSave`

**Root cause:** The `UserProfile.facility` type is `string | { name: string; address?: string }`. When `handleSave` runs `updateDoc` with `'facility.name': value`, Firestore will merge this into the object form — but when the profile is loaded in `useEffect`, the code does `user.facility?.name` which will be `undefined` if `facility` was stored as a plain string (as done in `AdminRegisterPage` which writes `facility: formData.hospitalName`).

**Fix:** Normalise facility on load:
```ts
const facilityName = typeof user.facility === 'string'
  ? user.facility
  : user.facility?.name ?? '';
setFormData(prev => ({ ...prev, facilityName }));
```
And always write as object in `handleSave`:
```ts
facility: { name: formData.facilityName, address: formData.facilityAddress }
```

---

#### BUG-D13 · MEDIUM · Photo upload is mocked

**Line:** `onChange={handlePhotoUpload}` where `handlePhotoUpload` calls `toast.success("Profile photo updated! (Mock)")`

**Root cause:** The profile photo change for doctors is not implemented. The same `updateProfilePhoto` utility exists in `api/authService.ts` and is used in `EditProfilePage` for citizens.

**Fix:** Reuse the existing utility:
```tsx
const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file || !user?.uid) return;
  try {
    const url = await updateProfilePhoto(user.uid, file);
    toast.success('Photo updated');
  } catch {
    toast.error('Failed to upload photo');
  }
};
```

---

#### BUG-D14 · MEDIUM · "Discard Changes" button does nothing

**Line:** `<button className="...">Discard Changes</button>` (no onClick)

**Fix:** Reset form to original loaded values:
```tsx
<button onClick={() => setFormData(originalFormData)}>Discard Changes</button>
```
Store `originalFormData` in a ref when the profile loads.

---

### 1.4 `src/pages/doctor/DoctorOnboardingPage.tsx`

---

#### BUG-D15 · CRITICAL · File upload uses alert() — blocks browser

**Line:** `onChange={() => alert("File Mock Uploaded!")}`

**Root cause:** `alert()` is synchronous and blocks the JS thread. On mobile browsers (and some modern desktop browsers), `alert()` is suppressed entirely so nothing happens at all.

**Fix:** Replace with a state-based confirmation:
```tsx
const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

onChange={(e) => {
  const file = e.target.files?.[0];
  if (file) setUploadedFileName(file.name);
}}

// In JSX, show the file name:
{uploadedFileName && <p className="text-green-600 text-sm mt-2">✓ {uploadedFileName}</p>}
```

---

#### BUG-D16 · HIGH · Onboarding does not guard duplicate submission

**Root cause:** If the doctor clicks "Complete Setup" twice quickly, `handleSubmit` can fire twice, causing two `updateDoc` calls. There is a loading guard (`isLoading`) but it's only set to `true` inside the async function — a very fast double-click can fire two calls before the state update.

**Fix:** Add a `useRef` flag:
```ts
const isSubmittingRef = useRef(false);

const handleSubmit = async () => {
  if (isSubmittingRef.current) return;
  isSubmittingRef.current = true;
  // ... rest of function
  isSubmittingRef.current = false;
};
```

---

### 1.5 `src/pages/doctor/PatientListPage.tsx`

---

#### BUG-D17 · CRITICAL · QR scan value not parsed as JSON

**Root cause:** The QR codes generated in `QrScanPage.tsx` encode:
```ts
value={JSON.stringify({ sessionId, patientId: currentUser?.uid })}
```
But in `PatientListPage`, `handleScan` passes the raw string directly to `searchWithTerm()`, which treats it as a NIN/email/phone search term. The JSON string `{"sessionId":"scan_abc","patientId":"xyz"}` will match nothing.

**Fix:**
```tsx
const handleScan = (detectedCodes: any[]) => {
  if (!detectedCodes?.length) return;
  const raw = detectedCodes[0].rawValue;
  try {
    const parsed = JSON.parse(raw);
    if (parsed.patientId) {
      // Direct UID lookup — skip search, check access directly
      handleDirectPatientAccess(parsed.patientId, parsed.sessionId);
      return;
    }
  } catch {
    // Not JSON, treat as manual search term
  }
  searchWithTerm(raw);
};

const handleDirectPatientAccess = async (patientId: string, sessionId: string) => {
  // 1. Mark session as scanned
  await updateDoc(doc(db, 'qr_sessions', sessionId), { status: 'scanned' });
  // 2. Check access, navigate if approved
  const hasAccess = await checkActiveAccess(currentUser!.uid, patientId);
  if (hasAccess) navigate(`/doctor/patients/${patientId}`);
  else toast.error('No active access grant for this patient');
};
```

---

#### BUG-D18 · HIGH · Access approval is never updated in real time

**Root cause:** After the doctor searches for a patient and sends an access request, `requestStatus` is set to `'none'` and never updated. If the patient approves the request in their session, the doctor's UI still shows "ACCESS RESTRICTED" until they manually refresh and re-search.

**Fix:** After calling `requestPatientAccess`, subscribe to the created request document:
```ts
const { id: requestId } = await requestPatientAccess(...);
const unsubscribe = subscribeToRequestStatus(requestId, (status) => {
  setRequestStatus(status as any);
  if (status === 'approved') unsubscribe();
});
// Clean up on component unmount
```
`subscribeToRequestStatus` already exists in `doctorService.ts`.

---

### 1.6 `src/pages/doctor/PatientDetailPage.tsx`

---

#### BUG-D19 · CRITICAL · Hardcoded Google CDN avatar URLs

**Lines:**
```tsx
style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXu...")' }}
```
Both the patient header avatar and the sidebar avatar use hardcoded `lh3.googleusercontent.com` URLs. These are Google's internal AIDA image CDN and will 404 in production.

**Fix:** Replace with the actual patient's `photoURL` from `patientProfile`:
```tsx
style={{
  backgroundImage: patientProfile?.photoURL
    ? `url("${patientProfile.photoURL}")`
    : undefined
}}
// If no photoURL, show initials fallback div instead
```

---

#### BUG-D20 · HIGH · `DoctorLayout` mobile header shows hardcoded initials "DO"

**File:** `src/components/layout/DoctorLayout.tsx`  
**Line:** `<div ...>DO</div>`

**Root cause:** The mobile top bar shows the string `"DO"` as doctor initials for every doctor. The `currentUser` is available from `useAuth()`.

**Fix:**
```tsx
const { currentUser } = useAuth();
const initials = currentUser?.displayName
  ?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() ?? 'DR';
// In JSX:
<div ...>{initials}</div>
```

---

#### BUG-D21 · HIGH · `RecordItem` component defined at bottom of a 600-line file

**Root cause:** The `RecordItem` helper component is defined at the very bottom of `PatientDetailPage.tsx` as a local function. This makes the file enormous, prevents reuse, and breaks IDE "go to definition" navigation.

**Fix:** Extract to `src/components/features/records/RecordItem.tsx`.

---

#### BUG-D22 · HIGH · Analytics and Prescriptions tabs always empty

**Root cause:** The `analytics` sidebar view renders only `"No analytics data available"`. The `prescriptions` view filters `records` for type `'prescription'` but `createClinicalRecord` stores the type as the `recordType` form field value (`'vitals'`, `'diagnosis'`, `'lab'`, `'prescription'`). The filter `r.type === 'prescription'` should work — but the Firestore query in `getUserRecords` has no filter on type, so all records are fetched and then filtered client-side. The real issue is `createClinicalRecord` sets `type: data.recordType` but the `HealthRecord` type definition only allows specific values: `'lab_result' | 'clinical_note' | 'imaging' | 'device_data' | 'manual_entry' | 'prescription' | 'vitals'`. The form value `'prescription'` does match, but the `'diagnosis'` option maps to a non-valid type.

**Fix the type mismatch:**
```ts
// In NewClinicalRecordPage, map recordType form values to schema types:
const typeMap: Record<string, HealthRecord['type']> = {
  vitals: 'vitals',
  diagnosis: 'clinical_note',
  lab: 'lab_result',
  prescription: 'prescription',
};
// Use typeMap[recordType] when calling createClinicalRecord
```

---

### 1.7 `src/pages/doctor/RecordDetailPage.tsx`

---

#### BUG-D23 · CRITICAL · Entire page is placeholder — no data fetching

**Root cause:** `RecordDetailPage` destructures `{ id, recordId }` from `useParams()` but never fetches any data. Every field displays `--`. There is no `useEffect`, no Firestore call, no state for the record.

**Fix:**
```tsx
const [record, setRecord] = useState<HealthRecord | null>(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
  if (!recordId) return;
  const fetchRecord = async () => {
    try {
      const snap = await getDoc(doc(db, 'records', recordId));
      if (snap.exists()) setRecord(snap.data() as HealthRecord);
    } finally {
      setLoading(false);
    }
  };
  fetchRecord();
}, [recordId]);
```
Then replace all `--` placeholders with `record?.fieldName ?? '--'`.

---

### 1.8 `src/pages/doctor/NewClinicalRecordPage.tsx`

---

#### BUG-D24 · HIGH · Draft is saved to localStorage but never restored

**Line:** `localStorage.setItem(`clinical_draft_${id}`, JSON.stringify(draftData))`

**Root cause:** The draft is saved but there is no `useEffect` on mount that reads from `localStorage` and restores the form state. Every time the doctor navigates away and back, the draft is silently lost from the UI (even though it was saved).

**Fix:**
```tsx
useEffect(() => {
  const saved = localStorage.getItem(`clinical_draft_${id}`);
  if (saved) {
    const draft = JSON.parse(saved);
    setFormData(f => ({ ...f, ...draft }));
    setMedications(draft.medications ?? []);
    setRecordType(draft.recordType ?? 'vitals');
    toast.info('Draft restored', { duration: 2000 });
  }
}, [id]);
```

---

#### BUG-D25 · HIGH · "Last draft saved at 10:45 AM" is hardcoded

**Root cause:** The timestamp shown in the finalization section never reflects the actual save time.

**Fix:**
```tsx
const [lastDraftSaved, setLastDraftSaved] = useState<Date | null>(null);

// In handleSaveDraft:
setLastDraftSaved(new Date());

// In JSX:
{lastDraftSaved
  ? `Last draft saved at ${lastDraftSaved.toLocaleTimeString()}`
  : 'No draft saved yet'}
```

---

#### BUG-D26 · MEDIUM · ICD-11 code search has no implementation

**Root cause:** The "ICD-11 Code Search" input collects text but never queries any ICD API or local dataset. Doctors have no way to look up real diagnosis codes.

**Recommendation:** Integrate the free WHO ICD-11 API (`https://icd11.who.int/icdapi`) or maintain a local subset of common ICD-11 codes in Firestore. At minimum, add a note in the UI: "Manual entry — enter the full ICD-11 code."

---

---

## Part 2 — Admin Portal

---

### 2.1 `src/pages/admin/AdminDashboardPage.tsx`

---

#### BUG-A01 · CRITICAL · Tailwind CSS variable for border color does not exist

**Line:** `style={{ borderLeftColor: `var(--tw-${stat.color}-500)` }}`

**Root cause:** Tailwind does not generate CSS custom properties named `--tw-{color}-500`. These variables do not exist at runtime. The coloured left borders on all stat cards are invisible (transparent).

**Fix:** Use a lookup object with explicit Tailwind classes or inline hex values:
```tsx
const borderColors: Record<string, string> = {
  emerald: '#10b981',
  blue: '#3b82f6',
  amber: '#f59e0b',
  indigo: '#6366f1',
};

// In JSX:
style={{ borderLeftColor: borderColors[stat.color] }}
```
Or use `borderLeft: `4px solid ${borderColors[stat.color]}``.

---

#### BUG-A02 · HIGH · Activity chart is a permanent placeholder

**Root cause:** The main content area of the admin dashboard shows a dashed border with "Activity Chart Visualization — Coming in next update". This is visible to every hospital admin on every visit.

**Fix:** Implement a basic Chart.js line chart showing the count of access requests per day for the past 7 days — this data is already available from `getHospitalRequests`. Even a simple bar chart showing doctor count / patient count / active connections is better than the placeholder.

---

#### BUG-A03 · HIGH · `getHospitalDoctors` returns ALL doctors in the system

**File:** `src/services/api/adminService.ts`  
**Lines:**
```ts
// Query for all providers regardless of hospitalId (to include legacy accounts)
const q = query(collection(db, USERS_COLLECTION), where('role', '==', 'provider'));
```

**Root cause:** The comment acknowledges this is intentional but it is a serious multi-tenancy bug. Every hospital admin sees every doctor from every hospital. Hospital A can see Hospital B's medical staff.

**Fix:**
```ts
export const getHospitalDoctors = async (hospitalId: string): Promise<UserProfile[]> => {
  const q = query(
    collection(db, USERS_COLLECTION),
    where('role', '==', 'provider'),
    where('hospitalId', '==', hospitalId)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => doc.data() as UserProfile);
};
```
Firestore requires a composite index on `(role, hospitalId)` — add to `firestore.indexes.json`.

---

### 2.2 `src/pages/admin/DoctorManagementPage.tsx`

---

#### BUG-A04 · CRITICAL · New doctor password shown via alert()

**Lines:**
```ts
alert(`Doctor created! \n\nEmail: ${result.email}\nPassword: ${result.password}\n\nPlease save these credentials securely.`);
```

**Root cause:** `alert()` is synchronous, blocking, suppressed on mobile, not copyable on some browsers, and the password appears in browser console logs if devtools is open. This is both a UX failure and a minor security concern.

**Fix:** Show the credentials in a proper modal with a copy-to-clipboard button:
```tsx
const [createdDoctor, setCreatedDoctor] = useState<{ email: string; password: string } | null>(null);

// After create success:
setCreatedDoctor({ email: result.email, password: result.password });

// Render a CredentialsModal:
{createdDoctor && (
  <CredentialsModal
    email={createdDoctor.email}
    password={createdDoctor.password}
    onClose={() => setCreatedDoctor(null)}
  />
)}
```

---

#### BUG-A05 · HIGH · Toggle doctor status is not implemented

**Line:** `toast('Status toggling coming soon', { icon: 'ℹ️' })`

**Root cause:** The `toggleStatus` function shows a toast but does nothing. There is no way for hospital admins to disable a doctor's access.

**Fix:** Implement `disableDoctorAccount` from `adminService.ts` (the function exists but is never called):
```ts
const toggleStatus = async (doctor: UserProfile) => {
  const confirm = window.confirm(`Disable ${doctor.displayName}'s account?`);
  if (!confirm) return;
  await disableDoctorAccount(doctor.uid);
  // Refresh list
  fetchDoctors();
};
```
Also update `disableDoctorAccount` to use Firestore Security Rules or a Cloud Function to also disable the Firebase Auth account (client SDK cannot disable other users).

---

#### BUG-A06 · HIGH · `createdAt` Timestamp conversion will throw

**Line:** `new Date((doctor.createdAt as any)?.seconds * 1000 || Date.now())`

**Root cause:** If `doctor.createdAt` is `undefined` (which can happen for legacy accounts or accounts created via secondary auth that missed the Firestore write), `?.seconds` returns `undefined`, `undefined * 1000` is `NaN`, and `NaN || Date.now()` falls through to `Date.now()` — silently showing "today" for all such doctors. This is tolerable but misleading.

**Fix:** Use `getSafeDate()`:
```tsx
import { getSafeDate, formatDate } from '@/utils/dateFormatter';
// In card:
{formatDate(getSafeDate(doctor.createdAt))}
```

---

### 2.3 `src/pages/admin/PatientAccessPage.tsx`

---

#### BUG-A07 · HIGH · Delegate doctor fires immediately on dropdown select

**Line:** `onChange={(e) => { const val = e.target.value; if(val) { handleDelegate(req.id!, val); e.target.value = ""; } }}`

**Root cause:** Selecting a doctor from the dropdown immediately calls `delegatePatientAccess` with no confirmation. This can cause accidental grants of patient data access.

**Fix:** Add a confirmation step:
```tsx
onChange={async (e) => {
  const doctorId = e.target.value;
  if (!doctorId) return;
  const doctor = doctors.find(d => d.uid === doctorId);
  const confirmed = window.confirm(
    `Grant Dr. ${doctor?.displayName} access to this patient's records?`
  );
  if (confirmed) await handleDelegate(req.id!, doctorId);
  e.target.value = '';
}}
```

Or better: use a proper confirmation modal instead of `window.confirm`.

---

#### BUG-A08 · HIGH · Debounced live search has no cleanup on unmount

**Lines:**
```ts
useEffect(() => {
  if (!searchTerm) { ... return; }
  const delayDebounceFn = setTimeout(async () => {
    setSearching(true);
    // ...
  }, 500);
  return () => clearTimeout(delayDebounceFn);
}, [searchTerm, requests]);
```

**Root cause:** The `return () => clearTimeout(delayDebounceFn)` only cancels the timeout — it does not cancel the in-flight async Firestore call. If the component unmounts while the fetch is running, `setSearchResult` and `setSearching` will be called on an unmounted component.

**Fix:**
```ts
useEffect(() => {
  let cancelled = false;
  const timer = setTimeout(async () => {
    setSearching(true);
    try {
      const result = await searchPatient(searchTerm);
      if (!cancelled) setSearchResult(result);
    } finally {
      if (!cancelled) setSearching(false);
    }
  }, 500);
  return () => {
    cancelled = true;
    clearTimeout(timer);
  };
}, [searchTerm, requests]);
```

---

#### BUG-A09 · MEDIUM · Rejected requests can be re-requested endlessly

**Root cause:** `requestPatientAccess` only checks for existing `pending` requests before creating a new one. A `rejected` request allows a new request to be submitted immediately. A hospital admin could spam a patient with repeated requests after being denied.

**Fix:**
```ts
const q = query(
  collection(db, ACCESS_REQUESTS_COLLECTION),
  where('requesterId', '==', requesterId),
  where('patientId', '==', patientId),
  where('status', 'in', ['pending', 'rejected']) // block both
);
```
For `rejected`, surface a message: "This patient previously declined access. Contact them directly."

---

### 2.4 `src/pages/admin/DoctorDetailPage.tsx`

---

#### BUG-A10 · CRITICAL · Activity Log tab is entirely hardcoded

**Lines:**
```tsx
{[1, 2, 3].map((i) => (
  <div key={i} ...>
    <p>Account profile updated</p>
    <p>2 days ago</p>
  </div>
))}
```

**Root cause:** The Activity Log tab for a doctor in the admin panel shows three hardcoded "Account profile updated — 2 days ago" entries for every single doctor.

**Fix:** Fetch real audit logs for the doctor:
```tsx
const [activityLogs, setActivityLogs] = useState<AuditLog[]>([]);

useEffect(() => {
  if (activeTab !== 'activity' || !id) return;
  getUserAuditHistory(id).then(setActivityLogs);
}, [activeTab, id]);
```

---

#### BUG-A11 · HIGH · Patients and Files tabs are permanent placeholders

**Root cause:** Tabs "Connected Patients" and "Files & Permissions" show placeholder content for every doctor with no implementation path.

**Fix for Patients tab:** Query `access_requests` where `delegatedDoctorIds array-contains doctor.uid` and status is `approved`, then resolve each `patientId` to a user profile. Display in a simple table matching the style of the other tabs.

---

### 2.5 `src/components/layout/AdminSidebar.tsx`

---

#### BUG-A12 · CRITICAL · Two nav links route to non-existent pages

**Lines:**
```tsx
{ name: 'Manage Patients', path: '/admin/patients', icon: Users },
{ name: 'Requests', path: '/admin/requests', icon: FileCheck2 },
```

**Root cause:** Neither `/admin/patients` nor `/admin/requests` is defined as a route in `App.tsx`. Clicking these links navigates to a blank page (React Router renders nothing for unmatched routes since there is no `<Route path="*">` catch-all).

**Fix:**
- Replace `/admin/patients` with `/admin/access` (the `PatientAccessPage` which handles patient access management)
- Remove the `/admin/requests` link — requests are handled within `PatientAccessPage`
- OR add a separate `RequestsPage` and register the route in `App.tsx`

Note: `AdminSidebar.tsx` is a completely different component from `HospitalAdminSidebar.tsx`. The `HospitalAdminLayout` uses `HospitalAdminSidebar` which has the correct routes. The broken `AdminSidebar` appears to be used in `AdminDashboardLayout` but `AdminDashboardLayout` itself is never referenced in `App.tsx` — so this entire layout/sidebar pair is dead code.

**Fix:** Delete `AdminDashboardLayout.tsx` and `AdminSidebar.tsx` — they are unused. Verify `HospitalAdminLayout` is the only admin layout (it is in `App.tsx`).

---

### 2.6 `src/pages/admin/AdminSettingsPage.tsx`

---

#### BUG-A13 · HIGH · All settings inputs are permanently disabled

**Root cause:** Every `<input>` in the settings page has `disabled` applied. There is no edit mode, no save button, and no way to update any setting. This page is read-only with no indication that it is read-only.

**Fix:** Add an edit mode toggle:
```tsx
const [editMode, setEditMode] = useState(false);

// Each input:
<input disabled={!editMode} ... />

// Toggle button:
<button onClick={() => editMode ? handleSave() : setEditMode(true)}>
  {editMode ? 'Save Changes' : 'Edit Settings'}
</button>
```

---

---

## Part 3 — Shared Services & Security

---

### 3.1 `src/services/api/adminService.ts`

---

#### BUG-S01 · CRITICAL · Plain-text password stored in Firestore

**Lines:**
```ts
const doctorProfile: UserProfile = {
  ...
  tempPassword: password,
  ...
};
await setDoc(doc(db, USERS_COLLECTION, newDoctorUid), doctorProfile);
```

**Root cause:** The temporary doctor password is written in plain text to a Firestore document. Current Firestore rules grant `allow read: if isAuthenticated()` on the `users` collection — meaning **any logged-in patient can read any doctor's plain-text password**.

**Fix (short term):** Restrict reading of `tempPassword` in Firestore rules:
```
match /users/{userId} {
  allow read: if isOwner(userId) || isAdmin();
  // Remove the broad authenticated read
}
```

**Fix (long term):** Never store passwords in Firestore. Use Firebase Auth's password reset email flow to deliver initial credentials. Alternatively, store a one-time-use token hash instead of the raw password.

---

#### BUG-S02 · HIGH · Two `createDoctorAccount` implementations

**Root cause:** Both `src/services/api/adminService.ts` and `src/services/api/authService.ts` export a function named `createDoctorAccount`. They have different signatures, different secondary app handling, and different Firestore profile structures. `DoctorManagementPage` imports from `adminService.ts` but `authService.ts` version also exists and could be imported accidentally.

**Fix:** Delete the implementation in `authService.ts` — it was superseded. Keep only `adminService.ts` version. Add a JSDoc comment to the remaining version.

---

#### BUG-S03 · HIGH · Secondary Firebase app never cleaned up

**Lines:**
```ts
let secondaryApp;
try {
  secondaryApp = getApp(SECONDARY_APP_NAME);
} catch (e) {
  secondaryApp = initializeApp(firebaseConfig, SECONDARY_APP_NAME);
}
// ... deleteApp is commented out
```

**Root cause:** Each call to `createDoctorAccount` creates (or reuses) a secondary Firebase app to avoid session conflicts. The `deleteApp` call is commented out. Over many doctor creations, this accumulates open app instances with open Auth listeners.

**Fix:** Always delete the secondary app after use:
```ts
try {
  await secondaryAuth.signOut();
} finally {
  await deleteApp(secondaryApp);
}
```

---

#### BUG-S04 · MEDIUM · `generateTemporaryPassword` uses non-cryptographic random

**Line:** `return Math.random().toString(36).slice(-8) + "!Aa1"`

**Root cause:** `Math.random()` is not cryptographically secure. For passwords, use:
```ts
const generateTemporaryPassword = (): string => {
  const array = new Uint8Array(12);
  crypto.getRandomValues(array);
  return Array.from(array, b => b.toString(16).padStart(2, '0')).join('').slice(0, 12) + '!Aa';
};
```

---

### 3.2 `src/services/db/doctorService.ts`

---

#### BUG-S05 · HIGH · QR session expiry is never enforced

**Root cause:** `QrScanPage` sets `expiresAt: new Date(Date.now() + 5 * 60 * 1000)` on QR sessions. The `searchPatient` function queries `where('status', '==', 'waiting')` but never checks `expiresAt`. A doctor can use a QR code from hours or days ago to access a patient.

**Fix:**
```ts
const qCode = query(
  qrRef,
  where('manualCode', '==', searchTerm),
  where('status', '==', 'waiting'),
  where('expiresAt', '>', new Date()) // enforce expiry
);
```
Also add a Cloud Function scheduled job (or use `onDelete` trigger) to clean up expired sessions.

---

#### BUG-S06 · HIGH · `searchPatient` has no rate limiting or access control

**Root cause:** Any authenticated user can call `searchPatient` with any string and enumerate patients by NIN, email, phone, or Nokenko ID. There is no rate limiting, no audit log, and no restriction based on role.

**Fix:** Move patient search to a Cloud Function that:
1. Validates the caller is a `provider` or `hospital_admin`
2. Creates an audit log entry for every search
3. Applies rate limiting (Firebase App Check + custom quota tracking)

---

#### BUG-S07 · HIGH · `getMyPatients` makes N+1 Firestore reads

**Root cause:**
```ts
const patientPromises = patientIds.map(pid => getDoc(doc(userRef, pid)));
const patientSnaps = await Promise.all(patientPromises);
```
For 20 patients this is 20 individual reads. Firestore bills per read.

**Fix:** Use `in` queries in chunks of 30:
```ts
const chunks = [];
for (let i = 0; i < patientIds.length; i += 30) {
  chunks.push(patientIds.slice(i, i + 30));
}
const results = await Promise.all(
  chunks.map(chunk =>
    getDocs(query(collection(db, USERS_COLLECTION), where('uid', 'in', chunk)))
  )
);
const patients = results.flatMap(snap => snap.docs.map(d => d.data() as UserProfile));
```

---

#### BUG-S08 · MEDIUM · `requestPatientAccess` silently swallows notification failures

**Lines:**
```ts
try {
  await addDoc(collection(db, 'notifications'), { ... });
} catch (e) {
  console.error("Failed to send notification", e);
}
```

**Root cause:** If the notification write fails (Firestore rules, quota, network), the access request is still created but the patient never receives an in-app notification. Since the entire patient approval flow depends on this notification, a silent failure here breaks consent.

**Fix:** Surface the failure to the caller:
```ts
// Don't swallow — let the caller decide how to handle
await addDoc(collection(db, 'notifications'), { ... });
// If this throws, the whole requestPatientAccess should surface it
```
Or implement a retry via Cloud Function trigger: `onDocumentCreated` for `access_requests` → create the notification server-side.

---

### 3.3 `src/services/db/twinService.ts`

---

#### BUG-S09 · CRITICAL · AI JSON parsing is unguarded

**Lines:**
```ts
const text = result.response.text();
const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
const analysis = JSON.parse(jsonStr);
```

**Root cause:** Gemini can (and frequently does) return malformed JSON, extra commentary before/after the JSON block, or truncated responses. `JSON.parse()` of invalid JSON throws synchronously, crashing the entire `regenerateTwinAnalysis` call with an unhandled error.

**Fix:**
```ts
let analysis: any;
try {
  // More robust extraction: find the first { and last }
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error('No JSON object in response');
  analysis = JSON.parse(jsonMatch[0]);
} catch (err) {
  console.error('Failed to parse AI response:', text, err);
  // Graceful fallback: no update, log and return null
  return null;
}
// Validate required fields before using
if (typeof analysis.overallScore !== 'number') return null;
```

---

#### BUG-S10 · CRITICAL · Client-side twin writes race with Cloud Function

**Root cause:** `createClinicalRecord` in `recordService.ts` writes to `/twins/{twinId}` directly from the client after creating a record. The Cloud Function `onHealthRecordCreated` triggers on the same record creation and also writes to `/twins/{twinId}`. These are concurrent writes with no locking mechanism. The last write wins — and since the Cloud Function may take a few seconds, the client's write will often be overwritten with the Cloud Function's mock analysis (which uses hardcoded `mockText` and has nothing to do with the actual record data).

**Fix:** Remove the twin update from `recordService.ts:createClinicalRecord` entirely. The Cloud Function should be the single writer. Update the Cloud Function to use real AI analysis instead of the mock text.

---

### 3.4 `firestore.rules`

---

#### BUG-S11 · CRITICAL · All authenticated users can read all user profiles

**Lines:**
```
match /users/{userId} {
  allow read: if isAuthenticated();
```

**Root cause:** This rule was added with a comment "// SIMPLIFIED READ RULES FOR DEBUGGING" — it was never reverted. Any logged-in patient can query any other user's profile, including `nin` (National Identity Number), `genotype`, `bloodType`, `emergencyContact`, and `tempPassword`.

**Fix:**
```
match /users/{userId} {
  // Owner can always read their full profile
  allow read: if isOwner(userId);
  
  // Providers and admins can read profiles of patients they have access to
  // (enforced at application layer — Firestore can't do cross-collection join checks easily)
  // Use field-level security with Firebase Extension or Cloud Function for strict enforcement
  allow read: if isProvider() || isAdmin();
  
  // Public read of non-sensitive fields only via a subcollection or Cloud Function
}
```
The proper long-term solution is to split sensitive fields into a `/users/{userId}/private/data` subcollection with strict owner-only rules.

---

#### BUG-S12 · HIGH · QR sessions readable by everyone

**Lines:**
```
match /qr_sessions/{sessionId} {
  allow read: if isAuthenticated();
```

**Root cause:** Any authenticated user can query ALL QR sessions, including `manualCode` and `patientId`. A malicious user could enumerate all active QR codes and attempt to use them.

**Fix:**
```
match /qr_sessions/{sessionId} {
  // Patients can read their own sessions
  allow read: if isAuthenticated() && resource.data.patientId == request.auth.uid;
  // Providers can read sessions where they are the scanner
  allow read: if isProvider();
  allow create: if isAuthenticated();
  allow update: if isAuthenticated();
}
```

---

---

## Part 4 — `useTwin` and Digital Twin Architecture

---

### 4.1 `src/hooks/useTwin.ts`

---

#### BUG-T01 · CRITICAL · One-shot fetch — twin data goes stale

**Root cause:**
```ts
const data = await getTwinByUserId(userIdToFetch);
setTwin(data);
```
`getTwinByUserId` uses `getDocs` — a one-time read. After any twin update (from vitals upload, a doctor record, or a Cloud Function), the UI shows stale data until the user reloads.

**Fix:** Replace with `onSnapshot`:
```ts
useEffect(() => {
  if (!userIdToFetch) { setLoading(false); return; }
  
  const q = query(
    collection(db, 'twins'),
    where('userId', '==', userIdToFetch)
  );
  
  const unsubscribe = onSnapshot(q, (snap) => {
    if (!snap.empty) {
      setTwin(snap.docs[0].data() as DigitalTwin);
    } else {
      setTwin(null);
    }
    setLoading(false);
  }, (err) => {
    setError(err.message);
    setLoading(false);
  });
  
  return () => unsubscribe();
}, [userIdToFetch]);
```

---

### 4.2 `src/components/visualizations/DigitalTwin.tsx`

---

#### BUG-T02 · CRITICAL · `highlightedMuscles={[]}` in DashboardPage and PatientDetailPage

**Root cause:** Both `DashboardPage.tsx` and `PatientDetailPage.tsx` pass an empty array to `DigitalTwin`. The component renders a body with no highlighted areas — it appears as a plain grey silhouette with no health indication.

**Fix:** Create a `systemsToMuscles` utility:
```ts
// src/utils/twinMapper.ts
interface MuscleHighlight {
  name: string;
  value: number;
  reason?: string;
}

export const systemsToMuscles = (systems?: DigitalTwin['systems']): MuscleHighlight[] => {
  if (!systems) return [];
  const map: [keyof typeof systems, string[], string][] = [
    ['cardiovascular', ['chest'], 'Cardiovascular system'],
    ['respiratory',   ['chest', 'neck'], 'Respiratory system'],
    ['nervous',       ['head'], 'Neurological system'],
    ['digestive',     ['abs', 'obliques'], 'Digestive system'],
    ['immune',        ['upper-back'], 'Immune system'],
    ['musculoskeletal', ['quadriceps', 'hamstring', 'lower-back'], 'Musculoskeletal'],
  ];
  return map.flatMap(([system, muscles, label]) => {
    const score = systems[system] ?? 100;
    if (score === undefined) return [];
    return muscles.map(name => ({
      name,
      value: (100 - score) / 100, // invert: 0 = healthy (not highlighted), 1 = critical (bright)
      reason: score < 80 ? `${label}: ${score}/100` : undefined,
    }));
  });
};
```

Then in every component:
```tsx
<DigitalTwin
  highlightedMuscles={systemsToMuscles(twin?.systems)}
  ...
/>
```

---

#### BUG-T03 · HIGH · `DigitalTwinPage` uses hardcoded intensities

**Lines:**
```ts
const healthData = twin ? [
  { name: 'chest', value: twin.systems?.cardiovascular || 1, reason: 'Cardiovascular' },
  { name: 'abs', value: (twin.systems as any)?.digestive || 1, reason: 'Digestive' },
  { name: 'head', value: twin.systems?.nervous || 1, reason: 'Neurological' }, 
  { name: 'quadriceps', value: 0.9, reason: 'Musculoskeletal' },
] : [];
```

**Root cause:** `quadriceps` has a hardcoded `value: 0.9` regardless of actual twin data. The `value` for other systems uses the raw system score (0–100) directly but the library expects 0–1. A cardiovascular score of `85` passed as `value: 85` will max out the highlight intensity.

**Fix:** Use `systemsToMuscles(twin?.systems)` from BUG-T02, which correctly normalises to 0–1.

---

#### BUG-T04 · HIGH · `scale = height / 350` is arbitrary and breaks layout

**Line:** `const calculatedScale = height ? (height / 350) : 1;`

**Root cause:** Dividing by 350 is an arbitrary magic number. At `height={320}` (PatientDetailPage) the scale is 0.914, which compounds with CSS scaling elsewhere and causes the body to render smaller than expected inside its container.

**Fix:** Let the component control its own sizing via CSS, or expose `width` and `height` directly to the underlying Body component. Check `@mjcdev/react-body-highlighter` docs for the correct prop — the library likely accepts `scale` between 0 and 2 where `1` is the default render size, not a pixel height.

---

---

## Part 5 — Citizen Portal (additional findings)

---

#### BUG-C01 · CRITICAL · `EmergencyProfilePage` shows hardcoded fake patient data

**Root cause:** The entire Emergency ICE Profile page shows "Amara Okafor", a fake NIN "NG-12345-AX", and hardcoded medications for every user who visits `/emergency-profile`.

**Fix:** The page needs to fetch the real user profile:
```tsx
const { currentUser } = useAuth();
const [profile, setProfile] = useState<UserProfile | null>(null);

useEffect(() => {
  if (currentUser?.uid) getUserProfile(currentUser.uid).then(setProfile);
}, [currentUser]);
```
Then replace all hardcoded values with `profile?.fieldName`.

---

#### BUG-C02 · CRITICAL · `AuditTrailPage` sort will crash on missing timestamps

**Line:** `const sorted = data.sort((a, b) => b.createdAt.toMillis() - a.createdAt.toMillis())`

**Root cause:** The `AuditLog` type from `db/auditService.ts` has `timestamp: any` not `createdAt`. The field accessed in the page (`log.performedBy`, `log.action`, `log.details`) also doesn't match either schema definition. This page mixes two incompatible schemas (see BUG-D06).

**Fix:** After consolidating the AuditLog type (BUG-D06), update all field references.

---

#### BUG-C03 · HIGH · `VitalsUploadPage` fires `window.location.href` not `navigate()`

**Root cause (from previous analysis):** Already captured above but worth restating — `DashboardPage.tsx` line 198 uses `window.location.href = '/vitals'`. This causes a full browser page reload, losing all React state, Firebase listener subscriptions, and auth context hydration. It also causes a visible white flash.

**Fix:**
```tsx
const navigate = useNavigate();
// Replace:
onClick={() => window.location.href = '/vitals'}
// With:
onClick={() => navigate('/vitals')}
```

---

---

## Part 6 — Architecture Recommendations

---

### ARCH-01 · Consolidate AuditLog into one schema

**Current state:** Three different `AuditLog` interfaces in:
- `src/types/index.ts`
- `src/services/api/auditService.ts`
- `src/services/db/auditService.ts`

**Target:** One interface in `src/types/schema.ts`. Delete the other two definitions.

---

### ARCH-02 · Introduce a TwinContext for shared real-time state

**Current state:** `useTwin` is called independently in `DashboardPage`, `DigitalTwinPage`, `HealthRecordsPage`, `AiAssistantPage`, `PatientDetailPage`, `TwinHistoryPage`, `TwinComparisonPage`, `VitalsUploadPage`, `DailyLogPage`. Each call is an independent Firestore fetch.

**Target:**
```tsx
// src/context/TwinContext.tsx
export const TwinProvider = ({ children }: { children: ReactNode }) => {
  const { currentUser } = useAuth();
  const [twin, setTwin] = useState<DigitalTwin | null>(null);
  
  useEffect(() => {
    if (!currentUser?.uid) return;
    const q = query(collection(db, 'twins'), where('userId', '==', currentUser.uid));
    return onSnapshot(q, snap => {
      setTwin(snap.empty ? null : snap.docs[0].data() as DigitalTwin);
    });
  }, [currentUser?.uid]);
  
  return <TwinContext.Provider value={{ twin }}>{children}</TwinContext.Provider>;
};
```

Wrap the citizen route group in `App.tsx`:
```tsx
<Route element={<TwinProvider><DashboardLayout /><DraggableAiIcon /></TwinProvider>}>
```

---

### ARCH-03 · All twin mutations must go through Cloud Functions

**Current state:** Twin is written from:
1. `twinService.ts:createDigitalTwin` — client
2. `twinService.ts:regenerateTwinAnalysis` — client (calls Gemini)
3. `recordService.ts:createClinicalRecord` — client
4. `functions/src/index.ts:onHealthRecordCreated` — Cloud Function

**Target:** 
- Keep `createDigitalTwin` on the client (registration flow, once per user)
- Move `regenerateTwinAnalysis` to a callable Cloud Function: `updateTwinFromData`
- Remove twin write from `recordService.ts:createClinicalRecord`
- Cloud Function `onHealthRecordCreated` remains the authoritative writer after clinical records

```ts
// Callable Cloud Function signature
exports.updateTwinFromData = functions.https.onCall(async (data, context) => {
  // Verify auth
  if (!context.auth) throw new HttpsError('unauthenticated', '...');
  // Run AI analysis
  // Write twin
  // Return result
});
```

---

### ARCH-04 · Add pagination to all list queries

**Affected functions:**
- `getUserRecords` — no limit, returns all records
- `getAuditLogs` — no limit on api version, limit 50 on db version
- `getMyPatients` — no limit
- `getDailyLogs` — no limit
- `getHospitalDoctors` — no limit
- `getHospitalRequests` — no limit

**Fix pattern:** Use Firestore cursor-based pagination:
```ts
export const getUserRecords = async (
  userId: string,
  pageSize = 20,
  startAfterDoc?: DocumentSnapshot
): Promise<{ records: HealthRecord[]; lastDoc: DocumentSnapshot | null }> => {
  let q = query(
    collection(db, RECORDS_COLLECTION),
    where('userId', '==', userId),
    orderBy('uploadedAt', 'desc'),
    limit(pageSize)
  );
  if (startAfterDoc) q = query(q, startAfter(startAfterDoc));
  const snap = await getDocs(q);
  return {
    records: snap.docs.map(d => d.data() as HealthRecord),
    lastDoc: snap.docs.length === pageSize ? snap.docs[snap.docs.length - 1] : null
  };
};
```

---

### ARCH-05 · Move patient search to a Cloud Function

**Current state:** `searchPatient` in `doctorService.ts` runs directly from the client with no rate limiting, no role enforcement, and no audit trail.

**Target:** `exports.searchPatient = functions.https.onCall(async (data, context) => {...})` that:
1. Verifies `context.auth.token.role === 'provider' || 'hospital_admin'`
2. Writes an audit log entry
3. Returns only non-sensitive fields (displayName, nokenkoId, uid) — not NIN, genotype, etc.
4. Applies quota: max 100 searches per doctor per day

---

### ARCH-06 · Deduplicate `adminService.ts` vs `authService.ts`

**Current state:** Both files export `createDoctorAccount` with different implementations.

**Target:** Single implementation in `adminService.ts`. `authService.ts` retains only citizen registration (`registerCitizen`), login (`loginUser`), logout (`logoutUser`), and photo update (`updateProfilePhoto`).

---

### ARCH-07 · Firestore security rule overhaul summary

| Collection | Current | Target |
|---|---|---|
| `/users/{id}` | Any auth user can read all | Owner reads own; provider/admin reads with field mask |
| `/users/{id}` sensitive fields | Same as above | Owner only, or private subcollection |
| `/qr_sessions/{id}` | Any auth user can read all | Patient reads own; provider reads to scan |
| `/access_requests/{id}` | Any auth user can read | Requester and patient only |
| `/notifications/{id}` | Any auth user can create | Role check: provider or hospital_admin |

---

---

## Part 7 — Quick-fix Priority Order for Copilot

Work through in this order for maximum impact:

### Phase 1 — Security & Data integrity (do first, highest risk)
1. **BUG-S11** — Fix Firestore rules: user profile broad read
2. **BUG-S12** — Fix Firestore rules: QR sessions
3. **BUG-S01** — Stop storing plain-text passwords in Firestore
4. **BUG-A03** — `getHospitalDoctors` leaks all hospitals' doctors
5. **BUG-S10** — Remove client-side twin write from `recordService.ts`

### Phase 2 — Broken pages (visibly broken to users)
6. **BUG-D23** — `RecordDetailPage` has zero data fetching
7. **BUG-C01** — `EmergencyProfilePage` hardcoded fake data
8. **BUG-A12** — Dead nav links in AdminSidebar
9. **BUG-C02** — `AuditTrailPage` schema mismatch crash
10. **BUG-D02** — QR scan uses `window.prompt()`

### Phase 3 — Stale data & wrong logic
11. **BUG-T01** — `useTwin` one-shot fetch → `onSnapshot`
12. **BUG-D17** — QR value not parsed as JSON in `PatientListPage`
13. **BUG-D18** — Access approval never updates in real time
14. **BUG-S09** — Guard AI JSON parsing in `twinService`
15. **BUG-S07** — N+1 query in `getMyPatients`

### Phase 4 — UI completeness
16. **BUG-T02 + BUG-T03** — Digital Twin `systemsToMuscles` utility + fix DashboardPage and PatientDetailPage
17. **BUG-D01** — Dashboard Quick Add Record hardcoded ID
18. **BUG-D10 + BUG-D11** — DoctorSettings save all and password change
19. **BUG-A04** — Replace `alert()` in doctor creation with credentials modal
20. **BUG-A01** — Admin dashboard Tailwind border-color CSS variable

### Phase 5 — Architecture
21. **ARCH-02** — TwinContext shared subscription
22. **ARCH-03** — All twin mutations via Cloud Functions
23. **ARCH-04** — Pagination on all list queries
24. **ARCH-01** — Consolidate AuditLog type

---

## Appendix — Files to create

| File | Purpose |
|---|---|
| `src/utils/twinMapper.ts` | `systemsToMuscles()` — converts `twin.systems` to body highlighter format |
| `src/context/TwinContext.tsx` | Shared `onSnapshot` twin subscription |
| `src/components/features/admin/CredentialsModal.tsx` | Show new doctor email/password safely |
| `src/components/features/records/RecordItem.tsx` | Extracted from `PatientDetailPage` |
| `src/types/schema.ts` (update) | Add canonical `AuditLog` interface |
| `firestore.indexes.json` (update) | Add `(role, hospitalId)` composite index |

## Appendix — Files to delete

| File | Reason |
|---|---|
| `src/components/layout/AdminSidebar.tsx` | Dead code — never referenced in App.tsx |
| `src/components/layout/AdminDashboardLayout.tsx` | Dead code — never referenced in App.tsx |
| `src/types/index.ts` `AuditLog` | Duplicate — consolidate to schema.ts |
| `src/services/api/auditService.ts` `AuditLog` | Duplicate — consolidate to schema.ts |
| `src/services/api/authService.ts` `createDoctorAccount` | Duplicate — keep only adminService version |