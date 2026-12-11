import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Database,
  FileText,
  Layout,
  Mail,
  MapPin,
  Server,
  ShieldCheck,
} from "lucide-react";
import { projectsData } from "@/data/projects";
import { MotionReveal } from "@/components/ui/MotionReveal";

const CORE_CAPABILITIES = [
  {
    title: "Frontend Moderno",
    description:
      "Aplicaciones web accesibles y rápidas con Next.js (App Router), React, TypeScript y Tailwind CSS.",
    icon: Layout,
  },
  {
    title: "Backend & APIs",
    description:
      "Servicios REST en Python (FastAPI) con validación estricta en Pydantic v2, autenticación JWT y pruebas con Pytest.",
    icon: Server,
  },
  {
    title: "Datos & Contenedores",
    description:
      "Modelado relacional en PostgreSQL/MariaDB, caché con Redis y entornos reproducibles en Docker Compose.",
    icon: Database,
  },
  {
    title: "IA Aplicada & Seguridad",
    description:
      "Flujos RAG (ChromaDB), herramientas MCP con respaldo determinista y buenas prácticas defensivas OWASP.",
    icon: ShieldCheck,
  },
];

export default function HomePage() {
  const featuredProjects = projectsData.filter((p) => p.featured);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      {/* ================= HERO EDITORIAL (1 VIEWPORT) ================= */}
      <section className="py-12 sm:py-20 border-b border-line-subtle">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Value Proposition & Direct CTAs */}
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-line-subtle bg-surface px-3.5 py-1.5 text-xs font-mono text-ink-secondary">
              <span className="h-2 w-2 rounded-full bg-status-success" aria-hidden="true" />
              <span>Disponible · Modalidad Remota o Híbrida</span>
            </div>

            <div>
              <p className="font-mono text-sm font-semibold uppercase tracking-wider text-accent">
                Jr. Software Developer · Desarrollador de Software Junior
              </p>
              <h1 className="mt-2 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.08] text-ink-primary">
                Iván Vásquez
              </h1>
              <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-ink-secondary">
                Estudiante de Ingeniería Informática (UNETI) enfocado en construir aplicaciones web claras, APIs mantenibles en{" "}
                <span className="font-medium text-ink-primary">Python (FastAPI)</span> y interfaces con{" "}
                <span className="font-medium text-ink-primary">Next.js y TypeScript</span>, aplicando arquitectura por capas, pruebas automatizadas y fundamentos de seguridad defensiva.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/proyectos"
                className="inline-flex items-center gap-2 rounded-lg bg-accent-button px-5 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
              >
                <span>Ver proyectos técnicos</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/contacto"
                className="inline-flex items-center gap-2 rounded-lg border border-line-subtle bg-surface px-5 py-3 text-sm font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-elevated"
              >
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Contactar</span>
              </Link>

              <Link
                href="/experiencia"
                className="inline-flex items-center gap-2 rounded-lg border border-line-subtle bg-primary px-5 py-3 text-sm font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink-primary"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Experiencia y CV</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 font-mono text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                Caracas, Venezuela
              </span>
              <span>UNETI · Ingeniería Informática</span>
              <span>@IVasquezRui</span>
            </div>
          </div>

          {/* Right Column: Clean Profile Portrait & Verifiable Summary Card */}
          <div className="lg:col-span-4">
            <div className="editorial-card rounded-2xl p-5 space-y-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-line-subtle bg-elevated">
                <Image
                  src="/images/ivan-profile.jpg"
                  alt="Retrato de Iván Vásquez, Jr. Software Developer"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="object-cover object-top"
                />
              </div>

              <div className="space-y-2 border-t border-line-subtle pt-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-ink-muted">Rol objetivo</span>
                  <span className="font-semibold text-ink-primary">Jr. Software Developer</span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-ink-muted">Stack principal</span>
                  <span className="text-ink-secondary">Next.js · FastAPI · SQL</span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-ink-muted">Experiencia previa</span>
                  <span className="text-ink-secondary">UNETI · Dyaca · DEM-TSJ</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= RESUMEN DE CAPACIDADES TÉCNICAS ================= */}
      <section className="py-16 border-b border-line-subtle">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Fundamentos Técnicos
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-ink-primary">
              Lo que aporto a un equipo de ingeniería
            </h2>
          </div>
          <Link
            href="/experiencia"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
          >
            <span>Explorar stack completo</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_CAPABILITIES.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <MotionReveal key={cap.title} delay={idx * 0.05}>
                <div className="editorial-card h-full rounded-xl p-5 flex flex-col gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-line-subtle bg-accent-soft text-accent">
                    <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-ink-primary">
                    {cap.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {cap.description}
                  </p>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </section>

      {/* ================= VISTA PREVIA DE PROYECTOS DESTACADOS ================= */}
      <section className="py-16 border-b border-line-subtle">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Prueba de Trabajo
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-ink-primary">
              Proyectos destacados
            </h2>
          </div>
          <Link
            href="/proyectos"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
          >
            <span>Ver los {projectsData.length} proyectos y filtros</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredProjects.map((project, idx) => (
            <MotionReveal key={project.slug} delay={idx * 0.06}>
              <article className="editorial-card flex h-full flex-col justify-between rounded-2xl p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="rounded-md bg-accent-soft px-2.5 py-1 font-mono text-xs font-medium text-accent">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      {project.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-ink-primary">
                    {project.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-ink-muted">
                    {project.role}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 space-y-4 border-t border-line-subtle pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-line-subtle bg-primary px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/proyectos/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
                  >
                    <span>Ver arquitectura y métricas</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* ================= CTA FINAL A CONTACTO ================= */}
      <section className="py-16">
        <div className="editorial-card rounded-2xl p-8 sm:p-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Abierto a oportunidades Junior</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-ink-primary">
              ¿Buscas un Desarrollador de Software Junior comprometido con la calidad técnica?
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary">
              Escríbeme para coordinar una entrevista técnica o conversar sobre cómo puedo aportar en tu equipo de desarrollo.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 rounded-lg bg-accent-button px-5 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Ir a Contacto</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
