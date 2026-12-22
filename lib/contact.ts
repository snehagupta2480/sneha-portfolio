export type ContactMessage = { name: string; email: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactMessage, string>>;

export const LIMITS = { name: 100, email: 200, message: 4000 };

type Result =
  | { ok: true; data: ContactMessage }
  | { ok: false; errors: ContactErrors };

/** Checks untrusted input. Used by the API, so never rely on the browser alone. */
export function parseContact(input: unknown): Result {
  const raw = (input ?? {}) as Record<string, unknown>;
  const text = (key: string) =>
    typeof raw[key] === "string" ? (raw[key] as string).trim() : "";

  const data: ContactMessage = {
    // The name goes into the subject line, so it must stay on one line.
    name: text("name").replace(/\s+/g, " "),
    email: text("email"),
    message: text("message"),
  };
  const errors: ContactErrors = {};

  if (!data.name) errors.name = "Enter your name.";
  else if (data.name.length > LIMITS.name)
    errors.name = `Keep your name under ${LIMITS.name} characters.`;

  if (
    data.email.length > LIMITS.email ||
    !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(data.email)
  )
    errors.email = "Enter an email address like name@example.com.";

  if (!data.message) errors.message = "Write a message.";
  else if (data.message.length > LIMITS.message)
    errors.message = `Keep your message under ${LIMITS.message} characters.`;

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}
