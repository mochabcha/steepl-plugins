'use client';

import { Field, Input } from '@chakra-ui/react';

interface TextFieldProps {
  field: any;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function TextField({ field, value, onChange, error }: TextFieldProps) {
  return (
    <Field.Root required={field.required} invalid={!!error}>
      <Field.Label>
        {field.label}
        {field.required && <span style={{ color: 'red' }}> *</span>}
      </Field.Label>
      <Input
        type="text"
        value={value || ''}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
        placeholder={field.placeholder}
        minLength={field.format?.minLength}
        maxLength={field.format?.maxLength}
        aria-describedby={error ? `${field.key}-error` : field.helpText ? `${field.key}-help` : undefined}
      />
      {field.helpText && !error && (
        <Field.HelperText id={`${field.key}-help`}>{field.helpText}</Field.HelperText>
      )}
      {error && (
        <Field.ErrorText id={`${field.key}-error`}>{error}</Field.ErrorText>
      )}
    </Field.Root>
  );
}
