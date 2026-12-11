"use client";

import React from "react";
import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2 rounded-lg border border-line-subtle bg-surface px-4 py-2.5 text-sm font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-elevated"
    >
      <Printer className="h-4 w-4 text-accent" aria-hidden="true" />
      <span>Imprimir / Guardar CV (PDF)</span>
    </button>
  );
}
