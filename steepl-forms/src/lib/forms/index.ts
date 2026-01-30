/**
 * Form Editor System - Main exports
 */

// Validation
export { validateField, validateFormSubmission } from './validation';
export type { ValidationResult, FormField } from './validation';

// Autofill
export { getAutofillValue, prefillFormValues, autofillMap } from './autofill';
export type { CurrentUser } from './autofill';

// Email
export { sendSubmissionEmail, sendDigestEmail, composeSubmissionEmail, composeDigestEmail } from './email';

// Security
export { isRateLimited, cleanupRateLimitStore, verifyCaptcha, getClientIp, verifyOrigin } from './security';

// Types
export * from './types';
