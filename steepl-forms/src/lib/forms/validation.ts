/**
 * Server-side validation for form fields
 * All validators return { valid: boolean; error?: string }
 */

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export interface FormField {
  key: string;
  label: string;
  type: string;
  required?: boolean;
  format?: any;
  [key: string]: any;
}

/**
 * Validate a single field value against its schema
 */
export function validateField(field: FormField, value: any): ValidationResult {
  // Required check
  if (field.required) {
    if (value === undefined || value === null || value === '') {
      return { valid: false, error: `${field.label} is required` };
    }
    // For arrays (multi-select, etc.)
    if (Array.isArray(value) && value.length === 0) {
      return { valid: false, error: `${field.label} is required` };
    }
    // For objects (nameGroup, addressGroup)
    if (typeof value === 'object' && !Array.isArray(value)) {
      const hasAnyValue = Object.values(value).some((v) => v !== '' && v !== null && v !== undefined);
      if (!hasAnyValue) {
        return { valid: false, error: `${field.label} is required` };
      }
    }
  }

  // If not required and empty, skip further validation
  if (!value || (typeof value === 'string' && value.trim() === '')) {
    return { valid: true };
  }

  // Type-specific validation
  switch (field.type) {
    case 'text':
    case 'textarea':
      return validateText(field, value);
    case 'email':
      return validateEmail(field, value);
    case 'phone':
      return validatePhone(field, value);
    case 'url':
      return validateUrl(field, value);
    case 'number':
    case 'integer':
    case 'currency':
      return validateNumber(field, value);
    case 'checkbox':
      return validateCheckbox(field, value);
    case 'radio':
    case 'selectSingle':
      return validateSelect(field, value);
    case 'selectMulti':
      return validateMultiSelect(field, value);
    case 'date':
    case 'time':
    case 'datetime':
      return validateDateTime(field, value);
    case 'file':
    case 'image':
      return validateFile(field, value);
    case 'nameGroup':
      return validateNameGroup(field, value);
    case 'addressGroup':
      return validateAddressGroup(field, value);
    default:
      return { valid: true };
  }
}

/**
 * Validate all fields in a form submission
 */
