import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Award, Briefcase, CheckCircle2, ExternalLink, GraduationCap } from "lucide-react";
import {
  certificationsData,
  engineeringPrinciples,
  experiencesData,
} from "@/data/experience";
import { stackCategories } from "@/data/stack";
import { StackIcon } from "@/components/ui/StackIcon";
import { PrintResumeButton } from "@/components/ui/PrintResumeButton";

export const metadata: Metadata = {
  title: "Experiencia, Formación & Stack Técnico",
  description:
    "Trayectoria profesional y académica de Iván Vásquez (Jr. Software Developer): experiencia en UNETI, Dyaca y DEM-TSJ, formación en Ingeniería Informática, stack tecnológico por categorías y simulaciones Forage.",
};

export default function ExperienciaPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-16">
      {/* Header */}
      <header className="flex flex-col gap-6 border-b border-line-subtle pb-10 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            Currículum &amp; Perfil Técnico
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink-primary">
            Experiencia, Formación &amp; Stack
          </h1>
          <p className="text-base leading-relaxed text-ink-secondary">
            Perfil de{" "}
            <span className="font-medium text-ink-primary">
              Jr. Software Developer (Desarrollador de Software Junior)
            </span>{" "}
            con base previa en soporte de infraestructura Linux y redes corporativas, en transición consolidada hacia desarrollo full-stack y backend.
          </p>
        </div>

        <PrintResumeButton />
      </header>

      {/* Experience & Education Timeline */}
      <section aria-labelledby="timeline-heading" className="space-y-8">
        <div>
          <h2 id="timeline-heading" className="text-2xl font-bold text-ink-primary">
            Trayectoria Profesional &amp; Académica
          </h2>
          <p className="mt-1 text-sm text-ink-secondary">
            Historial cronológico verificable en desarrollo institucional, infraestructura de sistemas y estudios universitarios.
          </p>
        </div>

        <ol className="relative border-l border-line-strong ml-3 sm:ml-4 space-y-8">
          {experiencesData.map((item) => (
            <li key={item.id} className="relative pl-7 sm:pl-9">
              <span
                className={`absolute -left-4 top-1 flex h-8 w-8 items-center justify-center rounded-full border ${
                  item.current
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-line-strong bg-surface text-ink-muted"
                }`}
                aria-hidden="true"
              >
                {item.type === "education" ? (
                  <GraduationCap className="h-4 w-4" />
                ) : (
                  <Briefcase className="h-4 w-4" />
                )}
              </span>

              <div className="editorial-card rounded-2xl p-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-accent">
                    {item.period}
                  </span>
                  {item.current && (
                    <span className="rounded-full bg-status-success-soft px-3 py-0.5 font-mono text-[11px] font-semibold text-status-success">
                      Actual
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-ink-primary">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-ink-secondary">
                    {item.organization} · <span className="text-ink-muted">{item.location}</span>
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-line-subtle bg-primary px-2.5 py-1 font-mono text-xs text-ink-secondary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Certifications & Job Simulations */}
      <section aria-labelledby="certs-heading" className="space-y-6">
        <div>
          <h2 id="certs-heading" className="text-2xl font-bold text-ink-primary">
            Certificados, Hackathons &amp; Simulaciones Laborales
          </h2>
          <p className="mt-1 text-sm text-ink-secondary">
            Certificaciones verificables de participación en hackathons presenciales y simulaciones prácticas en Forage.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {certificationsData.map((cert) => (
            <article
              key={cert.id}
              className="editorial-card rounded-2xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold text-accent">
                    <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{cert.organization}</span>
                  </div>
                  <span className="font-mono text-[11px] text-ink-muted">
                    {cert.period}
                  </span>
                </div>

                <h3 className="text-base font-bold text-ink-primary">
                  {cert.role}
                </h3>

                <p className="text-sm leading-relaxed text-ink-secondary">
                  {cert.description}
                </p>

                {cert.credentialId && (
                  <p className="font-mono text-[11px] text-ink-muted pt-1">
                    Código de verificación: <span className="text-ink-primary">{cert.credentialId}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line-subtle pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded border border-line-subtle bg-primary px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {cert.certificateUrl && (
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-print inline-flex items-center gap-1.5 rounded-lg border border-line-subtle bg-primary px-3 py-1.5 font-mono text-xs font-medium text-accent transition-colors hover:border-accent hover:bg-accent-soft"
                  >
                    <span>Ver PDF</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Stack Tecnológico por Categorías (sin barras subjetivas) */}
      <section aria-labelledby="stack-heading" className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="stack-heading" className="text-2xl font-bold text-ink-primary">
              Stack Tecnológico por Categorías
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Herramientas y tecnologías utilizadas en proyectos reales. Haz clic en las etiquetas vinculadas para ver su implementación.
            </p>
          </div>
          <Link
            href="/proyectos"
            className="text-sm font-medium text-accent hover:text-accent-hover"
          >
            Ver proyectos →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {stackCategories.map((category) => (
            <div
              key={category.id}
              className="editorial-card rounded-2xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line-subtle bg-accent-soft text-accent">
                    <StackIcon name={category.iconName} />
                  </span>
                  <h3 className="text-base font-bold text-ink-primary">
                    {category.title}
                  </h3>
                </div>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {category.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) =>
                  skill.projectSlug ? (
                    <Link
                      key={skill.name}
                      href={`/proyectos/${skill.projectSlug}`}
                      className="rounded-lg border border-line-subtle bg-primary px-2.5 py-1.5 font-mono text-xs font-medium text-ink-primary transition-colors hover:border-accent hover:text-accent"
                      title={`Ver implementación en ${skill.projectSlug.toUpperCase()}`}
                    >
                      {skill.name}
                    </Link>
                  ) : (
                    <span
                      key={skill.name}
                      className="rounded-lg border border-line-subtle bg-elevated px-2.5 py-1.5 font-mono text-xs text-ink-secondary"
                    >
                      {skill.name}
                    </span>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Engineering Principles */}
      <section aria-labelledby="principles-heading" className="space-y-6">
        <div>
          <h2 id="principles-heading" className="text-2xl font-bold text-ink-primary">
            Forma de Trabajo &amp; Criterio de Ingeniería
          </h2>
          <p className="mt-1 text-sm text-ink-secondary">
            Prácticas que aplico al diseñar, implementar y revisar software en equipo.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {engineeringPrinciples.map((item) => (
            <div
              key={item.title}
              className="editorial-card rounded-2xl p-6 flex items-start gap-3"
            >
              <CheckCircle2
                className="h-5 w-5 text-accent shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-base font-bold text-ink-primary">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
