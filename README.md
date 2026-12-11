# Portafolio Web — Iván Vásquez (`Jr. Software Developer`)

Portafolio profesional de **Iván Vásquez (@IVasquezRui)** construido como una aplicación multi-página en **Next.js (App Router)**, **React Server Components (RSC)**, **TypeScript estricto** y **Tailwind CSS**, optimizado para despliegue estático/serverless en **Netlify** y verificable localmente mediante **Docker & Docker Compose**.

---

## Arquitectura Multi-Página (4 Rutas Principales)

- **`/` (Inicio):** Propuesta de valor directa (`Jr. Software Developer / Desarrollador de Software Junior`), resumen de fundamentos técnicos, vista previa de proyectos destacados y acceso rápido a experiencia/CV y contacto.
- **`/proyectos` y `/proyectos/[slug]` (SSG con `generateStaticParams`):** Catálogo filtrable por área técnica (**SISU**, **CENTINELA**, **SD-UNETI**) con problema resuelto, rol, arquitectura, seguridad defensiva, métricas y aprendizajes técnicos. Incluye redirección permanente `308` desde `/projects/:slug`.
- **`/experiencia`:** Trayectoria cronológica profesional y académica (`UNETI`, `Dyaca`, `DEM-TSJ`), simulaciones laborales (`Forage`), stack tecnológico por categorías (sin barras de porcentaje), principios de ingeniería y exportación limpia a PDF (`window.print()`).
- **`/contacto` + `POST /api/contact`:** Indicador de disponibilidad laboral, canales directos y formulario accesible conectado a un Route Handler *stateless* con validación estricta, protección *honeypot*, límite de tamaño (`16 KB`), rate-limit por IP y logs sin PII.

---

## Sistema de Diseño

- **Modo Claro y Modo Oscuro:** Variables CSS semánticas (`--bg-primary`, `--bg-surface`, `--text-primary`, `--accent`) con detección de preferencia del sistema y script bloqueante anti-FOUC en `<head>` sin errores de hidratación.
- **Tipografía:** `Inter` y `JetBrains Mono` cargadas mediante `next/font/google`.
- **Accesibilidad & Rendimiento:** Enlace *skip-to-content*, soporte completo de `prefers-reduced-motion`, semántica WAI-ARIA en pestañas y navegación móvil, contraste WCAG AA/AAA y frontera estricta RSC vs. islas `"use client"`.

---

## Desarrollo Local

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Verificar tipos TypeScript y compilar producción (SSG)
npx tsc --noEmit
npm run build
```

---

## Entorno de Pruebas con Docker & Docker Compose

```bash
# Construir e iniciar el contenedor standalone en http://localhost:3000
docker compose up -d --build portfolio

# Ejecutar la suite automatizada de pruebas QA (rutas SSG, 308 redirect, /api/contact y rate-limit)
docker compose --profile test run --rm qa-runner

# Detener y limpiar los contenedores
docker compose down
```

---

## Despliegue en Netlify

El proyecto incluye `netlify.toml` configurado con `@netlify/plugin-nextjs`, cabeceras de seguridad (`HSTS`, `CSP`, `X-Frame-Options`, `Permissions-Policy`) y caché inmutable para activos estáticos.
