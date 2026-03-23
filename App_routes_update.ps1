$content = Get-Content src/App.tsx -Raw

$newContent = $content -replace '(<Routes>[\s\S]*?)(          \{\/\* Doctor Routes)', "$1
          <Route path="/twin-history" element={<Navigate to="/twin/history" replace />} />
          <Route path="*" element={<NotFoundPage />} />
          <Route element={<ErrorBoundary />}>
$2"

$newContent = $newContent -replace '\{\/\* Doctor Routes \*\/\}', "{/* Doctor Routes */}
          <Route element={<ProtectedRoute allowedRoles={['provider']} />}>"

$newContent = $newContent -replace '(<Route path="/doctor/support" element={<DoctorSupportPage />} \/>\s*<\/Route>)', "$1
          </Route>"

$newContent = $newContent -replace '\{\/\* Hospital Admin Routes \*\/\}', "{/* Hospital Admin Routes */}
          <Route element={<ProtectedRoute allowedRoles={['hospital_admin', 'admin']} />}>"

$newContent = $newContent -replace '(<Route path="/admin/settings" element={<AdminSettingsPage />} \/>\s*<\/Route>)', "$1
          </Route>"

$newContent = $newContent -replace '\{\/\* Onboarding Routes \*\/\}', "{/* Onboarding Routes */}
          <Route element={<ProtectedRoute allowedRoles={['patient']} />}>"

$newContent = $newContent -replace '(<Route path="/onboarding/success" element={<OnboardingSuccess />} \/>)', "$1
          </Route>"

$newContent = $newContent -replace '\{\/\* Citizen Dashboard Routes \*\/\}', "{/* Citizen Dashboard Routes */}
          <Route element={<ProtectedRoute allowedRoles={['patient']} />}>"

$newContent = $newContent -replace '(<Route path="/twin/share" element={<QrScanPage />} \/>)', "$1
          </Route>
          </Route>"

Set-Content src/App.tsx $newContent
