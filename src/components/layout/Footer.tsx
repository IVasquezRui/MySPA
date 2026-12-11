import React from "react";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-line-subtle bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="text-sm font-semibold text-ink-primary">
            Iván Vásquez — Jr. Software Developer
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            © 2026 Iván Vásquez. Ingeniería de Software · Next.js, TypeScript y Python (FastAPI).
          </p>
        </div>

        <nav
          aria-label="Navegación de pie de página"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-secondary"
        >
          <Link href="/" className="transition-colors hover:text-ink-primary">
            Inicio
          </Link>
          <Link href="/proyectos" className="transition-colors hover:text-ink-primary">
            Proyectos
          </Link>
          <Link href="/experiencia" className="transition-colors hover:text-ink-primary">
            Experiencia
          </Link>
          <Link href="/contacto" className="transition-colors hover:text-ink-primary">
            Contacto
          </Link>
        </nav>

        <div className="flex items-center gap-4 text-ink-secondary">
          <a
            href="https://github.com/IVasquezRui"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Perfil de GitHub"
            className="transition-colors hover:text-ink-primary"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/ivan-manuel-vasquez-rui/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Perfil de LinkedIn"
            className="transition-colors hover:text-ink-primary"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="mailto:ivasquezrui@gmail.com"
            aria-label="Enviar correo electrónico"
            className="transition-colors hover:text-ink-primary"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
