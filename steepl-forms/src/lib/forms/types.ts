/**
 * TypeScript types for the Form Editor system
 */

export type FieldType =
  | 'text'
  | 'textarea'
  | 'email'
  | 'phone'
  | 'url'
  | 'number'
  | 'integer'
  | 'currency'
  | 'checkbox'
  | 'radio'
  | 'selectSingle'
  | 'selectMulti'
  | 'date'
  | 'time'
  | 'datetime'
  | 'file'
  | 'image'
  | 'nameGroup'
  | 'addressGroup';

export type NotificationMode = 'immediate' | 'daily' | 'weekly';

export interface FormFieldOption {
  label: string;
  value: string;
}

export interface NameGroupConfig {
  first?: boolean;
  middle?: boolean;
  last?: boolean;
  suffix?: boolean;
}

export interface AddressGroupConfig {
  line1?: boolean;
  line2?: boolean;
  city?: boolean;
  state?: boolean;
  postalCode?: boolean;
  country?: boolean;
}

export interface FieldFormat {
  // Text/Textarea
  minLength?: number;
  maxLength?: number;
  regexPattern?: string;
  regexMessage?: string;

  // Number/Integer/Currency/Date/Time/DateTime
  min?: number;
  max?: number;
  step?: number;

  // Select/Radio
  options?: FormFieldOption[];

  // Multi-Select
  maxSelected?: number;

  // File/Image
  maxSizeMB?: number;
  allowedTypes?: string[];

  // NameGroup
  nameGroup?: NameGroupConfig;

  // AddressGroup
  addressGroup?: AddressGroupConfig;
}

export interface FormField {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  helpText?: string;
  defaultValue?: any;
  autofillFrom?: string;
  visibleOn?: ('desktop' | 'tablet' | 'mobile')[];
  format?: FieldFormat;
}

export interface FormSettings {
  notificationMode: NotificationMode;
  additionalRecipients?: Array<{ email: string }>;
  webhookUrl?: string;
  enableCaptcha?: boolean;
}

export interface Form {
  id: string;
  title: string;
  slug: string;
  owner: string | User;
  fields: FormField[];
  settings?: FormSettings;
  createdAt: string;
  updatedAt: string;
}

export interface FormEntry {
  id: string;
  form: string | Form;
  submittedBy?: string | User;
  payload: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
  digestSent: boolean;
  lastDigestSentAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  role?: string;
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

export interface SubmitFormRequest {
  formId: string;
  values: Record<string, any>;
  captchaToken?: string;
}

export interface SubmitFormResponse {
  ok: boolean;
  entryId?: string;
  error?: string;
  errors?: Record<string, string>;
}

export interface DigestRequest {
  formId: string;
  period: 'daily' | 'weekly';
}

export interface DigestResponse {
  ok: boolean;
  message?: string;
  error?: string;
}
