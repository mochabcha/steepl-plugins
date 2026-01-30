/**
 * Form Digest Scheduler
 * 
 * This file provides a cron-based scheduler for sending form digest emails.
 * 
 * OPTION 1: node-cron (for self-hosted or long-running processes)
 * ================================================================
 * 
 * Install: npm install node-cron @types/node-cron
 * 
 * Usage: Import and call `startDigestScheduler()` in your server startup
 * (e.g., in payload.config.ts or a custom server file)
 * 
 * Example:
 * ```typescript
 * import { startDigestScheduler } from './jobs/formsDigest';
 * startDigestScheduler();
 * ```
 */

import cron from 'node-cron';

const DIGEST_API_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
const CRON_SECRET = process.env.CRON_SECRET || '';

/**
 * Start the digest scheduler
 */
export function startDigestScheduler() {
  console.log('Starting form digest scheduler...');

  // Daily digest: Run every day at 8 AM
  cron.schedule('0 8 * * *', async () => {
    console.log('Running daily digest job...');
    await triggerDigest('daily');
  });

  // Weekly digest: Run every Monday at 9 AM
  cron.schedule('0 9 * * 1', async () => {
    console.log('Running weekly digest job...');
    await triggerDigest('weekly');
  });

  console.log('Form digest scheduler started');
  console.log('- Daily digests: Every day at 8:00 AM');
  console.log('- Weekly digests: Every Monday at 9:00 AM');
}

/**
 * Trigger digest via API
 */
async function triggerDigest(period: 'daily' | 'weekly') {
  try {
    const url = `${DIGEST_API_URL}/api/forms/digest?period=${period}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${CRON_SECRET}`,
      },
    });

    if (!response.ok) {
      console.error(`Digest API error (${period}):`, response.status, await response.text());
      return;
    }

    const data = await response.json();
    console.log(`Digest job completed (${period}):`, data);
  } catch (error) {
    console.error(`Failed to trigger digest (${period}):`, error);
  }
}

/**
 * OPTION 2: Vercel Cron / Next.js Scheduled Functions
 * ====================================================
 * 
 * If deploying to Vercel, you can use Vercel Cron instead of node-cron.
 * 
 * 1. Create API routes for cron endpoints:
 * 
 * File: src/app/api/cron/daily-digest/route.ts
 * ```typescript
 * import { NextRequest, NextResponse } from 'next/server';
 * 
 * export async function GET(request: NextRequest) {
 *   // Verify Vercel Cron secret
 *   const authHeader = request.headers.get('authorization');
 *   if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
 *     return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
 *   }
 * 
 *   // Trigger daily digest
 *   const response = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/forms/digest?period=daily`, {
 *     headers: { 'Authorization': `Bearer ${process.env.CRON_SECRET}` },
 *   });
 * 
 *   const data = await response.json();
 *   return NextResponse.json(data);
 * }
 * ```
 * 
 * File: src/app/api/cron/weekly-digest/route.ts
 * (Same as above but with period=weekly)
 * 
 * 2. Configure in vercel.json:
 * ```json
 * {
 *   "crons": [
 *     {
 *       "path": "/api/cron/daily-digest",
 *       "schedule": "0 8 * * *"
 *     },
 *     {
 *       "path": "/api/cron/weekly-digest",
 *       "schedule": "0 9 * * 1"
 *     }
 *   ]
 * }
 * ```
 * 
 * 3. Set CRON_SECRET in Vercel environment variables
 * 
 * OPTION 3: Manual Trigger
 * =========================
 * 
 * For testing or manual execution, you can call the digest API directly:
 * 
 * ```bash
 * curl -X GET "https://yoursite.com/api/forms/digest?period=daily" \
 *   -H "Authorization: Bearer YOUR_CRON_SECRET"
 * ```
 */

// Export a no-op if node-cron is not installed
export function startDigestSchedulerStub() {
  console.warn('node-cron not installed. Use Vercel Cron or manual triggers instead.');
}
