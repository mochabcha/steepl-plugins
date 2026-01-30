/**
 * Email composition and sending for form submissions and digests
 */

import type { Payload } from 'payload';

interface FormEntry {
  id: string;
  form: string | any;
  submittedBy?: string | any;
  payload: Record<string, any>;
  createdAt: string;
  [key: string]: any;
}

interface Form {
  id: string;
  title: string;
  slug: string;
  owner: string | any;
  settings?: {
    notificationMode?: 'immediate' | 'daily' | 'weekly';
    additionalRecipients?: Array<{ email: string }>;
    webhookUrl?: string;
  };
  fields: Array<{
    key: string;
    label: string;
    type: string;
    [key: string]: any;
  }>;
  [key: string]: any;
}

/**
 * Send immediate submission notification email
 */
export async function sendSubmissionEmail({
  entry,
  form,
  payload,
}: {
  entry: FormEntry;
  form: Form;
  payload: Payload;
}): Promise<void> {
  try {
    // Get owner email
    const owner = typeof form.owner === 'string'
      ? await payload.findByID({ collection: 'members', id: form.owner })
      : form.owner;

    const ownerEmail = owner?.email || owner?.profile?.email;
    const recipients = ownerEmail ? [ownerEmail] : [];

    // Add additional recipients
    if (form.settings?.additionalRecipients) {
      for (const recipient of form.settings.additionalRecipients) {
        recipients.push(recipient.email);
      }
    }

    const { subject, html, text } = composeSubmissionEmail(entry, form);

    // Send via Payload's email transport
    await payload.sendEmail({
      to: recipients,
      subject,
      html,
      text,
    });

    console.log(`Sent submission email for form ${form.slug} to ${recipients.join(', ')}`);
  } catch (error) {
    console.error('Error sending submission email:', error);
    throw error;
  }
}

/**
 * Compose submission email content
 */
