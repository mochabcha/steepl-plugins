'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  Box,
  Button,
  Container,
  Heading,
  Input,
  Stack,
  VStack,
  Text,
  Link,
  Separator,
  Field,
} from '@chakra-ui/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGoogle, faFacebook } from '@fortawesome/free-brands-svg-icons';
import NextLink from 'next/link';

export default function SignInView() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const searchParams = useSearchParams();
  const router = useRouter();
  const callbackUrl = searchParams?.get('callbackUrl') || '/';

  const handleCredentialsSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError('Invalid email or password. Please try again.');
      } else if (result?.ok) {
        router.push(callbackUrl);
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialSignIn = (provider: 'google' | 'facebook') => {
    signIn(provider, { callbackUrl });
  };

  return (
    <Container maxW="420px" py={{ base: 8, md: 16 }} px={4}>
      <VStack align="stretch" gap={6}>
        <VStack align="center" gap={2}>
          <Heading size="xl" color="text.default" textAlign="center">
            Welcome to Steepl
          </Heading>
          <Text color="text.muted" fontSize="md" textAlign="center">
            Sign in to access your account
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
            {/* Social Sign In */}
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

            {/* Email/Password Sign In */}
            <form onSubmit={handleCredentialsSignIn}>
              <VStack align="stretch" gap={4}>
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
                  Sign In
                </Button>
              </VStack>
            </form>

            <Separator />

            {/* Sign Up Link */}
            <VStack align="center" gap={2}>
              <Text color="text.muted" fontSize="sm">
                Don&apos;t have an account?
              </Text>
              <Link as={NextLink} href="/auth/signup" color="brand.500" fontWeight="semibold">
                Create an account
              </Link>
            </VStack>
          </VStack>
        </Box>

        <Text color="text.muted" fontSize="sm" textAlign="center">
          By signing in, you agree to our Terms of Service and Privacy Policy.
        </Text>
      </VStack>
    </Container>
  );
}
