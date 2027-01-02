"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { sayThanks } from "@/components/site/ThankYou";

const EMPTY = { name: "", phone: "", email: "", message: "" };

export function ContactForm({ kind = "contact", cta = "Send message" }: { kind?: "contact" | "careers"; cta?: string }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<typeof EMPTY>>({});

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
{
    setValues((v) => ({ ...v, [k]: e.target.value }));
    setErrors((now) => ({ ...now, [k]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Partial<typeof EMPTY> = {};
    if (!values.name.trim()) next.name = "Please add your name.";
    if (!values.phone.trim() && !values.email.trim()) next.phone = "Please add a phone number or an email.";
    if (values.email && !/^\S+@\S+\.\S+$/.test(values.email)) next.email = "That email does not look right.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      document.getElementById(`c-${first}`)?.focus();
      return;
    }
    setValues(EMPTY);
    sayThanks();
  };

  const field = (k: keyof typeof EMPTY) => ({
    "aria-invalid": !!errors[k] || undefined,
    "aria-describedby": errors[k] ? `c-${k}-error` : undefined,
  });
  const errorText = (k: keyof typeof EMPTY) =>
    errors[k] ? (
      <p id={`c-${k}-error`} className="text-sm text-destructive">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-5 rounded-lg border border-border bg-card p-6 sm:p-8">
      <div className="space-y-2">
        <Label htmlFor="c-name">Name</Label>
        <Input id="c-name" autoComplete="name" value={values.name} onChange={set("name")} {...field("name")} />
        {errorText("name")}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="c-phone">Phone</Label>
          <Input id="c-phone" type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} {...field("phone")} />
          {errorText("phone")}
        </div>
        <div className="space-y-2">
          <Label htmlFor="c-email">Email</Label>
          <Input id="c-email" type="email" autoComplete="email" value={values.email} onChange={set("email")} {...field("email")} />
          {errorText("email")}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="c-message">{kind === "careers" ? "Tell us about yourself" : "How can we help?"}</Label>
        <Textarea id="c-message" rows={5} value={values.message} onChange={set("message")} className="resize-none" />
      </div>
      <Button type="submit" variant="cta" size="lg" className="w-full">
        <span>{cta}</span>
      </Button>
    </form>
  );
}
