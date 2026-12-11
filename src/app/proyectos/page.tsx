import React from "react";
import type { Metadata } from "next";
import { projectsData } from "@/data/projects";
import { ProjectCatalog } from "@/components/projects/ProjectCatalog";

export const metadata: Metadata = {
  title: "Proyectos Técnicos",
  description:
    "Catálogo de 6 proyectos técnicos de Iván Vásquez (Jr. Software Developer): CENTINELA (IDS/IPS), VeneClave (TOTP Air-Gapped & IA Heurística), SD-UNETI (Next.js + WPGraphQL), Komodo (Go + FastAPI + Expo), VaultMap (Python CLI) y SISU (FastAPI + MCP + RAG).",
};

export default function ProyectosPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="mb-10 max-w-3xl space-y-3">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
          Portafolio de Ingeniería
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink-primary">
          Proyectos de Software &amp; Arquitectura
        </h1>
        <p className="text-base leading-relaxed text-ink-secondary">
          Cada proyecto detalla el problema que resuelve, mi participación específica como{" "}
          <span className="font-medium text-ink-primary">Jr. Software Developer</span>, las decisiones técnicas tomadas y la visibilidad real de cada repositorio.
        </p>
      </header>

      <ProjectCatalog projects={projectsData} />
    </div>
  );
}
