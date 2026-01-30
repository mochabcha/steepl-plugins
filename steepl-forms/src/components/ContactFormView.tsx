/**
 * ContactFormView - CMS Block Integration Layer
 * 
 * Wraps the centralized ContactForm organism with CMS-specific logic:
 * - sectionControls integration
 * - CMS prop mapping
 * 
 * NO UI components defined here - pure composition from organisms.
 */

'use client';

import React from 'react';
import { Box, Container } from '@chakra-ui/react';
import { ContactForm } from '@/components/organisms/ContactForm/ContactForm';
import { getSectionStyles } from '../utils/sectionStyles';

interface ContactFormViewProps {
  title?: string;
  description?: string;
  fields?: any[];
  submitButtonText?: string;
  successMessage?: string;
  recipientEmail?: string;
  enableCaptcha?: boolean;
  sectionWidth?: string;
  sectionPadding?: string;
  contentAlignment?: string;
  textAlign?: string;
  backgroundScheme?: string;
  customBackground?: string;
  customForeground?: string;
  backgroundImage?: any;
  backgroundOverlay?: boolean;
  overlayOpacity?: number;
  overlayColor?: string;
  enableBorderRadius?: boolean;
  borderRadius?: string;
  enableShadow?: boolean;
  shadowSize?: string;
  anchorId?: string;
}

export const ContactFormView: React.FC<ContactFormViewProps> = (props) => {
  const {
    title,
    description,
    fields = [],
    submitButtonText,
    successMessage,
    recipientEmail,
    enableCaptcha,
    sectionWidth = 'container',
    sectionPadding = 'md',
    contentAlignment = 'center',
    textAlign = 'center',
    backgroundScheme = 'none',
    customBackground,
    customForeground,
    backgroundImage,
    backgroundOverlay = false,
    overlayOpacity = 50,
    overlayColor = '#000000',
    enableBorderRadius = false,
    borderRadius = 'md',
    enableShadow = false,
    shadowSize = 'md',
    anchorId,
  } = props;
  
  // Get section styles from sectionControls
  const styles = getSectionStyles({
    backgroundScheme,
    customBackground,
    customForeground,
    backgroundImage,
    backgroundOverlay,
    overlayOpacity,
    overlayColor,
    enableBorderRadius,
    borderRadius,
    enableShadow,
    shadowSize,
  });
  
  const paddingMap: Record<string, string> = { none: '0', sm: '4', md: '8', lg: '16', xl: '24' };
  const widthMap: Record<string, string> = { full: 'full', container: 'container.xl', narrow: 'container.md', wide: 'container.2xl' };

  // Contact form submission handler
  const handleContactSubmit = async (data: Record<string, string>) => {
    // TODO: Implement contact form submission API
    console.log('Contact form submitted:', { data, recipientEmail, enableCaptcha });
  };

  // Use centralized ContactForm organism
  return (
    <Box as="section" id={anchorId} py={paddingMap[sectionPadding] || '8'} {...styles.container}>
      <Container maxW={widthMap[sectionWidth] || 'container.xl'}>
        <ContactForm
          title={title}
          description={description}
          fields={fields}
          submitButtonText={submitButtonText}
          successMessage={successMessage}
          recipientEmail={recipientEmail}
          enableCaptcha={enableCaptcha}
          contentAlignment={contentAlignment as 'left' | 'center' | 'right'}
          textAlign={textAlign as 'left' | 'center' | 'right'}
          onSubmit={handleContactSubmit}
        />
      </Container>
    </Box>
  );
};
