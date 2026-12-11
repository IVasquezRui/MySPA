"use client";

import React, { useEffect, useId, useState } from "react";
import { AlertCircle, CheckCircle2, Mail, Send } from "lucide-react";

type FormStatus = "idle" | "submitting" | "success" | "error";

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  form?: string;
}

export function ContactForm() {
  const formId = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [startedAt, setStartedAt] = useState<number>(0);

  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [mailtoFallbackUrl, setMailtoFallbackUrl] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFieldErrors({});
    setFeedbackMessage("");
    setMailtoFallbackUrl(null);
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          website,
          startedAt,
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
        mode?: string;
        mailtoUrl?: string;
        errors?: FieldErrors;
        error?: string;
      };

      if (!response.ok) {
        setStatus("error");
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        setFeedbackMessage(
          data.error || "Revisa los campos señalados e inténtalo de nuevo."
        );
        return;
      }

      setStatus("success");
      setFeedbackMessage(
        data.message || "Solicitud procesada correctamente."
      );
      if (data.mailtoUrl) {
        setMailtoFallbackUrl(data.mailtoUrl);
      }

      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setStartedAt(Date.now());
    } catch {
      setStatus("error");
      setFeedbackMessage(
        "No se pudo conectar con el servidor. Puedes enviarme un correo directo usando el botón inferior."
      );
      const fallbackSubject = encodeURIComponent(subject || "Contacto desde Portafolio");
      const fallbackBody = encodeURIComponent(`Nombre: ${name}\nCorreo: ${email}\n\n${message}`);
      setMailtoFallbackUrl(`mailto:ivasquezrui@gmail.com?subject=${fallbackSubject}&body=${fallbackBody}`);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="editorial-card rounded-2xl p-6 sm:p-8 space-y-5"
    >
      <div>
        <h2 className="text-xl font-bold text-ink-primary">
          Enviar un mensaje directo
        </h2>
        <p className="mt-1 text-sm text-ink-secondary">
          Respondo habitualmente en menos de 24 horas hábiles para procesos de selección, entrevistas técnicas o colaboración.
        </p>
      </div>

      {/* Honeypot anti-spam field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>No completar este campo</label>
        <input
          id={`${formId}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${formId}-name`}
            className="block text-sm font-medium text-ink-primary mb-1.5"
          >
            Nombre completo <span className="text-accent">*</span>
          </label>
          <input
            id={`${formId}-name`}
            name="name"
            type="text"
            required
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? `${formId}-name-error` : undefined}
            placeholder="Ej. María González"
            className="w-full rounded-lg border border-line-subtle bg-primary px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-accent focus:outline-none"
          />
          {fieldErrors.name && (
            <p id={`${formId}-name-error`} className="mt-1.5 text-xs text-red-600 dark:text-red-400">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${formId}-email`}
            className="block text-sm font-medium text-ink-primary mb-1.5"
          >
            Correo electrónico <span className="text-accent">*</span>
          </label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            required
            maxLength={120}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? `${formId}-email-error` : undefined}
            placeholder="nombre@empresa.com"
            className="w-full rounded-lg border border-line-subtle bg-primary px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-accent focus:outline-none"
          />
          {fieldErrors.email && (
            <p id={`${formId}-email-error`} className="mt-1.5 text-xs text-red-600 dark:text-red-400">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={`${formId}-subject`}
          className="block text-sm font-medium text-ink-primary mb-1.5"
        >
          Asunto
        </label>
        <input
          id={`${formId}-subject`}
          name="subject"
          type="text"
          maxLength={120}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          aria-invalid={Boolean(fieldErrors.subject)}
          aria-describedby={fieldErrors.subject ? `${formId}-subject-error` : undefined}
          placeholder="Oportunidad Jr. Software Developer / Entrevista técnica"
          className="w-full rounded-lg border border-line-subtle bg-primary px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-accent focus:outline-none"
        />
        {fieldErrors.subject && (
          <p id={`${formId}-subject-error`} className="mt-1.5 text-xs text-red-600 dark:text-red-400">
            {fieldErrors.subject}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor={`${formId}-message`}
          className="block text-sm font-medium text-ink-primary mb-1.5"
        >
          Mensaje <span className="text-accent">*</span>
        </label>
        <textarea
          id={`${formId}-message`}
          name="message"
          required
          rows={5}
          maxLength={2000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? `${formId}-message-error` : undefined}
          placeholder="Cuéntame brevemente sobre el rol, el equipo técnico o el proyecto..."
          className="w-full rounded-lg border border-line-subtle bg-primary px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-accent focus:outline-none resize-y"
        />
        {fieldErrors.message && (
          <p id={`${formId}-message-error`} className="mt-1.5 text-xs text-red-600 dark:text-red-400">
            {fieldErrors.message}
          </p>
        )}
      </div>

      {/* Feedback Regions */}
      {status === "success" && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-status-success/40 bg-status-success-soft p-4 text-sm text-ink-primary space-y-2"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-5 w-5 text-status-success shrink-0 mt-0.5" aria-hidden="true" />
            <p>{feedbackMessage}</p>
          </div>
          {mailtoFallbackUrl && (
            <div className="pl-7">
              <a
                href={mailtoFallbackUrl}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent underline underline-offset-4 hover:text-accent-hover"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Abrir en mi cliente de correo prellenado</span>
              </a>
            </div>
          )}
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          aria-live="polite"
          className="rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-ink-primary space-y-2"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
            <p>{feedbackMessage}</p>
          </div>
          {mailtoFallbackUrl && (
            <div className="pl-7">
              <a
                href={mailtoFallbackUrl}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent underline underline-offset-4"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Enviar directamente vía cliente de correo</span>
              </a>
            </div>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-accent-button px-6 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>{status === "submitting" ? "Validando y enviando..." : "Enviar mensaje"}</span>
      </button>
    </form>
  );
}
