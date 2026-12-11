"use client";

import React, { useId, useState } from "react";
import { ProjectDetail } from "@/data/projects";

type TabKey = "demo" | "architecture" | "aiControl";

const TAB_LIST: Array<{ key: TabKey; label: string }> = [
  { key: "demo", label: "Resumen Funcional" },
  { key: "architecture", label: "Arquitectura" },
  { key: "aiControl", label: "Control & Seguridad" },
];

export function ProjectTabs({ project }: { project: ProjectDetail }) {
  const [activeTab, setActiveTab] = useState<TabKey>("demo");
  const baseId = useId();

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = TAB_LIST[(index + 1) % TAB_LIST.length];
      setActiveTab(next.key);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = TAB_LIST[(index - 1 + TAB_LIST.length) % TAB_LIST.length];
      setActiveTab(prev.key);
    }
  };

  const currentData = project.tabs[activeTab];

  return (
    <div className="editorial-card rounded-2xl p-6 sm:p-8">
      <div
        role="tablist"
        aria-label="Secciones técnicas del proyecto"
        className="flex flex-wrap gap-2 rounded-xl border border-line-subtle bg-elevated p-1.5 mb-6"
      >
        {TAB_LIST.map((tab, idx) => {
          const selected = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              id={`${baseId}-tab-${tab.key}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${tab.key}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveTab(tab.key)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`flex-1 min-w-[140px] rounded-lg px-4 py-2 text-xs sm:text-sm font-mono font-medium transition-colors ${
                selected
                  ? "bg-accent-button text-accent-foreground shadow-sm"
                  : "text-ink-secondary hover:text-ink-primary"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        id={`${baseId}-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activeTab}`}
        className="space-y-5"
      >
        <div>
          <h3 className="text-lg font-semibold text-ink-primary mb-2">
            {currentData.title}
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-ink-secondary">
            {currentData.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {currentData.highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-line-subtle bg-primary p-4"
            >
              <span className="block font-mono text-xs font-semibold uppercase tracking-wider text-accent mb-1">
                {item.title}
              </span>
              <p className="text-sm leading-relaxed text-ink-secondary">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {activeTab === "architecture" && project.tabs.architecture.diagramAscii && (
          <div>
            <span className="block font-mono text-xs text-ink-muted mb-2">
              Diagrama de flujo de datos y límites de seguridad
            </span>
            <pre
              className="overflow-x-auto rounded-xl border p-4 font-mono text-xs leading-relaxed"
              style={{
                backgroundColor: "var(--code-bg)",
                color: "var(--code-text)",
                borderColor: "var(--code-border)",
              }}
            >
              {project.tabs.architecture.diagramAscii}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
