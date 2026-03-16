"use client";

import { useForm, FormProvider, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { contactSchema, type ContactInput } from "@/lib/validations/contact";
import type { ContactWithDetails, Tag } from "@/types";
import Input from "@/components/ui/Input";
import Label from "@/components/ui/Label";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import PhotoUpload from "./PhotoUpload";
import AddressFields from "./AddressFields";
import TagSelector from "./TagSelector";

interface ContactFormProps {
  defaultValues?: Partial<ContactInput>;
  contactId?: string;
  tags: Tag[];
}

export default function ContactForm({ defaultValues, contactId, tags }: ContactFormProps) {
  const router = useRouter();
  const [error, setError] = useState("");

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const methods = useForm<ContactInput>({
    resolver: zodResolver(contactSchema) as any,
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      company: "",
      jobTitle: "",
      notes: "",
      photo: "",
      tagIds: [],
      addresses: [],
      ...defaultValues,
    },
  });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = methods;

  const onSubmit = async (data: ContactInput & Record<string, unknown>) => {
    setError("");
    const url = contactId ? `/api/contacts/${contactId}` : "/api/contacts";
    const method = contactId ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const body = await res.json();
      setError(body.error ?? "Something went wrong");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  };

  const firstName = watch("firstName");
  const lastName = watch("lastName");

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Photo */}
        <section>
          <Controller
            name="photo"
            control={methods.control}
            render={({ field }) => (
              <PhotoUpload
                firstName={firstName}
                lastName={lastName}
                value={field.value ?? ""}
                onChange={field.onChange}
              />
            )}
          />
        </section>

        {/* Basic Info */}
        <section className="space-y-4">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
            Basic Info
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName">First name *</Label>
              <Input id="firstName" {...register("firstName")} error={errors.firstName?.message} />
              {errors.firstName && (
                <p className="mt-1 text-xs text-red-500">{errors.firstName.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="lastName">Last name</Label>
              <Input id="lastName" {...register("lastName")} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="company">Company</Label>
              <Input id="company" {...register("company")} />
            </div>
            <div>
              <Label htmlFor="jobTitle">Job title</Label>
              <Input id="jobTitle" {...register("jobTitle")} />
            </div>
          </div>
        </section>

        {/* Contact Details */}
        <section className="space-y-4">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
            Contact Details
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" {...register("email")} error={errors.email?.message} />
              {errors.email && (
                <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" type="tel" {...register("phone")} />
            </div>
          </div>
        </section>

        {/* Addresses */}
        <section>
          <AddressFields />
        </section>

        {/* Tags */}
        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Tags</h2>
          <TagSelector availableTags={tags} />
        </section>

        {/* Notes */}
        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Notes</h2>
          <Textarea id="notes" rows={4} {...register("notes")} placeholder="Add notes…" />
        </section>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <div className="flex items-center gap-3 pt-2">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving…" : contactId ? "Save changes" : "Create contact"}
          </Button>
          <Button type="button" variant="secondary" onClick={() => router.back()}>
            Cancel
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
