"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github, Linkedin, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

const NAV_ITEMS = [
  { href: "/", label: "Inicio" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/experiencia", label: "Experiencia" },
  { href: "/contacto", label: "Contacto" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Close mobile drawer on Escape key
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-line-subtle bg-primary/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <Link
          href="/"
          className="flex items-center gap-3 rounded-md py-1 text-ink-primary transition-colors hover:text-accent"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-line-strong bg-elevated font-mono text-xs font-semibold text-accent">
            IV
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight text-ink-primary">
              Iván Vásquez
            </span>
            <span className="font-mono text-[11px] text-ink-muted">
              Jr. Software Developer
            </span>
          </span>
        </Link>

        {/* Desktop Navigation (Persistent across scroll) */}
        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-accent-soft text-accent"
                    : "text-ink-secondary hover:bg-elevated hover:text-ink-primary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: External Links + Theme Toggle + Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/IVasquezRui"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub de Iván Vásquez"
            className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line-subtle bg-surface text-ink-secondary transition-colors hover:border-line-strong hover:text-ink-primary"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="https://www.linkedin.com/in/ivan-manuel-vasquez-rui/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn de Iván Vásquez"
            className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line-subtle bg-surface text-ink-secondary transition-colors hover:border-line-strong hover:text-ink-primary"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-line-subtle bg-surface text-ink-primary transition-colors hover:border-line-strong"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Navigation Drawer (Mounted only when open to avoid phantom Tab focus) */}
      {mobileOpen && (
        <>
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 top-16 z-40 bg-black/50 backdrop-blur-xs md:hidden"
            aria-hidden="true"
          />
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            className="fixed right-0 top-16 bottom-0 z-50 w-[min(20rem,88vw)] border-l border-line-subtle bg-primary p-6 shadow-xl md:hidden flex flex-col justify-between"
          >
            <nav aria-label="Navegación móvil" className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                      active
                        ? "bg-accent-soft text-accent"
                        : "text-ink-secondary hover:bg-elevated hover:text-ink-primary"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-line-subtle pt-4 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/IVasquezRui"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-line-subtle bg-surface px-3 py-2.5 text-sm font-medium text-ink-primary hover:border-line-strong"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/ivan-manuel-vasquez-rui/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-line-subtle bg-surface px-3 py-2.5 text-sm font-medium text-ink-primary hover:border-line-strong"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
              <p className="font-mono text-xs text-ink-muted text-center">
                ivasquezrui@gmail.com
              </p>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