export function validateFormSubmission(
  fields: FormField[],
  values: Record<string, any>,
): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  for (const field of fields) {
    const value = values[field.key];
    const result = validateField(field, value);
    if (!result.valid && result.error) {
      errors[field.key] = result.error;
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

// ============================================================================
// Type-specific validators
// ============================================================================

function validateText(field: FormField, value: string): ValidationResult {
  const strValue = String(value);
  const format = field.format || {};

  // Min length
  if (format.minLength && strValue.length < format.minLength) {
    return {
      valid: false,
      error: `${field.label} must be at least ${format.minLength} characters`,
    };
  }

  // Max length
  if (format.maxLength && strValue.length > format.maxLength) {
    return {
      valid: false,
      error: `${field.label} must be no more than ${format.maxLength} characters`,
    };
  }

  // Custom regex
  if (format.regexPattern) {
    try {
      const regex = new RegExp(format.regexPattern);
      if (!regex.test(strValue)) {
        return {
          valid: false,
          error: format.regexMessage || `${field.label} format is invalid`,
        };
      }
    } catch (err) {
      console.error('Invalid regex pattern:', format.regexPattern, err);
      return { valid: false, error: `${field.label} validation failed` };
    }
  }

  return { valid: true };
}

function validateEmail(field: FormField, value: string): ValidationResult {
  const strValue = String(value);
  const format = field.format || {};

  // Custom regex override
  if (format.regexPattern) {
    try {
      const regex = new RegExp(format.regexPattern);
      if (!regex.test(strValue)) {
        return {
          valid: false,
          error: format.regexMessage || `${field.label} format is invalid`,
        };
      }
    } catch (err) {
      console.error('Invalid regex pattern:', format.regexPattern, err);
      return { valid: false, error: `${field.label} validation failed` };
    }
    return { valid: true };
  }

  // Built-in email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(strValue)) {
    return { valid: false, error: `${field.label} must be a valid email address` };
  }

  return { valid: true };
}

function validatePhone(field: FormField, value: string): ValidationResult {
  const strValue = String(value);
  const format = field.format || {};

  // Custom regex override
  if (format.regexPattern) {
    try {
      const regex = new RegExp(format.regexPattern);
      if (!regex.test(strValue)) {
        return {
          valid: false,
          error: format.regexMessage || `${field.label} format is invalid`,
        };
      }
    } catch (err) {
      console.error('Invalid regex pattern:', format.regexPattern, err);
      return { valid: false, error: `${field.label} validation failed` };
    }
    return { valid: true };
  }

  // Built-in phone validation (basic: digits, spaces, dashes, parens, plus)
  const phoneRegex = /^[\d\s\-\(\)\+]+$/;
  if (!phoneRegex.test(strValue) || strValue.replace(/\D/g, '').length < 10) {
    return { valid: false, error: `${field.label} must be a valid phone number` };
  }

  return { valid: true };
}

function validateUrl(field: FormField, value: string): ValidationResult {
  const strValue = String(value);
  const format = field.format || {};

  // Custom regex override
  if (format.regexPattern) {
    try {
      const regex = new RegExp(format.regexPattern);
      if (!regex.test(strValue)) {
        return {
          valid: false,
          error: format.regexMessage || `${field.label} format is invalid`,
        };
      }
    } catch (err) {
      console.error('Invalid regex pattern:', format.regexPattern, err);
      return { valid: false, error: `${field.label} validation failed` };
    }
    return { valid: true };
  }

  // Built-in URL validation
  try {
    new URL(strValue);
    return { valid: true };
  } catch {
    return { valid: false, error: `${field.label} must be a valid URL` };
  }
}

function validateNumber(field: FormField, value: any): ValidationResult {
  const format = field.format || {};
  const numValue = typeof value === 'number' ? value : parseFloat(value);

  if (isNaN(numValue)) {
    return { valid: false, error: `${field.label} must be a valid number` };
  }

  // Integer check
  if (field.type === 'integer' && !Number.isInteger(numValue)) {
    return { valid: false, error: `${field.label} must be an integer` };
  }

  // Min
  if (format.min !== undefined && numValue < format.min) {
    return { valid: false, error: `${field.label} must be at least ${format.min}` };
  }

  // Max
  if (format.max !== undefined && numValue > format.max) {
    return { valid: false, error: `${field.label} must be no more than ${format.max}` };
  }

  // Step (optional validation)
  if (format.step && format.min !== undefined) {
    const diff = numValue - format.min;
    if (diff % format.step !== 0) {
      return {
        valid: false,
        error: `${field.label} must be in increments of ${format.step}`,
      };
    }
  }

  return { valid: true };
}

function validateCheckbox(field: FormField, value: any): ValidationResult {
  // Checkbox value should be boolean
  if (typeof value !== 'boolean') {
    return { valid: false, error: `${field.label} must be true or false` };
  }
  return { valid: true };
}

function validateSelect(field: FormField, value: string): ValidationResult {
  const format = field.format || {};
  const options = format.options || [];

  if (!options.some((opt: any) => opt.value === value)) {
    return { valid: false, error: `${field.label} has an invalid selection` };
  }

  return { valid: true };
}

function validateMultiSelect(field: FormField, value: any): ValidationResult {
  if (!Array.isArray(value)) {
    return { valid: false, error: `${field.label} must be an array` };
  }

  const format = field.format || {};
  const options = format.options || [];
  const validValues = options.map((opt: any) => opt.value);

  for (const v of value) {
    if (!validValues.includes(v)) {
      return { valid: false, error: `${field.label} contains invalid selections` };
    }
  }

  // Max selected
  if (format.maxSelected && value.length > format.maxSelected) {
    return {
      valid: false,
      error: `${field.label} can have at most ${format.maxSelected} selections`,
    };
  }

  return { valid: true };
}

function validateDateTime(field: FormField, value: string): ValidationResult {
  const format = field.format || {};

  // Basic date/time string validation
  const dateValue = new Date(value);
  if (isNaN(dateValue.getTime())) {
    return { valid: false, error: `${field.label} must be a valid date/time` };
  }

  // Min
  if (format.min) {
    const minDate = new Date(format.min);
    if (dateValue < minDate) {
      return {
        valid: false,
        error: `${field.label} must be on or after ${minDate.toLocaleDateString()}`,
      };
    }
  }

  // Max
  if (format.max) {
    const maxDate = new Date(format.max);
    if (dateValue > maxDate) {
      return {
        valid: false,
        error: `${field.label} must be on or before ${maxDate.toLocaleDateString()}`,
      };
    }
  }

  return { valid: true };
}

function validateFile(field: FormField, value: any): ValidationResult {
  // In a real implementation, file validation would happen on upload
  // Here we assume value is metadata: { filename, size, type }
  if (!value || typeof value !== 'object') {
    return { valid: false, error: `${field.label} must be a valid file` };
  }

  const format = field.format || {};

  // Max size
  if (format.maxSizeMB && value.size) {
    const maxBytes = format.maxSizeMB * 1024 * 1024;
    if (value.size > maxBytes) {
      return {
        valid: false,
        error: `${field.label} must be smaller than ${format.maxSizeMB}MB`,
      };
    }
  }

  // Allowed types
  if (format.allowedTypes && Array.isArray(format.allowedTypes) && value.type) {
    const allowed = format.allowedTypes.map((t: any) => t.type || t);
    if (!allowed.includes(value.type)) {
      return {
        valid: false,
        error: `${field.label} must be one of: ${allowed.join(', ')}`,
      };
    }
  }

  return { valid: true };
}

function validateNameGroup(field: FormField, value: any): ValidationResult {
  if (typeof value !== 'object' || Array.isArray(value)) {
    return { valid: false, error: `${field.label} must be a valid name` };
  }

  const format = field.format?.nameGroup || {};

  // Check required parts
  if (format.first && !value.first) {
    return { valid: false, error: `${field.label}: First name is required` };
  }
  if (format.last && !value.last) {
    return { valid: false, error: `${field.label}: Last name is required` };
  }

  return { valid: true };
}

function validateAddressGroup(field: FormField, value: any): ValidationResult {
  if (typeof value !== 'object' || Array.isArray(value)) {
    return { valid: false, error: `${field.label} must be a valid address` };
  }

  const format = field.format?.addressGroup || {};

  // Check required parts
  if (format.line1 && !value.line1) {
    return { valid: false, error: `${field.label}: Address line 1 is required` };
  }
  if (format.city && !value.city) {
    return { valid: false, error: `${field.label}: City is required` };
  }
  if (format.state && !value.state) {
    return { valid: false, error: `${field.label}: State is required` };
  }
  if (format.postalCode && !value.postalCode) {
    return { valid: false, error: `${field.label}: Postal code is required` };
  }

  return { valid: true };
}