export function composeSubmissionEmail(
  entry: FormEntry,
  form: Form,
): { subject: string; html: string; text: string } {
  const subject = `New submission: ${form.title}`;

  // Build field list
  const fieldRows: string[] = [];
  const fieldTextRows: string[] = [];

  for (const field of form.fields) {
    const value = entry.payload[field.key];
    const displayValue = formatFieldValue(field, value);

    fieldRows.push(`
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">${field.label}</td>
        <td style="padding: 8px; border: 1px solid #ddd;">${displayValue}</td>
      </tr>
    `);

    fieldTextRows.push(`${field.label}: ${displayValue}`);
  }

  const submittedAt = new Date(entry.createdAt).toLocaleString();

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>${subject}</title>
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 10px;">
            New Form Submission
          </h1>
          
          <p><strong>Form:</strong> ${form.title}</p>
          <p><strong>Submitted:</strong> ${submittedAt}</p>
          
          <h2 style="color: #2c3e50; margin-top: 30px;">Submission Details</h2>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tbody>
              ${fieldRows.join('')}
            </tbody>
          </table>
          
          <div style="margin-top: 30px; padding: 15px; background: #f8f9fa; border-left: 4px solid #3498db;">
            <p style="margin: 0; font-size: 14px; color: #666;">
              Entry ID: ${entry.id}
            </p>
          </div>
        </div>
      </body>
    </html>
  `;

  const text = `
New Form Submission

Form: ${form.title}
Submitted: ${submittedAt}

Submission Details:
${fieldTextRows.join('\n')}

Entry ID: ${entry.id}
  `.trim();

  return { subject, html, text };
}

/**
 * Send digest email for multiple submissions
 */
export async function sendDigestEmail({
  formId,
  period,
  payload,
}: {
  formId: string;
  period: 'daily' | 'weekly';
  payload: Payload;
}): Promise<void> {
  try {
    // Fetch form
    const form = await payload.findByID({ collection: 'forms' as any, id: formId }) as any;

    // Get owner email
    const owner = typeof form.owner === 'string'
      ? await payload.findByID({ collection: 'members', id: form.owner })
      : form.owner;

    const ownerEmail = owner?.email || owner?.profile?.email;
    const recipients = ownerEmail ? [ownerEmail] : [];

    // Add additional recipients
    if (form.settings?.additionalRecipients) {
      for (const recipient of form.settings.additionalRecipients) {
        recipients.push(recipient.email);
      }
    }

    // Find unsent entries
    const cutoffDate = new Date();
    if (period === 'daily') {
      cutoffDate.setDate(cutoffDate.getDate() - 1);
    } else {
      cutoffDate.setDate(cutoffDate.getDate() - 7);
    }

    const entries = await payload.find({
      collection: 'form-entries' as any,
      where: {
        and: [
          { form: { equals: formId } },
          { digestSent: { equals: false } },
          { createdAt: { greater_than_equal: cutoffDate.toISOString() } },
        ],
      },
      limit: 1000,
    });

    if (entries.docs.length === 0) {
      console.log(`No new entries for digest: ${form?.slug} (${period})`);
      return;
    }

    const { subject, html, text } = composeDigestEmail(entries.docs as any, form, period);

    // Send via Payload's email transport
    await payload.sendEmail({
      to: recipients,
      subject,
      html,
      text,
    });

    // Mark entries as digested
    const now = new Date().toISOString();
    for (const entry of entries.docs) {
      await payload.update({
        collection: 'form-entries' as any,
        id: entry.id,
        data: {
          digestSent: true,
          lastDigestSentAt: now,
        } as any,
      });
    }

    console.log(`Sent ${period} digest for form ${form?.slug} with ${entries.docs.length} entries`);
  } catch (error) {
    console.error('Error sending digest email:', error);
    throw error;
  }
}

/**
 * Compose digest email content
 */
export function composeDigestEmail(
  entries: FormEntry[],
  form: Form,
  period: 'daily' | 'weekly',
): { subject: string; html: string; text: string } {
  const periodLabel = period === 'daily' ? 'Daily' : 'Weekly';
  const subject = `${periodLabel} Digest: ${form.title} (${entries.length} ${entries.length === 1 ? 'submission' : 'submissions'})`;

  // Build entry summaries
  const entryHtmlBlocks: string[] = [];
  const entryTextBlocks: string[] = [];

  for (const entry of entries) {
    const submittedAt = new Date(entry.createdAt).toLocaleString();
    const fieldRows: string[] = [];
    const fieldTextRows: string[] = [];

    for (const field of form.fields) {
      const value = entry.payload[field.key];
      const displayValue = formatFieldValue(field, value);

      fieldRows.push(`
        <tr>
          <td style="padding: 6px; border: 1px solid #ddd; font-weight: bold; font-size: 14px;">${field.label}</td>
          <td style="padding: 6px; border: 1px solid #ddd; font-size: 14px;">${displayValue}</td>
        </tr>
      `);

      fieldTextRows.push(`  ${field.label}: ${displayValue}`);
    }

    entryHtmlBlocks.push(`
      <div style="margin-bottom: 30px; padding: 15px; background: #f8f9fa; border-left: 4px solid #3498db;">
        <p style="margin: 0 0 10px 0; font-size: 14px; color: #666;">
          <strong>Submitted:</strong> ${submittedAt} | <strong>Entry ID:</strong> ${entry.id}
        </p>
        <table style="width: 100%; border-collapse: collapse;">
          <tbody>
            ${fieldRows.join('')}
          </tbody>
        </table>
      </div>
    `);

    entryTextBlocks.push(`
Submitted: ${submittedAt} | Entry ID: ${entry.id}
${fieldTextRows.join('\n')}
    `.trim());
  }

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>${subject}</title>
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <div style="max-width: 700px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 10px;">
            ${periodLabel} Form Digest
          </h1>
          
          <p><strong>Form:</strong> ${form.title}</p>
          <p><strong>Period:</strong> ${periodLabel}</p>
          <p><strong>Total Submissions:</strong> ${entries.length}</p>
          
          <h2 style="color: #2c3e50; margin-top: 30px;">Submissions</h2>
          
          ${entryHtmlBlocks.join('')}
        </div>
      </body>
    </html>
  `;

  const text = `
${periodLabel} Form Digest

Form: ${form.title}
Period: ${periodLabel}
Total Submissions: ${entries.length}

Submissions:

${entryTextBlocks.join('\n\n---\n\n')}
  `.trim();

  return { subject, html, text };
}

/**
 * Format field value for display in emails
 */
function formatFieldValue(field: any, value: any): string {
  if (value === undefined || value === null || value === '') {
    return '<em>(empty)</em>';
  }

  switch (field.type) {
    case 'checkbox':
      return value ? 'Yes' : 'No';
    case 'selectMulti':
      return Array.isArray(value) ? value.join(', ') : String(value);
    case 'nameGroup':
      if (typeof value === 'object') {
        const parts = [value.first, value.middle, value.last, value.suffix].filter(Boolean);
        return parts.join(' ') || '<em>(empty)</em>';
      }
      return String(value);
    case 'addressGroup':
      if (typeof value === 'object') {
        const parts = [
          value.line1,
          value.line2,
          value.city,
          value.state,
          value.postalCode,
          value.country,
        ].filter(Boolean);
        return parts.join(', ') || '<em>(empty)</em>';
      }
      return String(value);
    case 'file':
    case 'image':
      if (typeof value === 'object' && value.filename) {
        return value.filename;
      }
      return String(value);
    case 'currency':
      return typeof value === 'number' ? `$${value.toFixed(2)}` : String(value);
    default:
      return String(value);
  }
}
