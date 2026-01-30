/**
 * Security utilities for form submissions
 * - Rate limiting
 * - CAPTCHA verification (stubbed)
 * - CSRF protection notes
 */

// Simple in-memory rate limiter (use Redis in production)
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

/**
 * Rate limit configuration
 */
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 5; // 5 submissions per minute per IP+formId

/**
 * Check if a request should be rate limited
 * @param key - Unique key (e.g., `${ip}:${formId}`)
 * @returns true if rate limit exceeded
 */
export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const record = rateLimitStore.get(key);

  if (!record || now > record.resetAt) {
    // Create new window
    rateLimitStore.set(key, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return false;
  }

  if (record.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  record.count++;
  return false;
}

/**
 * Clean up expired rate limit records (call periodically)
 */
export function cleanupRateLimitStore(): void {
  const now = Date.now();
  for (const [key, record] of rateLimitStore.entries()) {
    if (now > record.resetAt) {
      rateLimitStore.delete(key);
    }
  }
}

// Run cleanup every 5 minutes
if (typeof setInterval !== 'undefined') {
  setInterval(cleanupRateLimitStore, 5 * 60 * 1000);
}

/**
 * Verify CAPTCHA token (stubbed - integrate with Turnstile/reCAPTCHA)
 * 
 * Example integration:
 * 
 * For Cloudflare Turnstile:
 * ```
 * const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
 *   method: 'POST',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: JSON.stringify({
 *     secret: process.env.TURNSTILE_SECRET_KEY,
 *     response: token,
 *     remoteip: ip,
 *   }),
 * });
 * const data = await response.json();
 * return data.success === true;
 * ```
 * 
 * For Google reCAPTCHA v3:
 * ```
 * const response = await fetch(`https://www.google.com/recaptcha/api/siteverify`, {
 *   method: 'POST',
 *   headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
 *   body: `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${token}`,
 * });
 * const data = await response.json();
 * return data.success === true && data.score >= 0.5;
 * ```
 */
export async function verifyCaptcha(token: string, ip?: string): Promise<boolean> {
  // TODO: Integrate with your CAPTCHA provider
  // For now, return true to allow submissions
  console.warn('CAPTCHA verification is stubbed - integrate with Turnstile/reCAPTCHA');
  return true;
}

/**
 * Get client IP from request headers
 */
export function getClientIp(request: Request): string {
  // Check common headers (adjust based on your hosting/proxy setup)
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }

  const realIp = request.headers.get('x-real-ip');
  if (realIp) {
    return realIp;
  }

  // Fallback
  return 'unknown';
}

/**
 * CSRF Protection Notes:
 * 
 * Next.js App Router doesn't have built-in CSRF protection like Pages Router.
 * Recommended approaches:
 * 
 * 1. **Double Submit Cookie Pattern:**
 *    - Set a random token in a cookie on form page load
 *    - Include the same token in a hidden form field or header
 *    - Verify they match on submission
 * 
 * 2. **SameSite Cookie Attribute:**
 *    - Set cookies with `SameSite=Lax` or `SameSite=Strict`
 *    - This prevents cookies from being sent in cross-site requests
 * 
 * 3. **Origin/Referer Header Check:**
 *    - Verify the Origin or Referer header matches your domain
 *    - Not foolproof but adds a layer of protection
 * 
 * 4. **Use a library:**
 *    - Consider `csrf` npm package or similar
 * 
 * Example implementation:
 * ```typescript
 * import { randomBytes } from 'crypto';
 * 
 * // On form page load (Server Component):
 * const csrfToken = randomBytes(32).toString('hex');
 * cookies().set('csrf-token', csrfToken, { 
 *   httpOnly: true, 
 *   sameSite: 'strict',
 *   secure: process.env.NODE_ENV === 'production'
 * });
 * 
 * // In form submission API route:
 * const cookieToken = cookies().get('csrf-token')?.value;
 * const headerToken = request.headers.get('x-csrf-token');
 * if (!cookieToken || cookieToken !== headerToken) {
 *   return Response.json({ error: 'Invalid CSRF token' }, { status: 403 });
 * }
 * ```
 */

/**
 * Verify origin header matches expected domain
 */
export function verifyOrigin(request: Request, allowedOrigins: string[]): boolean {
  const origin = request.headers.get('origin');
  const referer = request.headers.get('referer');

  if (!origin && !referer) {
    // No origin/referer header - might be a direct API call
    // Decide based on your security requirements
    return false;
  }

  const requestOrigin = origin || (referer ? new URL(referer).origin : null);
  if (!requestOrigin) return false;

  return allowedOrigins.some((allowed) => requestOrigin === allowed);
}
