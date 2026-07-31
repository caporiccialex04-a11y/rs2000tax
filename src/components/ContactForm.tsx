"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/content";

type Variant = "hire" | "contact";

const hireFields = [
  { name: "fullName", label: "Full Name", type: "text", required: true },
  { name: "city", label: "City of Residence", type: "text", required: true },
  { name: "phone", label: "Phone", type: "tel", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  {
    name: "businessType",
    label: "Type of Business",
    type: "select",
    required: true,
    options: ["Trucking", "Business", "Farming"],
  },
  {
    name: "source",
    label: "Where Did You Hear About Us",
    type: "select",
    required: false,
    options: ["Referral", "Google", "Social Media", "Other"],
  },
  { name: "details", label: "Details", type: "textarea", required: false },
] as const;

const contactFields = [
  { name: "name", label: "Name", type: "text", required: true },
  { name: "subject", label: "Subject", type: "text", required: true },
  { name: "date", label: "Today's Date", type: "date", required: false },
  { name: "phone", label: "Phone", type: "tel", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "city", label: "City of Residence", type: "text", required: true },
  {
    name: "industry",
    label: "Type of Industry",
    type: "select",
    required: true,
    options: ["Trucking", "Business", "Farming"],
  },
  {
    name: "source",
    label: "Where Did You Hear About Us",
    type: "select",
    required: false,
    options: ["Facebook", "Twitter", "Google", "Referral", "Other"],
  },
  { name: "message", label: "Message", type: "textarea", required: true },
] as const;

type Props = {
  variant?: Variant;
  className?: string;
};

export function ContactForm({ variant = "contact", className = "" }: Props) {
  const [status, setStatus] = useState<"idle" | "ready">("idle");
  const fields = variant === "hire" ? hireFields : contactFields;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const lines: string[] = [];
    fields.forEach((field) => {
      const value = String(data.get(field.name) || "").trim();
      if (value) lines.push(`${field.label}: ${value}`);
    });

    const subject =
      variant === "hire"
        ? "Hire Our Services — RS2000 Inquiry"
        : String(data.get("subject") || "Website Contact — RS2000");

    const body = encodeURIComponent(lines.join("\n"));
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
    window.location.href = mailto;
    setStatus("ready");
  }

  return (
    <form
      onSubmit={onSubmit}
      className={`grid gap-4 ${className}`}
      noValidate={false}
    >
      {fields.map((field) => {
        const id = `${variant}-${field.name}`;
        const common =
          "w-full rounded-md border border-accent-line bg-white px-3 py-2.5 text-ink shadow-none outline-none transition focus:border-brand-teal";

        return (
          <div key={field.name} className="grid gap-1.5">
            <label htmlFor={id} className="text-sm font-medium text-ink">
              {field.label}
              {field.required ? (
                <span className="text-brand-teal"> *</span>
              ) : null}
            </label>
            {field.type === "textarea" ? (
              <textarea
                id={id}
                name={field.name}
                required={field.required}
                rows={4}
                className={common}
              />
            ) : field.type === "select" ? (
              <select
                id={id}
                name={field.name}
                required={field.required}
                className={common}
                defaultValue=""
              >
                <option value="" disabled>
                  Select…
                </option>
                {"options" in field &&
                  field.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
              </select>
            ) : (
              <input
                id={id}
                name={field.name}
                type={field.type}
                required={field.required}
                className={common}
              />
            )}
          </div>
        );
      })}

      <button
        type="submit"
        className="mt-2 inline-flex items-center justify-center rounded-md bg-brand-teal px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-teal-deep"
      >
        Submit
      </button>

      {status === "ready" ? (
        <p className="text-sm text-ink-soft" role="status">
          Your email app should open with this message addressed to{" "}
          {site.email}. If it does not, please email or call us directly.
          {/* [ADD FORM BACKEND] — wire to your preferred form handler when ready */}
        </p>
      ) : (
        <p className="text-xs text-ink-soft">
          Submitting opens your email client to send to {site.email}.{" "}
          <span className="font-medium text-ink/70">
            [ADD FORM BACKEND]
          </span>
        </p>
      )}
    </form>
  );
}
