"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { copyToClipboard } from "@/lib/utils";

interface CopyEmailButtonProps {
  email: string;
  className?: string;
}

export function CopyEmailButton({ email, className = "" }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  const handleCopy = async () => {
    const ok = await copyToClipboard(email);
    setStatus(ok ? "copied" : "error");
    setTimeout(() => setStatus("idle"), 2500);
  };

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex items-center gap-2 rounded-lg border border-line-subtle bg-surface px-4 py-2.5 font-mono text-xs font-medium text-ink-primary transition-colors hover:border-line-strong hover:bg-elevated ${className}`}
      >
        {status === "copied" ? (
          <>
            <Check className="h-4 w-4 text-status-success" aria-hidden="true" />
            <span>Copiado al portapapeles</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4 text-ink-muted" aria-hidden="true" />
            <span>Copiar: {email}</span>
          </>
        )}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {status === "copied"
          ? `Correo ${email} copiado al portapapeles.`
          : status === "error"
          ? `No se pudo copiar automáticamente; selecciona ${email}.`
          : ""}
      </span>
    </div>
  );
}
