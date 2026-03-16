// Core type definitions for Nokenko

export const Role = {
  Citizen: 'Citizen',
  Doctor: 'Doctor',
  HospitalAdmin: 'HospitalAdmin',
  System: 'System',
} as const;

export type Role = typeof Role[keyof typeof Role];

export const TwinStatus = {
  Normal: 'Normal',
  Attention: 'Attention',
  Critical: 'Critical',
  NoData: 'NoData',
} as const;

export type TwinStatus = typeof TwinStatus[keyof typeof TwinStatus];

export const Gender = {
  Male: 'Male',
  Female: 'Female',
} as const;

export type Gender = typeof Gender[keyof typeof Gender];

// Health Status Colors matching design spec
export const HEALTH_COLORS = {
  Normal: '#22C55E', // Soft Green
  Attention: '#F59E0B', // Amber
  Critical: '#DC2626', // Muted Red
  NoData: '#9CA3AF', // Neutral Gray
} as const;

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
  updatedAt?: string;
}

export interface Consent {
  id: string;
  userId: string;
  doctorId: string;
  resourceType: string; // e.g., 'clinical_records', 'full_twin'
  grantedAt: string;
  expiresAt?: string;
  revokedAt?: string;
}

export interface ClinicalRecord {
  id: string;
  patientId: string;
  doctorId: string;
  type: string; // e.g., 'lab_result', 'diagnosis', 'prescription'
  data: Record<string, unknown>;
  isVerified: boolean;
  createdAt: string;
  metadata?: {
    source?: string;
    notes?: string;
  };
}

export interface PersonalLog {
  id: string;
  userId: string;
  category: string; // e.g., 'diet', 'exercise', 'symptom'
  content: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}

export interface TwinVersion {
  versionId: string;
  timestamp: string;
  changesSummary: string;
  svgData: string; // SVG string representation
  healthScore: number;
  metadata?: Record<string, unknown>;
}

export interface DigitalTwin {
  id: string;
  userId: string;
  gender: Gender;
  status: TwinStatus;
  lastUpdated: string;
  currentVersionId: string;
  versions: TwinVersion[];
  healthScore: number;
  qrCodeUrl?: string;
}

export interface AiExplanation {
  id: string;
  relatedRecordId: string; // Link to Twin or ClinicalRecord
  modelUsed: string;
  explanationText: string;
  disclaimer: string;
  timestamp: string;
  metadata?: {
    confidenceScore?: number;
    context?: string;
  };
}

export interface AuditLog {
  id: string;
  actorId: string; // User or System ID
  actorRole: Role;
  action: string; // e.g., 'CREATE', 'READ', 'UPDATE', 'DELETE'
  resourceType: string; // e.g., 'clinical_record', 'twin', 'consent'
  resourceId: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}

// Biophysical Constraints
export interface BiophysicalConstraints {
  heartRate: { min: number; max: number }; // BPM
  bodyTemperature: { min: number; max: number }; // Celsius
  oxygenSaturation: { min: number; max: number }; // Percentage
  bloodPressureSystolic: { min: number; max: number }; // mmHg
  bloodPressureDiastolic: { min: number; max: number }; // mmHg
  bloodGlucose: { min: number; max: number }; // mg/dL
  respiratoryRate: { min: number; max: number }; // breaths per minute
}

export const DEFAULT_CONSTRAINTS: BiophysicalConstraints = {
  heartRate: { min: 40, max: 300 },
  bodyTemperature: { min: 32, max: 45 },
  oxygenSaturation: { min: 0, max: 100 },
  bloodPressureSystolic: { min: 70, max: 250 },
  bloodPressureDiastolic: { min: 40, max: 150 },
  bloodGlucose: { min: 20, max: 600 },
  respiratoryRate: { min: 8, max: 60 },
};

// QR Code Export
export interface QRCodeData {
  twinId: string;
  versionId: string;
  timestamp: string;
  verificationBadge: boolean;
  expiresAt?: string;
}
