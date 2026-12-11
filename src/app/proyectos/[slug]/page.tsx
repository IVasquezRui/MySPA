import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  Github,
  Lightbulb,
  Lock,
  Shield,
} from "lucide-react";
import { projectsData } from "@/data/projects";
import { ProjectTabs } from "@/components/projects/ProjectTabs";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Proyecto no encontrado" };
  }

  return {
    title: project.name,
    description: `${project.role}. ${project.summary}`,
    openGraph: {
      title: `${project.name} | Iván Vásquez — Jr. Software Developer`,
      description: project.summary,
      images: ["/images/ivan-profile.jpg"],
    },
  };
}

export default async function ProyectoDetallePage({ params }: PageProps) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-10">
      {/* Breadcrumb Back Link */}
      <Link
        href="/proyectos"
        className="inline-flex items-center gap-2 font-mono text-xs font-medium text-ink-secondary transition-colors hover:text-ink-primary"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Volver al catálogo de proyectos</span>
      </Link>

      {/* Project Header */}
      <header className="editorial-card rounded-2xl p-6 sm:p-10 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-accent-soft px-2.5 py-1 font-mono text-xs font-medium text-accent">
              {project.category}
            </span>
            <span className="rounded-md border border-line-subtle bg-elevated px-2.5 py-1 font-mono text-xs text-ink-secondary">
              {project.badge}
            </span>
          </div>

          {project.repoVisibility === "public" && project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line-subtle bg-primary px-3.5 py-2 font-mono text-xs font-medium text-ink-primary transition-colors hover:border-line-strong"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>Ver repositorio en GitHub</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-lg border border-line-subtle bg-elevated px-3.5 py-2 font-mono text-xs text-ink-muted">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{project.repoLabel ?? "Repositorio institucional (acceso privado)"}</span>
            </span>
          )}
        </div>

        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink-primary">
            {project.name}
          </h1>
          <p className="mt-2 font-mono text-sm text-accent">{project.role}</p>
        </div>

        <p className="text-base leading-relaxed text-ink-secondary">
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-line-subtle bg-primary px-2.5 py-1 font-mono text-xs text-ink-secondary"
            >
              {tech}
            </span>
          ))}
        </div>
      </header>

      {/* Metrics Section */}
      <section aria-labelledby="metrics-heading">
        <h2 id="metrics-heading" className="sr-only">
          Métricas clave del proyecto
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="editorial-card rounded-xl p-5">
              <span className="block font-mono text-xs text-ink-muted">
                {metric.label}
              </span>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-ink-primary">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-ink-secondary">{metric.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Problem, Context & Challenge */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="editorial-card rounded-2xl p-6 space-y-2">
          <h2 className="text-lg font-bold text-ink-primary">
            Contexto y Problema
          </h2>
          <p className="text-sm leading-relaxed text-ink-secondary">
            {project.deepDive.context}
          </p>
          <p className="text-sm leading-relaxed text-ink-secondary pt-1">
            {project.problem}
          </p>
        </div>

        <div className="editorial-card rounded-2xl p-6 space-y-2">
          <h2 className="text-lg font-bold text-ink-primary">
            Desafío Técnico
          </h2>
          <p className="text-sm leading-relaxed text-ink-secondary">
            {project.deepDive.challenge}
          </p>
        </div>
      </section>

      {/* Interactive Accessible Tabs */}
      <section aria-labelledby="tabs-heading">
        <h2 id="tabs-heading" className="text-xl font-bold text-ink-primary mb-4">
          Desglose Técnico Interactivo
        </h2>
        <ProjectTabs project={project} />
      </section>

      {/* Architectural Decisions */}
      <section className="editorial-card rounded-2xl p-6 sm:p-8 space-y-5">
        <h2 className="flex items-center gap-2 text-xl font-bold text-ink-primary">
          <Cpu className="h-5 w-5 text-accent" aria-hidden="true" />
          <span>Decisiones de Arquitectura</span>
        </h2>

        <ul className="space-y-3">
          {project.deepDive.architectureDetails.map((detail) => (
            <li
              key={detail}
              className="flex items-start gap-3 rounded-xl border border-line-subtle bg-primary p-4"
            >
              <CheckCircle2
                className="h-4 w-4 text-accent shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span className="text-sm leading-relaxed text-ink-secondary">
                {detail}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Security & Learnings */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="editorial-card rounded-2xl p-6 space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-ink-primary">
            <Shield className="h-5 w-5 text-status-success" aria-hidden="true" />
            <span>Seguridad Defensiva</span>
          </h2>
          <ul className="space-y-2.5">
            {project.deepDive.securityHighlights.map((sec) => (
              <li
                key={sec}
                className="rounded-lg border border-line-subtle bg-primary p-3 text-sm text-ink-secondary leading-relaxed"
              >
                {sec}
              </li>
            ))}
          </ul>
        </section>

        <section className="editorial-card rounded-2xl p-6 space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-ink-primary">
            <Lightbulb className="h-5 w-5 text-accent" aria-hidden="true" />
            <span>Aprendizajes de Ingeniería</span>
          </h2>
          <ul className="space-y-2.5">
            {project.learnings.map((learning) => (
              <li
                key={learning}
                className="rounded-lg border border-line-subtle bg-primary p-3 text-sm text-ink-secondary leading-relaxed"
              >
                {learning}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Verified Code Contract */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-ink-primary">
          Ejemplo de Contrato / Implementación
        </h2>
        <div
          className="overflow-hidden rounded-2xl border"
          style={{
            backgroundColor: "var(--code-bg)",
            borderColor: "var(--code-border)",
          }}
        >
          <div
            className="flex items-center justify-between border-b px-5 py-3"
            style={{ borderColor: "var(--code-border)" }}
          >
            <span className="font-mono text-xs text-slate-300">
              {project.deepDive.codeSnippet.filename}
            </span>
            <span className="font-mono text-[11px] uppercase text-slate-400">
              {project.deepDive.codeSnippet.language}
            </span>
          </div>
          <pre
            className="overflow-x-auto p-5 font-mono text-xs sm:text-sm leading-relaxed"
            style={{ color: "var(--code-text)" }}
          >
            <code>{project.deepDive.codeSnippet.code}</code>
          </pre>
        </div>
      </section>
    </div>
  );
}
