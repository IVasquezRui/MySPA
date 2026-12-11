"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

export function ThemeToggle() {
  const { resolvedTheme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line-subtle bg-surface text-ink-secondary transition-colors hover:border-line-strong hover:text-ink-primary"
      aria-label={
        resolvedTheme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
      }
      title={resolvedTheme === "dark" ? "Modo claro" : "Modo oscuro"}
    >
      <Sun className="hidden h-4 w-4 dark:block" aria-hidden="true" />
      <Moon className="block h-4 w-4 dark:hidden" aria-hidden="true" />
    </button>
  );
}
