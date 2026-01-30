'use client';

import { Box, Heading, Text } from '@chakra-ui/react';

interface SignupSectionProps {
  event: {
    id: string;
    title: string;
    signupForm?: string | { id: string; title: string };
    [key: string]: any;
  };
  currentUser?: any;
}

/**
 * Renders a signup form for an event if one is attached
 */
export function SignupSection({ event, currentUser }: SignupSectionProps) {
  // Check if event has a signup form attached
  const formId = typeof event.signupForm === 'string' 
    ? event.signupForm 
    : event.signupForm?.id;

  if (!formId) {
    // No form attached, render nothing
    return null;
  }

  return (
    <Box py={8}>
      <Heading size="lg" mb={6}>
        Sign Up for {event.title}
      </Heading>
      <Text color="fg.muted">
        Form rendering coming soon
      </Text>
    </Box>
  );
}
