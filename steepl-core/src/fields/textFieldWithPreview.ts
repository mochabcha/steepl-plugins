import type { Field } from 'payload';

/**
 * Text Field with Variable Preview
 * 
 * Automatically adds variable preview UI to text fields
 * Use this for any text field that supports variables
 */

export function textFieldWithPreview(config: {
  name: string;
  label: string;
  type?: 'text' | 'textarea';
  defaultValue?: string;
  required?: boolean;
  description?: string;
  placeholder?: string;
  condition?: (data: any, siblingData: any) => boolean;
}): Field[] {
  const {
    name,
    label,
    type = 'text',
    defaultValue,
    required,
    description,
    placeholder,
    condition,
  } = config;

  const textField: Field = type === 'textarea' 
    ? {
        name,
        type: 'textarea',
        label,
        defaultValue,
        required,
        admin: {
          description: description || 'Use {{variableName}} to insert dynamic variables',
          placeholder,
          condition,
        },
      }
    : {
        name,
        type: 'text',
        label,
        defaultValue,
        required,
        admin: {
          description: description || 'Use {{variableName}} to insert dynamic variables',
          placeholder,
          condition,
        },
      };

  // Return just the text field - preview components are optional and provided by host app
  return [textField];
}

/**
 * Multiple text fields with preview
 * Convenience function for title + subtitle pattern
 */
export function titleSubtitleWithPreview(options?: {
  titleLabel?: string;
  subtitleLabel?: string;
  titleDefault?: string;
  subtitleDefault?: string;
  condition?: (data: any, siblingData: any) => boolean;
}): Field[] {
  const {
    titleLabel = 'Section Title',
    subtitleLabel = 'Section Subtitle',
    titleDefault,
    subtitleDefault,
    condition,
  } = options || {};

  return [
    ...textFieldWithPreview({
      name: 'title',
      label: titleLabel,
      type: 'text',
      defaultValue: titleDefault,
      condition,
    }),
    ...textFieldWithPreview({
      name: 'subtitle',
      label: subtitleLabel,
      type: 'textarea',
      defaultValue: subtitleDefault,
      condition,
    }),
  ];
}
