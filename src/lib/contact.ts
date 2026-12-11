export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
  startedAt?: number;
}

export interface ContactValidationResult {
  valid: boolean;
  isHoneypot?: boolean;
  errors: Partial<Record<"name" | "email" | "subject" | "message" | "form", string>>;
  sanitized?: {
    name: string;
    email: string;
    subject: string;
    message: string;
  };
}

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

function stripControlChars(input: string, allowNewlines = false): string {
  if (allowNewlines) {
    return input.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "");
  }
  return input.replace(/[\x00-\x1F\x7F]/g, "");
}

export function validateContactPayload(raw: unknown): ContactValidationResult {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {
      valid: false,
      errors: { form: "Formato de solicitud inválido." },
    };
  }

  const record = raw as Record<string, unknown>;

  // Honeypot anti-spam check
  if (typeof record.website === "string" && record.website.trim().length > 0) {
    return {
      valid: false,
      isHoneypot: true,
      errors: {},
    };
  }

  // Bot speed check (< 1.5s since form mount)
  if (typeof record.startedAt === "number" && Number.isFinite(record.startedAt)) {
    const elapsed = Date.now() - record.startedAt;
    if (elapsed >= 0 && elapsed < 1500) {
      return {
        valid: false,
        isHoneypot: true,
        errors: {},
      };
    }
  }

  const errors: ContactValidationResult["errors"] = {};

  const rawName = typeof record.name === "string" ? stripControlChars(record.name).trim() : "";
  if (rawName.length < 2 || rawName.length > 80) {
    errors.name = "Ingresa tu nombre completo (entre 2 y 80 caracteres).";
  }

  const rawEmail = typeof record.email === "string" ? record.email.trim().toLowerCase() : "";
  if (
    rawEmail.length < 5 ||
    rawEmail.length > 120 ||
    /[\r\n]/.test(rawEmail) ||
    !EMAIL_REGEX.test(rawEmail)
  ) {
    errors.email = "Ingresa un correo electrónico válido.";
  }

  const rawSubject =
    typeof record.subject === "string" ? stripControlChars(record.subject).trim() : "";
  if (rawSubject.length > 120) {
    errors.subject = "El asunto no puede superar los 120 caracteres.";
  }

  const rawMessage =
    typeof record.message === "string" ? stripControlChars(record.message, true).trim() : "";
  if (rawMessage.length < 10 || rawMessage.length > 2000) {
    errors.message = "El mensaje debe tener entre 10 y 2000 caracteres.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      name: rawName,
      email: rawEmail,
      subject: rawSubject || "Contacto desde Portafolio Web",
      message: rawMessage,
    },
  };
}
