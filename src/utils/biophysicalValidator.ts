// Biophysical validation utility

import type { BiophysicalConstraints } from '@/types';
import { DEFAULT_CONSTRAINTS } from '@/types';

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export class BiophysicalValidator {
  private constraints: BiophysicalConstraints;

  constructor(constraints: BiophysicalConstraints = DEFAULT_CONSTRAINTS) {
    this.constraints = constraints;
  }

  validateHeartRate(value: number): ValidationResult {
    const errors: string[] = [];
    
    if (value < this.constraints.heartRate.min || value > this.constraints.heartRate.max) {
      errors.push(`Heart rate must be between ${this.constraints.heartRate.min} and ${this.constraints.heartRate.max} BPM`);
    }
    
    return { isValid: errors.length === 0, errors };
  }

  validateBodyTemperature(value: number): ValidationResult {
    const errors: string[] = [];
    
    if (value < this.constraints.bodyTemperature.min || value > this.constraints.bodyTemperature.max) {
      errors.push(`Body temperature must be between ${this.constraints.bodyTemperature.min}°C and ${this.constraints.bodyTemperature.max}°C`);
    }
    
    return { isValid: errors.length === 0, errors };
  }

  validateOxygenSaturation(value: number): ValidationResult {
    const errors: string[] = [];
    
    if (value < this.constraints.oxygenSaturation.min || value > this.constraints.oxygenSaturation.max) {
      errors.push(`Oxygen saturation must be between ${this.constraints.oxygenSaturation.min}% and ${this.constraints.oxygenSaturation.max}%`);
    }
    
    return { isValid: errors.length === 0, errors };
  }

  validateBloodPressure(systolic: number, diastolic: number): ValidationResult {
    const errors: string[] = [];
    
    if (systolic < this.constraints.bloodPressureSystolic.min || systolic > this.constraints.bloodPressureSystolic.max) {
      errors.push(`Systolic pressure must be between ${this.constraints.bloodPressureSystolic.min} and ${this.constraints.bloodPressureSystolic.max} mmHg`);
    }
    
    if (diastolic < this.constraints.bloodPressureDiastolic.min || diastolic > this.constraints.bloodPressureDiastolic.max) {
      errors.push(`Diastolic pressure must be between ${this.constraints.bloodPressureDiastolic.min} and ${this.constraints.bloodPressureDiastolic.max} mmHg`);
    }
    
    if (diastolic >= systolic) {
      errors.push('Systolic pressure must be higher than diastolic pressure');
    }
    
    return { isValid: errors.length === 0, errors };
  }

  validateBloodGlucose(value: number): ValidationResult {
    const errors: string[] = [];
    
    if (value < this.constraints.bloodGlucose.min || value > this.constraints.bloodGlucose.max) {
      errors.push(`Blood glucose must be between ${this.constraints.bloodGlucose.min} and ${this.constraints.bloodGlucose.max} mg/dL`);
    }
    
    return { isValid: errors.length === 0, errors };
  }

  validateRespiratoryRate(value: number): ValidationResult {
    const errors: string[] = [];
    
    if (value < this.constraints.respiratoryRate.min || value > this.constraints.respiratoryRate.max) {
      errors.push(`Respiratory rate must be between ${this.constraints.respiratoryRate.min} and ${this.constraints.respiratoryRate.max} breaths per minute`);
    }
    
    return { isValid: errors.length === 0, errors };
  }

  validateAll(data: Record<string, unknown>): ValidationResult {
    const allErrors: string[] = [];

    if (data.heartRate !== undefined) {
      const result = this.validateHeartRate(data.heartRate as number);
      allErrors.push(...result.errors);
    }

    if (data.bodyTemperature !== undefined) {
      const result = this.validateBodyTemperature(data.bodyTemperature as number);
      allErrors.push(...result.errors);
    }

    if (data.oxygenSaturation !== undefined) {
      const result = this.validateOxygenSaturation(data.oxygenSaturation as number);
      allErrors.push(...result.errors);
    }

    if (data.bloodPressureSystolic !== undefined && data.bloodPressureDiastolic !== undefined) {
      const result = this.validateBloodPressure(data.bloodPressureSystolic as number, data.bloodPressureDiastolic as number);
      allErrors.push(...result.errors);
    }

    if (data.bloodGlucose !== undefined) {
      const result = this.validateBloodGlucose(data.bloodGlucose as number);
      allErrors.push(...result.errors);
    }

    if (data.respiratoryRate !== undefined) {
      const result = this.validateRespiratoryRate(data.respiratoryRate as number);
      allErrors.push(...result.errors);
    }

    return { isValid: allErrors.length === 0, errors: allErrors };
  }
}

export const biophysicalValidator = new BiophysicalValidator();
