"use client";
import { ReactNode } from "react";
import { Controller, Control } from "react-hook-form";
import { Field, Input, Textarea } from "@chakra-ui/react";

type Props = {
  control: Control<any>;
  name: string;
  label: string;
  type?: string;
  textarea?: boolean;
  placeholder?: string;
};

export default function FormField({ control, name, label, type = 'text', textarea, placeholder }: Props) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field.Root invalid={!!fieldState.error}>
          <Field.Label>{label}</Field.Label>
          {textarea ? (
            <Textarea {...field} placeholder={placeholder} />
          ) : (
            <Input {...field} type={type} placeholder={placeholder} />
          )}
          <Field.ErrorText>{fieldState.error?.message}</Field.ErrorText>
        </Field.Root>
      )}
    />
  );
}
