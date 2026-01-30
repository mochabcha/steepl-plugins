"use client";
import { Button, Field, Heading, Input, Textarea, chakra } from "@chakra-ui/react";
import { SimpleGrid } from "@/components/ui/SimpleGrid";

export default function ContactFormView({ action }: { action: (fd: FormData) => Promise<void> }) {
  return (
    <chakra.form action={action} mt={2}>
      <Heading mb={4}>Contact Us</Heading>
      <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
        <Field.Root>
          <Field.Label>Name</Field.Label>
          <Input name="name" />
        </Field.Root>
        <Field.Root>
          <Field.Label>Email</Field.Label>
          <Input name="email" type="email" />
        </Field.Root>
        <Field.Root gridColumn={{ md: 'span 2' }}>
          <Field.Label>Subject</Field.Label>
          <Input name="subject" />
        </Field.Root>
        <Field.Root gridColumn={{ md: 'span 2' }}>
          <Field.Label>Message</Field.Label>
          <Textarea name="message" rows={6} />
        </Field.Root>
      </SimpleGrid>
      <Button type="submit" mt={4}>Send</Button>
    </chakra.form>
  );
}
