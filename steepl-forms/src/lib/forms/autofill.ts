/**
 * Autofill utilities for pre-populating form fields from user data
 */

export interface CurrentUser {
  id: string;
  email?: string;
  name?: {
    first?: string;
    last?: string;
    full?: string;
  };
  phone?: string;
  address?: {
    line1?: string;
    line2?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
  };
  [key: string]: any;
}

/**
 * Map of autofillFrom keys to user object accessors
 */
export const autofillMap: Record<string, (user: CurrentUser) => any> = {
  'user.email': (user) => user.email,
  'user.name': (user) => user.name?.full || `${user.name?.first || ''} ${user.name?.last || ''}`.trim(),
  'user.name.first': (user) => user.name?.first,
  'user.name.last': (user) => user.name?.last,
  'user.phone': (user) => user.phone,
  'user.address.line1': (user) => user.address?.line1,
  'user.address.line2': (user) => user.address?.line2,
  'user.address.city': (user) => user.address?.city,
  'user.address.state': (user) => user.address?.state,
  'user.address.postalCode': (user) => user.address?.postalCode,
  'user.address.country': (user) => user.address?.country,
};

/**
 * Get autofill value for a field
 */
export function getAutofillValue(autofillFrom: string, user?: CurrentUser): any {
  if (!user || !autofillFrom) return undefined;

  const accessor = autofillMap[autofillFrom];
  if (!accessor) return undefined;

  return accessor(user);
}

/**
 * Prefill form values from user data
 * Returns a map of field keys to prefilled values
 */
export function prefillFormValues(
  fields: Array<{ key: string; autofillFrom?: string }>,
  user?: CurrentUser,
): Record<string, any> {
  if (!user) return {};

  const prefilled: Record<string, any> = {};

  for (const field of fields) {
    if (field.autofillFrom) {
      const value = getAutofillValue(field.autofillFrom, user);
      if (value !== undefined && value !== null && value !== '') {
        prefilled[field.key] = value;
      }
    }
  }

  return prefilled;
}
