/**
 * Recurring Events Utilities
 * 
 * Helper functions for formatting and working with recurring events
 */

export interface RecurringEventData {
  recurrenceType?: 'weekly' | 'monthly' | 'custom';
  weeklyDay?: string;
  monthlyOrdinal?: string;
  monthlyDay?: string;
  customRecurrence?: string;
}

const dayNames: Record<string, string> = {
  'sunday': 'Sunday',
  'monday': 'Monday',
  'tuesday': 'Tuesday',
  'wednesday': 'Wednesday',
  'thursday': 'Thursday',
  'friday': 'Friday',
  'saturday': 'Saturday',
};

const dayNamesShort: Record<string, string> = {
  'sunday': 'Sun',
  'monday': 'Mon',
  'tuesday': 'Tue',
  'wednesday': 'Wed',
  'thursday': 'Thu',
  'friday': 'Fri',
  'saturday': 'Sat',
};

const ordinalNames: Record<string, string> = {
  'first': 'First',
  'second': 'Second',
  'third': 'Third',
  'fourth': 'Fourth',
  'last': 'Last',
};

const ordinalNamesShort: Record<string, string> = {
  'first': '1st',
  'second': '2nd',
  'third': '3rd',
  'fourth': '4th',
  'last': 'Last',
};

/**
 * Format a recurring event's schedule to a human-readable string
 * @param event - The recurring event data
 * @param short - Whether to use short format (for cards/lists)
 * @returns Formatted recurrence string
 */
export function formatRecurrence(event: RecurringEventData, short = false): string {
  const { recurrenceType, weeklyDay, monthlyOrdinal, monthlyDay, customRecurrence } = event;

  // Custom recurrence - use the custom text
  if (recurrenceType === 'custom' && customRecurrence) {
    return customRecurrence;
  }

  const days = short ? dayNamesShort : dayNames;
  const ordinals = short ? ordinalNamesShort : ordinalNames;

  // Weekly recurrence - "Every [Day]"
  if (recurrenceType === 'weekly' && weeklyDay) {
    return `Every ${days[weeklyDay] || weeklyDay}`;
  }

  // Monthly recurrence - "[Ordinal] [Day] of the Month"
  if (recurrenceType === 'monthly' && monthlyOrdinal && monthlyDay) {
    const ordinal = ordinals[monthlyOrdinal] || monthlyOrdinal;
    const day = days[monthlyDay] || monthlyDay;
    return short ? `${ordinal} ${day}` : `${ordinal} ${day} of the Month`;
  }

  return 'Recurring Event';
}

/**
 * Check if an event is a recurring event
 * @param event - The event data
 * @returns True if the event has a recurrence type
 */
export function isRecurringEvent(event: any): boolean {
  return !!event.recurrenceType;
}

/**
 * Get the appropriate URL for an event (regular or recurring)
 * @param event - The event data
 * @returns The URL path for the event
 */
export function getEventUrl(event: any): string {
  return isRecurringEvent(event) 
    ? `/recurring-events/${event.slug}` 
    : `/events/${event.slug}`;
}
