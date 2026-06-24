"use client";

import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const driverFormSchema = z.object({
  fullname: z.string().refine((value) => value.split(" ").length > 2, {
    error: "Fullname must be ",
  }),
});

export function DriverForm() {
  const form = useForm({
    defaultValues: {
      fullname: "",
    },
    validators: {
      onSubmit: driverFormSchema,
    },
    onSubmit: async (value) => {
      <pre className="mt-2 w-[320px] overflow-x-auto rounded-md bg-code p-4 text-code-foreground">
        <code>{JSON.stringify(value, null, 2)}</code>
      </pre>;
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <form.Field
        name="fullname"
        children={(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field data-invalid={isInvalid}>
              <FieldLabel htmlFor={field.name}>Full name</FieldLabel>
              <Input />
            </Field>
          );
        }}
      />
    </form>
  );
}
