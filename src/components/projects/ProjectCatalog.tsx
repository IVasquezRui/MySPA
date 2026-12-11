"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Github, Lock } from "lucide-react";
import { ProjectCategory, ProjectDetail } from "@/data/projects";

const CATEGORIES: Array<"Todos" | ProjectCategory> = [
  "Todos",
  "Ciberseguridad",
  "Backend & IA",
  "Full-Stack Web",
];

export function ProjectCatalog({ projects }: { projects: ProjectDetail[] }) {
  const [selectedCategory, setSelectedCategory] = useState<"Todos" | ProjectCategory>("Todos");

  const filteredProjects =
    selectedCategory === "Todos"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-8">
      {/* Category Filter */}
      <div
        role="group"
        aria-label="Filtrar proyectos por área técnica"
        className="flex flex-wrap items-center gap-2"
      >
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={active}
              className={`rounded-lg border px-3.5 py-2 text-xs font-mono font-medium transition-colors ${
                active
                  ? "border-accent bg-accent-button text-accent-foreground"
                  : "border-line-subtle bg-surface text-ink-secondary hover:border-line-strong hover:text-ink-primary"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 gap-6">
        {filteredProjects.map((project) => (
          <article
            key={project.slug}
            className="editorial-card rounded-2xl p-6 sm:p-8 flex flex-col gap-6"
          >
            {/* Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-line-subtle pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="rounded-md bg-accent-soft px-2.5 py-1 font-mono text-xs font-medium text-accent">
                    {project.category}
                  </span>
                  <span className="rounded-md border border-line-subtle bg-elevated px-2.5 py-1 font-mono text-xs text-ink-secondary">
                    {project.badge}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-ink-primary">
                  {project.name}
                </h2>
                <p className="mt-1 font-mono text-xs text-ink-muted">
                  Rol: {project.role}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {project.repoVisibility === "public" && project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line-subtle bg-primary px-3 py-2 font-mono text-xs font-medium text-ink-primary transition-colors hover:border-line-strong"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Repositorio</span>
                  </a>
                ) : (
                  <span
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line-subtle bg-elevated px-3 py-2 font-mono text-xs text-ink-muted"
                    title="Código privado o institucional"
                  >
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{project.repoLabel ?? "Repo institucional"}</span>
                  </span>
                )}

                <Link
                  href={`/proyectos/${project.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-accent-button px-4 py-2 font-mono text-xs font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
                >
                  <span>Detalle técnico</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Problem & Solution Summary */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-line-subtle bg-primary p-4">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                  Problema Resuelto
                </h3>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {project.problem}
                </p>
              </div>

              <div className="rounded-xl border border-line-subtle bg-primary p-4">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                  Solución Implementada
                </h3>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {project.summary}
                </p>
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-line-subtle bg-elevated/60 px-4 py-3"
                >
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    {metric.label}
                  </span>
                  <span className="mt-0.5 block font-mono text-lg font-bold tabular-nums text-ink-primary">
                    {metric.value}
                  </span>
                  <span className="mt-0.5 block text-xs text-ink-secondary">
                    {metric.desc}
                  </span>
                </div>
              ))}
            </div>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2 pt-1">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-line-subtle bg-primary px-2.5 py-1 font-mono text-xs text-ink-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
