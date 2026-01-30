'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import {
  Box,
  Button,
  Container,
  Heading,
  Input,
  VStack,
  Text,
  Link,
  Separator,
  Field,
} from '@chakra-ui/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGoogle, faFacebook } from '@fortawesome/free-brands-svg-icons';
import NextLink from 'next/link';

export default function SignUpView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      setIsLoading(false);
      return;
    }

    try {
      // Create the member account via Payload API
      const response = await fetch('/api/members/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          password,
          roles: ['member'], // Default role
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create account');
      }

      setSuccess(true);

      // Auto sign in after successful registration
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.ok) {
        router.push('/');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialSignIn = (provider: 'google' | 'facebook') => {
    signIn(provider, { callbackUrl: '/' });
  };

  if (success) {
    return (
      <Container maxW="container.sm" py={{ base: 12, md: 20 }}>
        <VStack align="center" gap={6}>
          <Heading size="xl" color="text.default">
            Account Created!
          </Heading>
          <Text color="text.muted" textAlign="center">
            Your account has been created successfully. Redirecting...
          </Text>
        </VStack>
      </Container>
    );
  }

  return (
    <Container maxW="420px" py={{ base: 8, md: 16 }} px={4}>
      <VStack align="stretch" gap={6}>
        <VStack align="center" gap={2}>
          <Heading size="xl" color="text.default" textAlign="center">
            Join Steepl
          </Heading>
          <Text color="text.muted" fontSize="md" textAlign="center">
            Create your account to get started
          </Text>
        </VStack>

        <Box
          borderWidth="1px"
          borderColor="border.default"
          borderRadius="lg"
          p={6}
          bg="surface.subtle"
        >
          <VStack align="stretch" gap={6}>
            {/* Social Sign Up */}
            <VStack align="stretch" gap={3}>
              <Button
                size="lg"
                variant="outline"
                onClick={() => handleSocialSignIn('google')}
                w="full"
                _dark={{ bg: 'gray.800', color: 'gray.100', borderColor: 'gray.600', _hover: { bg: 'gray.700' } }}
              >
                <FontAwesomeIcon icon={faGoogle} style={{ marginRight: '8px' }} />
                Continue with Google
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => handleSocialSignIn('facebook')}
                w="full"
                bg="#1877F2"
                color="white"
                borderColor="#1877F2"
                _hover={{ bg: '#166FE5' }}
              >
                <FontAwesomeIcon icon={faFacebook} style={{ marginRight: '8px' }} />
                Continue with Facebook
              </Button>
            </VStack>

            <Separator />

            {/* Email/Password Sign Up */}
            <form onSubmit={handleSignUp}>
              <VStack align="stretch" gap={4}>
                <Field.Root>
                  <Field.Label>Full Name</Field.Label>
                  <Input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    size="lg"
                    required
                    bg="surface.subtle"
                    borderColor="border.default"
                    color="text.default"
                    _placeholder={{ color: 'text.muted' }}
                  />
                </Field.Root>

                <Field.Root>
                  <Field.Label>Email</Field.Label>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    size="lg"
                    required
                    bg="surface.subtle"
                    borderColor="border.default"
                    color="text.default"
                    _placeholder={{ color: 'text.muted' }}
                  />
                </Field.Root>

                <Field.Root>
                  <Field.Label>Password</Field.Label>
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    size="lg"
                    required
                    bg="surface.subtle"
                    borderColor="border.default"
                    color="text.default"
                    _placeholder={{ color: 'text.muted' }}
                  />
                  <Field.HelperText>Must be at least 8 characters</Field.HelperText>
                </Field.Root>

                <Field.Root>
                  <Field.Label>Confirm Password</Field.Label>
                  <Input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    size="lg"
                    required
                    bg="surface.subtle"
                    borderColor="border.default"
                    color="text.default"
                    _placeholder={{ color: 'text.muted' }}
                  />
                </Field.Root>

                {error && (
                  <Box
                    p={3}
                    borderRadius="md"
                    bg="red.50"
                    _dark={{ bg: 'red.900' }}
                    borderWidth="1px"
                    borderColor="red.500"
                  >
                    <Text color="red.500" fontSize="sm">
                      {error}
                    </Text>
                  </Box>
                )}

                <Button
                  type="submit"
                  size="lg"
                  colorScheme="brand"
                  loading={isLoading}
                  w="full"
                >
                  Create Account
                </Button>
              </VStack>
            </form>

            <Separator />

            {/* Sign In Link */}
            <VStack align="center" gap={2}>
              <Text color="text.muted" fontSize="sm">
                Already have an account?
              </Text>
              <Link as={NextLink} href="/auth/signin" color="brand.500" fontWeight="semibold">
                Sign in
              </Link>
            </VStack>
          </VStack>
        </Box>

        <Text color="text.muted" fontSize="sm" textAlign="center">
          By creating an account, you agree to our Terms of Service and Privacy Policy.
        </Text>
      </VStack>
    </Container>
  );
}
