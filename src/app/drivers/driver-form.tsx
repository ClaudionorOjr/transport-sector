"use client";

import { useForm } from "@tanstack/react-form";
import { LoaderIcon } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const driverFormSchema = z.object({
  fullname: z.string().refine((value) => value.trim().split(" ").length >= 2, {
    error: "É preciso adicionar o nome completo do motorista.",
  }),
  cnh: z.string().min(11, { error: "CNH deve conter 11 dígitos." }),
});

export function DriverForm({ ...props }: React.ComponentProps<"form">) {
  const form = useForm({
    defaultValues: {
      fullname: "",
      cnh: "",
    },
    validators: {
      onSubmit: driverFormSchema,
    },
    onSubmit: async ({ value }) => {
      await new Promise((resolve) => setTimeout(resolve, 5000));

      toast("Submit successfuly", {
        description: (
          <pre className="mt-2 w-[320px] overflow-x-auto rounded-md bg-code p-4 text-code-foreground">
            <code>{JSON.stringify(value, null, 2)}</code>
          </pre>
        ),
      });
    },
  });

  return (
    <form
      id="driver-form"
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
      {...props}
    >
      <div className="flex flex-1 flex-col gap-2">
        <form.Field
          name="fullname"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Nome completo</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />

        <form.Field
          name="cnh"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field aria-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>CNH</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={field.state.value}
                  onChange={(e) =>
                    field.handleChange(e.target.value.replace(/\D/g, ""))
                  }
                  onBlur={field.handleBlur}
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />

        <form.Subscribe
          selector={(state) => [state.canSubmit, state.isSubmitting]}
          children={([canSubmit, isSubmitting]) => (
            <Button
              type="submit"
              form="driver-form"
              disabled={!canSubmit}
              aria-live="polite"
            >
              {isSubmitting ? (
                <LoaderIcon className="animate-spin" />
              ) : (
                "Salvar"
              )}
            </Button>
          )}
        />
      </div>
    </form>
  );
}
