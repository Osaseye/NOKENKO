import { Timestamp } from 'firebase/firestore';

// User Roles
export type UserRole = 'citizen' | 'provider' | 'hospital_admin' | 'admin';

// 1. User Profile Collection: /users/{userId}
export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  
  // Role-specific fields
  hospitalId?: string; // Links providers to a Hospital Admin
  providerId?: string; // For doctors
  tempPassword?: string; // Temporary password for initial login (Admin visible)
  medicalLicenseNumber?: string; // Renamed from licenseNumber to match usage
  licenseNumber?: string; // valid alias
  nokenkoId?: string; // Public ID (DR-xxx or P-xxx)
  facility?: string | { name: string; address?: string }; // Supports simple string or structured object
  professionalInfo?: {
      specialty?: string;
      bio?: string;
      yearsExperience?: string | number;
      licenseNumber?: string; // Included here for form handling
      medicalLicenseNumber?: string;
  };
  
  // Citizen specific
  twinId?: string; // Pointer to their Digital Twin
  onboardingStatus?: 'pending' | 'completed';

  // Extended Profile
  photoURL?: string;
  nin?: string;
  dob?: string;
  dateOfBirth?: string; // Add alias for dob
  genotype?: string;
  bloodType?: string;
  allergies?: string[];
  conditions?: string[];
  nationality?: string;
  emergencyContact?: {
      name: string;
      phone: string;
      relation: string;
  };
}

// 2. Digital Twin Collection: /twins/{twinId}
export interface DigitalTwin {
    id: string;
    userId: string; // Owner
    createdAt: Timestamp;
    updatedAt: Timestamp;
    
    // Core Health Status
    status: 'healthy' | 'at-risk' | 'critical' | 'optimizing';
    overallScore: number; // 0-100
    
    // Organ System Stats (Abstracted)
    systems: {
        cardiovascular: number; // 0-100
        respiratory: number;
        nervous: number;
        digestive?: number; // Added
        immune?: number; // Added
        // ... expandable
    };

    // Physical Attributes (for rendering)
    attributes: {
        age: number;
        height: number; // cm
        weight: number; // kg
        gender: 'male' | 'female' | 'other';
        bloodType?: string;
    };

    // Latest Raw Vitals for Display
    // Metrics can be simple numbers OR objects with value/trend/status/etc (runtime flexibility)
    metrics?: {
        systolic?: number | { value: number, [key: string]: any };
        diastolic?: number | { value: number, [key: string]: any };
        heartRate?: number | { value: number, [key: string]: any };
        temperature?: number | { value: number, [key: string]: any };
        oxygenSat?: number | { value: number, [key: string]: any };
        // For structured BP in some views
        bloodPressure?: {
            systolic: number;
            diastolic: number;
        };
    };

    // Evolution History (Snapshot summaries)
    history: TwinSnapshot[];
}

// Sub-structure for history
export interface TwinSnapshot {
    date: Timestamp;
    score: number;
    status?: string; // Added status
    changeReason: string; // e.g., "New blood test results"
    recordId?: string; // Link to source data
    metrics?: {
        systolic?: number;
        diastolic?: number;
        heartRate?: number;
        temperature?: number;
        weight?: number; // Added weight
    };
    systems?: {
        cardiovascular: number;
        respiratory: number;
        nervous: number;
        digestive: number;
        immune: number;
    };
}

// 3. Health Records Collection: /records/{recordId}
export interface HealthRecord {
    id: string;
    userId: string;
    twinId: string;
    type: 'lab_result' | 'clinical_note' | 'imaging' | 'device_data' | 'manual_entry' | 'prescription' | 'vitals'; // Added prescription and vitals
    date: Timestamp;
    uploadedAt: Timestamp;
    
    providerId?: string; // If uploaded by doctor
    
    title: string;
    description?: string;
    
    // File Metadata (Firebase Storage)
    fileUrl?: string;
    fileType?: string; // pdf, jpg, dicom
    fileSize?: number;
    
    // AI Processing Status
    aiStatus: 'pending' | 'processing' | 'completed' | 'failed';
    aiAnalysis?: string; // Summary
    
    // Extracted Data (Structured)
    metrics?: Record<string, number | string>;
    
    // Extended Details
    details?: any; // To support flexible details like vitals or medications
}

// 4. Audit Logs Collection: /audit/{logId}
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
