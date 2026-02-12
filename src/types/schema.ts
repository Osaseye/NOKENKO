import { Timestamp } from 'firebase/firestore';

// User Roles
export type UserRole = 'citizen' | 'provider' | 'admin';

// 1. User Profile Collection: /users/{userId}
export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  
  // Role-specific fields
  providerId?: string; // For doctors
  medicalLicenseNumber?: string; // Renamed from licenseNumber to match usage
  licenseNumber?: string; // valid alias
  nokenkoId?: string; // Public ID (DR-xxx or P-xxx)
  facility?: string | { name: string; address?: string }; // Supports simple string or structured object
  professionalInfo?: {
      specialty?: string;
      bio?: string;
      yearsExperience?: string | number;
  };
  
  // Citizen specific
  twinId?: string; // Pointer to their Digital Twin
  onboardingStatus?: 'pending' | 'completed';

  // Extended Profile
  photoURL?: string;
  nin?: string;
  dob?: string;
  genotype?: string;
  bloodType?: string;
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
    metrics?: {
        systolic?: number;
        diastolic?: number;
        heartRate?: number;
        temperature?: number;
        oxygenSat?: number;
    };

    // Evolution History (Snapshot summaries)
    history: TwinSnapshot[];
}

// Sub-structure for history
export interface TwinSnapshot {
    date: Timestamp;
    score: number;
    changeReason: string; // e.g., "New blood test results"
    recordId?: string; // Link to source data
    metrics?: {
        systolic?: number;
        diastolic?: number;
        heartRate?: number;
        temperature?: number;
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
    type: 'lab_result' | 'clinical_note' | 'imaging' | 'device_data' | 'manual_entry';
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
}

// 4. Audit Logs Collection: /audit/{logId}
export interface AuditLog {
    id: string;
    actorId: string; // Who did it
    targetId: string; // What was affected (twinId, recordId)
    action: 'view' | 'create' | 'update' | 'delete' | 'share';
    timestamp: Timestamp;
    details: string;
    ipAddress?: string;
}
