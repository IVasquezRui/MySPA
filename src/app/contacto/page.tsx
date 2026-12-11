import React from "react";
import type { Metadata } from "next";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta con Iván Vásquez (Jr. Software Developer / Desarrollador de Software Junior). Disponible para oportunidades remotas o híbridas en desarrollo web y backend.",
};

export default function ContactoPage() {
  const email = "ivasquezrui@gmail.com";

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="mb-10 max-w-3xl space-y-3">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
          Canales Directos
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink-primary">
          Contacto &amp; Disponibilidad Laboral
        </h1>
        <p className="text-base leading-relaxed text-ink-secondary">
          Abierto a posiciones de{" "}
          <span className="font-medium text-ink-primary">
            Jr. Software Developer / Desarrollador de Software Junior
          </span>{" "}
          (Full-Stack, Backend Python/FastAPI o Frontend Next.js/TypeScript) en modalidad remota o híbrida.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Direct Info & Availability */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="editorial-card rounded-2xl p-6 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-status-success-soft px-3 py-1 font-mono text-xs font-semibold text-status-success">
              <span className="h-2 w-2 rounded-full bg-status-success" aria-hidden="true" />
              <span>Disponible para incorporación</span>
            </div>

            <div className="space-y-1">
              <h2 className="text-lg font-bold text-ink-primary">
                Iván Vásquez
              </h2>
              <p className="font-mono text-xs text-ink-muted">
                Jr. Software Developer · Ingeniería Informática (UNETI)
              </p>
            </div>

            <div className="space-y-3 border-t border-line-subtle pt-4 text-sm">
              <div className="flex items-center gap-2.5 text-ink-secondary">
                <MapPin className="h-4 w-4 text-accent shrink-0" aria-hidden="true" />
                <span>Caracas, Venezuela (Remoto internacional / Híbrido)</span>
              </div>

              <div className="flex items-center gap-2.5 text-ink-secondary">
                <Mail className="h-4 w-4 text-accent shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${email}`}
                  className="font-mono text-xs sm:text-sm text-ink-primary hover:text-accent underline underline-offset-4"
                >
                  {email}
                </a>
              </div>
            </div>

            <div className="pt-1">
              <CopyEmailButton email={email} />
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-line-subtle pt-5">
              <a
                href="https://github.com/IVasquezRui"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-line-subtle bg-primary px-4 py-2.5 text-sm font-medium text-ink-primary transition-colors hover:border-line-strong"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/ivan-manuel-vasquez-rui/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-line-subtle bg-primary px-4 py-2.5 text-sm font-medium text-ink-primary transition-colors hover:border-line-strong"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </aside>

        {/* Right Column: Accessible Contact Form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
