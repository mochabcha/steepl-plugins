/**
 * ContactForm Organism
 * 
 * Contact form with configurable fields and validation.
 * Used for contact pages, support requests, and lead capture.
 * 
 * Composes: Heading + Text + Input + Textarea + Button atoms
 */

'use client';

import { useState } from 'react';
import { Box, VStack, Heading, Text, Input, Textarea, Button } from '@/components/atoms';

export interface ContactFormField {
  fieldType: string;
  label?: string;
  placeholder?: string;
  required?: boolean;
}

export interface ContactFormProps {
  /**
   * Form title
   */
  title?: string;
  
  /**
   * Form description
   */
  description?: string;
  
  /**
   * Form fields configuration
   */
  fields?: ContactFormField[];
  
  /**
   * Submit button text
   */
  submitButtonText?: string;
  
  /**
   * Success message
   */
  successMessage?: string;
  
  /**
   * Recipient email (for backend)
   */
  recipientEmail?: string;
  
  /**
   * Enable CAPTCHA
   */
  enableCaptcha?: boolean;
  
  /**
   * Content alignment
   */
  contentAlignment?: 'left' | 'center' | 'right';
  
  /**
   * Text alignment
   */
  textAlign?: 'left' | 'center' | 'right';
  
  /**
   * Submit handler
   */
  onSubmit?: (data: Record<string, string>) => Promise<void>;
}

/**
 * ContactForm - Contact form organism
 * 
 * @example
 * ```tsx
 * <ContactForm
 *   title="Get in Touch"
 *   description="We'd love to hear from you"
 *   fields={[
 *     { fieldType: 'name', placeholder: 'Your name', required: true },
 *     { fieldType: 'email', placeholder: 'Your email', required: true },
 *     { fieldType: 'message', placeholder: 'Your message', required: true }
 *   ]}
 *   submitButtonText="Send Message"
 *   successMessage="Thanks for reaching out!"
 * />
 * ```
 */
export function ContactForm({
  title,
  description,
  fields = [],
  submitButtonText = 'Submit',
  successMessage = 'Thank you for your message!',
  recipientEmail,
  enableCaptcha = false,
  contentAlignment = 'center',
  textAlign = 'center',
  onSubmit,
}: ContactFormProps) {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsSubmitting(true);
    
    try {
      if (onSubmit) {
        await onSubmit(formData);
      } else {
        // TODO: Default form submission API
        console.log('Form submitted:', { formData, recipientEmail, enableCaptcha });
      }
      setSubmitted(true);
      setFormData({});
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (fieldType: string, value: string) => {
    setFormData(prev => ({ ...prev, [fieldType]: value }));
  };

  // Map alignment values
  const alignItems = {
    left: 'flex-start',
    center: 'center',
    right: 'flex-end',
  }[contentAlignment];

  return (
    <VStack
      gap={6}
      maxW="2xl"
      mx="auto"
      align={alignItems}
      w="full"
    >
      {/* Header */}
      {title && (
        <Heading
          as="h2"
          textStyle="sectionHeading"
          color="fg.default"
          textAlign={textAlign}
          w="full"
        >
          {title}
        </Heading>
      )}
      
      {description && (
        <Text
          textStyle="body"
          color="fg.muted"
          textAlign={textAlign}
          w="full"
        >
          {description}
        </Text>
      )}

      {/* Form or Success Message */}
      {!submitted ? (
        <Box as="form" onSubmit={handleSubmit} w="full">
          <VStack gap={4} align="stretch">
            {fields.map((field, index) => {
              const isTextarea = field.fieldType === 'message' || field.fieldType === 'textarea';
              const inputType = field.fieldType === 'email' ? 'email' : field.fieldType === 'phone' ? 'tel' : 'text';

              if (isTextarea) {
                return (
                  <Textarea
                    key={index}
                    placeholder={field.placeholder || field.label}
                    required={field.required}
                    rows={6}
                    value={formData[field.fieldType] || ''}
                    onChange={(e) => handleChange(field.fieldType, e.target.value)}
                    bg="bg.panel"
                    borderColor="border.default"
                    _focus={{
                      borderColor: 'brand.500',
                      boxShadow: '0 0 0 1px var(--chakra-colors-brand-500)',
                    }}
                  />
                );
              }

              return (
                <Input
                  key={index}
                  type={inputType}
                  placeholder={field.placeholder || field.label}
                  required={field.required}
                  value={formData[field.fieldType] || ''}
                  onChange={(e) => handleChange(field.fieldType, e.target.value)}
                  size="lg"
                  bg="bg.panel"
                  borderColor="border.default"
                  _focus={{
                    borderColor: 'brand.500',
                    boxShadow: '0 0 0 1px var(--chakra-colors-brand-500)',
                  }}
                />
              );
            })}

            <Button
              type="submit"
              colorScheme="blue"
              size="lg"
              loading={isSubmitting}
              w="full"
            >
              {submitButtonText}
            </Button>
          </VStack>
        </Box>
      ) : (
        <Text
          fontSize="lg"
          color="green.600"
          fontWeight="semibold"
          textAlign="center"
          w="full"
        >
          {successMessage}
        </Text>
      )}
    </VStack>
  );
}
