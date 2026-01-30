/**
 * Form submission email template
 * This is a re-export wrapper for the email composition logic
 */

import { composeSubmissionEmail } from '../lib/forms/email';

export { composeSubmissionEmail };

/**
 * Example usage:
 * 
 * ```typescript
 * import { composeSubmissionEmail } from './emails/formSubmission';
 * 
 * const { subject, html, text } = composeSubmissionEmail(entry, form);
 * 
 * await payload.sendEmail({
 *   to: recipients,
 *   subject,
 *   html,
 *   text,
 * });
 * ```
 */
