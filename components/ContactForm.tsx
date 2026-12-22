"use client";

import { useState, type FormEvent } from "react";
import { LIMITS, type ContactErrors } from "@/lib/contact";

type Status = "idle" | "sending" | "sent" | "failed";

export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    setErrors({});
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (response.ok) {
        form.reset();
        setStatus("sent");
      } else if (response.status === 422) {
        setErrors((await response.json()).errors);
        setStatus("idle");
      } else {
        setStatus("failed");
      }
    } catch {
      setStatus("failed");
    }
  }

  const describe = (key: keyof ContactErrors) => ({
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });
  const error = (key: keyof ContactErrors) =>
    errors[key] && (
      <span className="field-error" id={`${key}-error`}>
        {errors[key]}
      </span>
    );

  return (
    <form className="form" onSubmit={send} noValidate>
      <label>
        Name
        <input name="name" autoComplete="name" maxLength={LIMITS.name} {...describe("name")} />
        {error("name")}
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" maxLength={LIMITS.email} {...describe("email")} />
        {error("email")}
      </label>
      <label className="full">
        Message
        <textarea name="message" rows={5} maxLength={LIMITS.message} {...describe("message")} />
        {error("message")}
      </label>
      <div className="trap" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Sending" : "Send message"}
      </button>
      <p className="status" role="status">
        {status === "sent" && "Message sent. I’ll reply by email."}
        {status === "failed" && `Your message was not sent. Email me at ${email} instead.`}
      </p>
    </form>
  );
}
