"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", minLength: 2, maxLength: 100, error: "Please enter your name." },
  { name: "email", label: "Email", type: "email", autoComplete: "email", minLength: 3, maxLength: 200, error: "Please enter a valid email address." },
  { name: "message", label: "Message", type: "textarea", autoComplete: "off", minLength: 10, maxLength: 2000, error: "Message should be at least 10 characters." },
] as const;

type Status = { state: "idle" | "sending" } | { state: "sent" } | { state: "failed"; message: string };

export function ContactForm({ email }: { email: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const found: Record<string, string> = {};
    for (const field of fields) {
      const input = form.elements.namedItem(field.name) as HTMLInputElement;
      const value = values[field.name].trim();
      if (value.length < field.minLength || !input.validity.valid) found[field.name] = field.error;
    }
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLInputElement).focus();
      return;
    }

    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) throw new Error(data?.error);
      form.reset();
      setStatus({ state: "sent" });
    } catch (error) {
      const message = error instanceof Error && error.message ? error.message : "Your message was not sent.";
      setStatus({ state: "failed", message: `${message} You can also email ${email}.` });
    }
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      {fields.map((field) => {
        const props = {
          id: field.name,
          name: field.name,
          autoComplete: field.autoComplete,
          maxLength: field.maxLength,
          required: true,
          "aria-invalid": Boolean(errors[field.name]),
          "aria-describedby": errors[field.name] ? `${field.name}-error` : undefined,
        };
        return (
          <div key={field.name}>
            <label htmlFor={field.name}>{field.label}</label>
            {field.type === "textarea" ? <textarea rows={5} {...props} /> : <input type={field.type} {...props} />}
            {errors[field.name] && <p className="error" id={`${field.name}-error`}>{errors[field.name]}</p>}
          </div>
        );
      })}
      {/* Honeypot: people never see it, simple bots fill it in. */}
      <div className="trap" aria-hidden>
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="btn send" type="submit" disabled={status.state === "sending"}>
        {status.state === "sending" ? "Sending…" : "Send message"}
        <Send size={18} aria-hidden />
      </button>
      <div role="status">
        {status.state === "sent" && <p className="status" data-ok>Thanks. Your message has been sent.</p>}
        {status.state === "failed" && <p className="status">{status.message}</p>}
      </div>
    </form>
  );
}
