/**
 * Recurring Events Utilities
 * 
 * Helpers for working with recurring events and their patterns
 */

/**
 * Check if an event is recurring
 */
export function isRecurringEvent(event: any): boolean {
  return !!(event?.recurringPattern || event?.recurrence);
}

/**
 * Format recurrence pattern for display
 */
export function formatRecurrence(event: any, short = false): string {
  const pattern = event?.recurringPattern || event?.recurrence;
  
  if (!pattern) return '';
  
  const frequency = pattern.frequency || pattern;
  
  const labels: Record<string, string> = {
    daily: short ? 'Daily' : 'Repeats Daily',
    weekly: short ? 'Weekly' : 'Repeats Weekly',
    biweekly: short ? 'Bi-weekly' : 'Repeats Every 2 Weeks',
    monthly: short ? 'Monthly' : 'Repeats Monthly',
    yearly: short ? 'Yearly' : 'Repeats Yearly',
  };
  
  return labels[frequency] || frequency;
}

/**
 * Get URL for an event (handles both regular and recurring)
 */
export function getEventUrl(event: any): string {
  if (!event) return '/events';
  
  const slug = event.slug || event.id;
  
  if (isRecurringEvent(event)) {
    return `/events/recurring/${slug}`;
  }
  
  return `/events/${slug}`;
}

/**
 * Get the next occurrence date for a recurring event
 */
export function getNextOccurrence(event: any): Date | null {
  if (!isRecurringEvent(event)) {
    return event?.start ? new Date(event.start) : null;
  }
  
  // For recurring events, find next occurrence after now
  const now = new Date();
  const startDate = event.start ? new Date(event.start) : null;
  
  if (!startDate) return null;
  
  // Simple logic - return start if in future, otherwise calculate next
  if (startDate > now) return startDate;
  
  const pattern = event.recurringPattern || event.recurrence;
  const frequency = pattern?.frequency || pattern;
  
  const nextDate = new Date(startDate);
  
  while (nextDate <= now) {
    switch (frequency) {
      case 'daily':
        nextDate.setDate(nextDate.getDate() + 1);
        break;
      case 'weekly':
        nextDate.setDate(nextDate.getDate() + 7);
        break;
      case 'biweekly':
        nextDate.setDate(nextDate.getDate() + 14);
        break;
      case 'monthly':
        nextDate.setMonth(nextDate.getMonth() + 1);
        break;
      case 'yearly':
        nextDate.setFullYear(nextDate.getFullYear() + 1);
        break;
      default:
        return null;
    }
  }
  
  return nextDate;
}
