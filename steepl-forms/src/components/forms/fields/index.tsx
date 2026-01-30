'use client';

import { Field, Input, Textarea, Checkbox, RadioGroup, Select, NumberInput, Stack, HStack, VStack } from '@chakra-ui/react';

// ============================================================================
// Base Field Props
// ============================================================================

interface BaseFieldProps {
  field: any;
  value: any;
  onChange: (value: any) => void;
  error?: string;
}

// ============================================================================
// Text Field
// ============================================================================

export function TextField({ field, value, onChange, error }: BaseFieldProps) {
  return (
    <Field.Root required={field.required} invalid={!!error}>
      <Field.Label>
        {field.label}
        {field.required && <span style={{ color: 'red' }}> *</span>}
      </Field.Label>
      <Input
        type="text"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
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

// ============================================================================
// Textarea Field
// ============================================================================

export function TextareaField({ field, value, onChange, error }: BaseFieldProps) {
  return (
    <Field.Root required={field.required} invalid={!!error}>
      <Field.Label>
        {field.label}
        {field.required && <span style={{ color: 'red' }}> *</span>}
      </Field.Label>
      <Textarea
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={field.placeholder}
        minLength={field.format?.minLength}
        maxLength={field.format?.maxLength}
        rows={4}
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

// ============================================================================
// Email Field
// ============================================================================

export function EmailField({ field, value, onChange, error }: BaseFieldProps) {
  return (
    <Field.Root required={field.required} invalid={!!error}>
      <Field.Label>
        {field.label}
        {field.required && <span style={{ color: 'red' }}> *</span>}
      </Field.Label>
      <Input
        type="email"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={field.placeholder}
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

// ============================================================================
// Phone Field
// ============================================================================

export function PhoneField({ field, value, onChange, error }: BaseFieldProps) {
  return (
    <Field.Root required={field.required} invalid={!!error}>
      <Field.Label>
        {field.label}
        {field.required && <span style={{ color: 'red' }}> *</span>}
      </Field.Label>
      <Input
        type="tel"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={field.placeholder}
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

// ============================================================================
// URL Field
// ============================================================================

export function UrlField({ field, value, onChange, error }: BaseFieldProps) {
  return (
    <Field.Root required={field.required} invalid={!!error}>
      <Field.Label>
        {field.label}
        {field.required && <span style={{ color: 'red' }}> *</span>}
      </Field.Label>
      <Input
        type="url"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={field.placeholder}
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

// ============================================================================
// Number Field
// ============================================================================

export function NumberField({ field, value, onChange, error }: BaseFieldProps) {
  return (
    <Field.Root required={field.required} invalid={!!error}>
      <Field.Label>
        {field.label}
        {field.required && <span style={{ color: 'red' }}> *</span>}
      </Field.Label>
      <NumberInput.Root
        value={value ?? ''}
        onValueChange={(details: any) => onChange(isNaN(details.valueAsNumber) ? '' : details.valueAsNumber)}
        min={field.format?.min}
        max={field.format?.max}
        step={field.format?.step}
      >
        <NumberInput.Input
          placeholder={field.placeholder}
          aria-describedby={error ? `${field.key}-error` : field.helpText ? `${field.key}-help` : undefined}
        />
      </NumberInput.Root>
      {field.helpText && !error && (
        <Field.HelperText id={`${field.key}-help`}>{field.helpText}</Field.HelperText>
      )}
      {error && (
        <Field.ErrorText id={`${field.key}-error`}>{error}</Field.ErrorText>
      )}
    </Field.Root>
  );
}

// ============================================================================
// Integer Field
// ============================================================================

export function IntegerField({ field, value, onChange, error }: BaseFieldProps) {
  return (
    <Field.Root required={field.required} invalid={!!error}>
      <Field.Label>
        {field.label}
        {field.required && <span style={{ color: 'red' }}> *</span>}
      </Field.Label>
      <NumberInput.Root
        value={value ?? ''}
        onValueChange={(details: any) => onChange(isNaN(details.valueAsNumber) ? '' : Math.floor(details.valueAsNumber))}
        min={field.format?.min}
        max={field.format?.max}
        step={field.format?.step || 1}
      >
        <NumberInput.Input
          placeholder={field.placeholder}
          aria-describedby={error ? `${field.key}-error` : field.helpText ? `${field.key}-help` : undefined}
        />
      </NumberInput.Root>
      {field.helpText && !error && (
        <Field.HelperText id={`${field.key}-help`}>{field.helpText}</Field.HelperText>
      )}
      {error && (
        <Field.ErrorText id={`${field.key}-error`}>{error}</Field.ErrorText>
      )}
    </Field.Root>
  );
}

// ============================================================================
// Currency Field
// ============================================================================

export function CurrencyField({ field, value, onChange, error }: BaseFieldProps) {
  return (
    <Field.Root required={field.required} invalid={!!error}>
      <Field.Label>
        {field.label}
        {field.required && <span style={{ color: 'red' }}> *</span>}
      </Field.Label>
      <NumberInput.Root
        value={value ?? ''}
        onValueChange={(details: any) => onChange(isNaN(details.valueAsNumber) ? '' : details.valueAsNumber)}
        min={field.format?.min || 0}
        max={field.format?.max}
        step={field.format?.step || 0.01}
        formatOptions={{ style: 'decimal', minimumFractionDigits: 2, maximumFractionDigits: 2 }}
      >
        <NumberInput.Input
          placeholder={field.placeholder}
          aria-describedby={error ? `${field.key}-error` : field.helpText ? `${field.key}-help` : undefined}
        />
      </NumberInput.Root>
      {field.helpText && !error && (
        <Field.HelperText id={`${field.key}-help`}>{field.helpText}</Field.HelperText>
      )}
      {error && (
        <Field.ErrorText id={`${field.key}-error`}>{error}</Field.ErrorText>
      )}
    </Field.Root>
  );
}

// ============================================================================
// Checkbox Field
// ============================================================================

export function CheckboxField({ field, value, onChange, error }: BaseFieldProps) {
  return (
    <Field.Root required={field.required} invalid={!!error}>
      <Checkbox.Root
        checked={!!value}
        onCheckedChange={(e: any) => onChange(e.checked)}
        aria-describedby={error ? `${field.key}-error` : field.helpText ? `${field.key}-help` : undefined}
      >
        <Checkbox.HiddenInput />
        <Checkbox.Control />
        <Checkbox.Label>
          {field.label}
          {field.required && <span style={{ color: 'red' }}> *</span>}
        </Checkbox.Label>
      </Checkbox.Root>
      {field.helpText && !error && (
        <Field.HelperText id={`${field.key}-help`}>{field.helpText}</Field.HelperText>
      )}
      {error && (
        <Field.ErrorText id={`${field.key}-error`}>{error}</Field.ErrorText>
      )}
    </Field.Root>
  );
}

// ============================================================================
// Radio Group Field
// ============================================================================

export function RadioGroupField({ field, value, onChange, error }: BaseFieldProps) {
  const options = field.format?.options || [];

  return (
    <Field.Root required={field.required} invalid={!!error}>
      <Field.Label>
        {field.label}
        {field.required && <span style={{ color: 'red' }}> *</span>}
      </Field.Label>
      <RadioGroup.Root
        value={value || ''}
        onValueChange={(details: any) => onChange(details.value)}
        aria-describedby={error ? `${field.key}-error` : field.helpText ? `${field.key}-help` : undefined}
      >
        <Stack direction="column" gap={2}>
          {options.map((option: any) => (
            <RadioGroup.Item key={option.value} value={option.value}>
              <RadioGroup.ItemHiddenInput />
              <RadioGroup.ItemControl />
              <RadioGroup.ItemText>{option.label}</RadioGroup.ItemText>
            </RadioGroup.Item>
          ))}
        </Stack>
      </RadioGroup.Root>
      {field.helpText && !error && (
        <Field.HelperText id={`${field.key}-help`}>{field.helpText}</Field.HelperText>
      )}
      {error && (
        <Field.ErrorText id={`${field.key}-error`}>{error}</Field.ErrorText>
      )}
    </Field.Root>
  );
}

// ============================================================================
// Select Field (Single)
// ============================================================================

export function SelectField({ field, value, onChange, error }: BaseFieldProps) {
  const options = field.format?.options || [];

  return (
    <Field.Root required={field.required} invalid={!!error}>
      <Field.Label>
        {field.label}
        {field.required && <span style={{ color: 'red' }}> *</span>}
      </Field.Label>
      <select
        value={value || ''}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onChange(e.target.value)}
        style={{
          width: '100%',
          padding: '0.5rem',
          border: '1px solid #e2e8f0',
          borderRadius: '0.375rem',
          fontSize: '1rem',
        }}
        aria-describedby={error ? `${field.key}-error` : field.helpText ? `${field.key}-help` : undefined}
      >
        <option value="">{field.placeholder || 'Select an option'}</option>
        {options.map((option: any) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {field.helpText && !error && (
        <Field.HelperText id={`${field.key}-help`}>{field.helpText}</Field.HelperText>
      )}
      {error && (
        <Field.ErrorText id={`${field.key}-error`}>{error}</Field.ErrorText>
      )}
    </Field.Root>
  );
}

// ============================================================================
// Multi-Select Field
// ============================================================================

export function MultiSelectField({ field, value, onChange, error }: BaseFieldProps) {
  const options = field.format?.options || [];
  const selectedValues = Array.isArray(value) ? value : [];

  const handleToggle = (optionValue: string) => {
    if (selectedValues.includes(optionValue)) {
      onChange(selectedValues.filter((v) => v !== optionValue));
    } else {
      onChange([...selectedValues, optionValue]);
    }
  };

  return (
    <Field.Root required={field.required} invalid={!!error}>
      <Field.Label>
        {field.label}
        {field.required && <span style={{ color: 'red' }}> *</span>}
      </Field.Label>
      <Stack direction="column" gap={2}>
        {options.map((option: any) => (
          <Checkbox.Root
            key={option.value}
            checked={selectedValues.includes(option.value)}
            onCheckedChange={() => handleToggle(option.value)}
          >
            <Checkbox.HiddenInput />
            <Checkbox.Control />
            <Checkbox.Label>{option.label}</Checkbox.Label>
          </Checkbox.Root>
        ))}
      </Stack>
      {field.helpText && !error && (
        <Field.HelperText id={`${field.key}-help`}>{field.helpText}</Field.HelperText>
      )}
      {error && (
        <Field.ErrorText id={`${field.key}-error`}>{error}</Field.ErrorText>
      )}
    </Field.Root>
  );
}

// ============================================================================
// Date Field
// ============================================================================

export function DateField({ field, value, onChange, error }: BaseFieldProps) {
  return (
    <Field.Root required={field.required} invalid={!!error}>
      <Field.Label>
        {field.label}
        {field.required && <span style={{ color: 'red' }}> *</span>}
      </Field.Label>
      <Input
        type="date"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        min={field.format?.min}
        max={field.format?.max}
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

// ============================================================================
// Time Field
// ============================================================================

export function TimeField({ field, value, onChange, error }: BaseFieldProps) {
  return (
    <Field.Root required={field.required} invalid={!!error}>
      <Field.Label>
        {field.label}
        {field.required && <span style={{ color: 'red' }}> *</span>}
      </Field.Label>
      <Input
        type="time"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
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

// ============================================================================
// DateTime Field
// ============================================================================

export function DateTimeField({ field, value, onChange, error }: BaseFieldProps) {
  return (
    <Field.Root required={field.required} invalid={!!error}>
      <Field.Label>
        {field.label}
        {field.required && <span style={{ color: 'red' }}> *</span>}
      </Field.Label>
      <Input
        type="datetime-local"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        min={field.format?.min}
        max={field.format?.max}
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

// ============================================================================
// File Field
// ============================================================================

export function FileField({ field, value, onChange, error }: BaseFieldProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onChange({
        filename: file.name,
        size: file.size,
        type: file.type,
        file, // Store actual file for upload
      });
    }
  };

  return (
    <Field.Root required={field.required} invalid={!!error}>
      <Field.Label>
        {field.label}
        {field.required && <span style={{ color: 'red' }}> *</span>}
      </Field.Label>
      <Input
        type="file"
        onChange={handleFileChange}
        accept={field.format?.allowedTypes?.map((t: any) => t.type || t).join(',')}
        aria-describedby={error ? `${field.key}-error` : field.helpText ? `${field.key}-help` : undefined}
      />
      {value?.filename && (
        <Field.HelperText>Selected: {value.filename}</Field.HelperText>
      )}
      {field.helpText && !error && !value?.filename && (
        <Field.HelperText id={`${field.key}-help`}>{field.helpText}</Field.HelperText>
      )}
      {error && (
        <Field.ErrorText id={`${field.key}-error`}>{error}</Field.ErrorText>
      )}
    </Field.Root>
  );
}

// ============================================================================
// Image Field
// ============================================================================

export function ImageField({ field, value, onChange, error }: BaseFieldProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onChange({
        filename: file.name,
        size: file.size,
        type: file.type,
        file, // Store actual file for upload
      });
    }
  };

  return (
    <Field.Root required={field.required} invalid={!!error}>
      <Field.Label>
        {field.label}
        {field.required && <span style={{ color: 'red' }}> *</span>}
      </Field.Label>
      <Input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        aria-describedby={error ? `${field.key}-error` : field.helpText ? `${field.key}-help` : undefined}
      />
      {value?.filename && (
        <Field.HelperText>Selected: {value.filename}</Field.HelperText>
      )}
      {field.helpText && !error && !value?.filename && (
        <Field.HelperText id={`${field.key}-help`}>{field.helpText}</Field.HelperText>
      )}
      {error && (
        <Field.ErrorText id={`${field.key}-error`}>{error}</Field.ErrorText>
      )}
    </Field.Root>
  );
}

// ============================================================================
// Name Group Field
// ============================================================================

export function NameGroupField({ field, value, onChange, error }: BaseFieldProps) {
  const nameValue = value || {};
  const config = field.format?.nameGroup || {};

  const handleChange = (part: string, val: string) => {
    onChange({ ...nameValue, [part]: val });
  };

  return (
    <Field.Root required={field.required} invalid={!!error}>
      <Field.Label>
        {field.label}
        {field.required && <span style={{ color: 'red' }}> *</span>}
      </Field.Label>
      <VStack gap={3} align="stretch">
        {config.first !== false && (
          <Input
            placeholder="First Name"
            value={nameValue.first || ''}
            onChange={(e) => handleChange('first', e.target.value)}
          />
        )}
        {config.middle && (
          <Input
            placeholder="Middle Name"
            value={nameValue.middle || ''}
            onChange={(e) => handleChange('middle', e.target.value)}
          />
        )}
        {config.last !== false && (
          <Input
            placeholder="Last Name"
            value={nameValue.last || ''}
            onChange={(e) => handleChange('last', e.target.value)}
          />
        )}
        {config.suffix && (
          <Input
            placeholder="Suffix (Jr., Sr., etc.)"
            value={nameValue.suffix || ''}
            onChange={(e) => handleChange('suffix', e.target.value)}
          />
        )}
      </VStack>
      {field.helpText && !error && (
        <Field.HelperText id={`${field.key}-help`}>{field.helpText}</Field.HelperText>
      )}
      {error && (
        <Field.ErrorText id={`${field.key}-error`}>{error}</Field.ErrorText>
      )}
    </Field.Root>
  );
}

// ============================================================================
// Address Group Field
// ============================================================================

export function AddressGroupField({ field, value, onChange, error }: BaseFieldProps) {
  const addressValue = value || {};
  const config = field.format?.addressGroup || {};

  const handleChange = (part: string, val: string) => {
    onChange({ ...addressValue, [part]: val });
  };

  return (
    <Field.Root required={field.required} invalid={!!error}>
      <Field.Label>
        {field.label}
        {field.required && <span style={{ color: 'red' }}> *</span>}
      </Field.Label>
      <VStack gap={3} align="stretch">
        {config.line1 !== false && (
          <Input
            placeholder="Address Line 1"
            value={addressValue.line1 || ''}
            onChange={(e) => handleChange('line1', e.target.value)}
          />
        )}
        {config.line2 && (
          <Input
            placeholder="Address Line 2"
            value={addressValue.line2 || ''}
            onChange={(e) => handleChange('line2', e.target.value)}
          />
        )}
        <HStack gap={3}>
          {config.city !== false && (
            <Input
              placeholder="City"
              value={addressValue.city || ''}
              onChange={(e) => handleChange('city', e.target.value)}
            />
          )}
          {config.state !== false && (
            <Input
              placeholder="State"
              value={addressValue.state || ''}
              onChange={(e) => handleChange('state', e.target.value)}
              maxW="120px"
            />
          )}
        </HStack>
        <HStack gap={3}>
          {config.postalCode !== false && (
            <Input
              placeholder="Postal Code"
              value={addressValue.postalCode || ''}
              onChange={(e) => handleChange('postalCode', e.target.value)}
              maxW="150px"
            />
          )}
          {config.country && (
            <Input
              placeholder="Country"
              value={addressValue.country || ''}
              onChange={(e) => handleChange('country', e.target.value)}
            />
          )}
        </HStack>
      </VStack>
      {field.helpText && !error && (
        <Field.HelperText id={`${field.key}-help`}>{field.helpText}</Field.HelperText>
      )}
      {error && (
        <Field.ErrorText id={`${field.key}-error`}>{error}</Field.ErrorText>
      )}
    </Field.Root>
  );
}
