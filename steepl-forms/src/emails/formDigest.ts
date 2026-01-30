/**
 * Form digest email template
 * This is a re-export wrapper for the email composition logic
 */

import { composeDigestEmail } from '../lib/forms/email';

export { composeDigestEmail };

/**
 * Example usage:
 * 
 * ```typescript
 * import { composeDigestEmail } from './emails/formDigest';
 * 
 * const { subject, html, text } = composeDigestEmail(entries, form, 'daily');
 * 
 * await payload.sendEmail({
 *   to: recipients,
 *   subject,
 *   html,
 *   text,
 * });
 * ```
 */
