"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

const fields = [
  { id: "name", label: "Name", type: "text", autoComplete: "name", required: true },
  {
    id: "email",
    label: "Email",
    type: "email",
    autoComplete: "email",
    required: true,
  },
  {
    id: "company",
    label: "Company (optional)",
    type: "text",
    autoComplete: "organization",
    required: false,
  },
];

export function ContactForm({ className }) {
  const [status, setStatus] = useState("idle");

  function handleSubmit(e) {
    e.preventDefault();
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div
        className={cn(
          "rounded-2xl border border-brand/15 bg-surface-mint/50 p-8 text-center dark:border-white/10 dark:bg-brand-dark/30",
          className,
        )}
        role="status"
      >
        <p className="text-lg font-semibold text-foreground">Thank you.</p>
        <p className="mt-2 text-muted">
          We&apos;ve received your message and will get back to you shortly.
        </p>
        <Button
          type="button"
          variant="ghost"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("space-y-6", className)}
      noValidate
    >
      {fields.map((f) => (
        <div key={f.id}>
          <label
            htmlFor={f.id}
            className="mb-2 block text-sm font-medium text-foreground"
          >
            {f.label}
          </label>
          <input
            id={f.id}
            name={f.id}
            type={f.type}
            autoComplete={f.autoComplete}
            required={f.required}
            className="w-full rounded-xl border border-brand/20 bg-card px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted focus:border-brand focus:ring-2 focus:ring-brand/20 dark:border-white/15 dark:focus:ring-white/20"
          />
        </div>
      ))}
      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-sm font-medium text-foreground"
        >
          How can we help?
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full resize-y rounded-xl border border-brand/20 bg-card px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted focus:border-brand focus:ring-2 focus:ring-brand/20 dark:border-white/15 dark:focus:ring-white/20"
          placeholder="Hiring need, coaching goals, or workshop ideas…"
        />
      </div>
      <Button type="submit" size="lg" className="w-full sm:w-auto">
        Submit
      </Button>
    </form>
  );
}
