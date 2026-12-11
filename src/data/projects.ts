export type ProjectCategory = "Ciberseguridad" | "Backend & IA" | "Full-Stack Web";

export interface ProjectDetail {
  slug: string;
  name: string;
  tagline: string;
  badge: string;
  category: ProjectCategory;
  role: string;
  featured: boolean;
  summary: string;
  problem: string;
  repoVisibility: "public" | "institutional";
  repoLabel?: string;
  githubUrl?: string;
  demoUrl?: string;
  technologies: string[];
  metrics: { label: string; value: string; desc: string }[];
  learnings: string[];
  tabs: {
    demo: {
      title: string;
      description: string;
      highlights: { title: string; text: string }[];
    };
    architecture: {
      title: string;
      description: string;
      highlights: { title: string; text: string }[];
      diagramAscii: string;
    };
    aiControl: {
      title: string;
      description: string;
      highlights: { title: string; text: string }[];
    };
  };
  deepDive: {
    context: string;
    challenge: string;
    architectureDetails: string[];
    securityHighlights: string[];
    codeSnippet: {
      language: string;
      filename: string;
      code: string;
    };
  };
}

export const projectsData: ProjectDetail[] = [
  {
    slug: "centinela",
    name: "CENTINELA — Motor IDS/IPS Defensivo & Observatorio",
    tagline: "Hackathon UNETI IA 2026 (Nov 2026) · Seguridad Defensiva (Blue Team)",
    badge: "Hackathon UNETI 2026",
    category: "Ciberseguridad",
    role: "Backend Developer — Motor de Detección Determinista, Normalizador Anti-Evasión & QA (Rama motor)",
    featured: true,
    summary:
      "Plataforma Blue Team que combina un gateway HTTP inline IDS/IPS en FastAPI con un Observatorio de Ciberseguridad. Fui responsable del motor de reglas deterministas (20 reglas MITRE ATT&CK), el normalizador anti-evasión, los permisos WORM en PostgreSQL y la suite de 97 pruebas automatizadas (compuertas F1–F5).",
    problem:
      "Las aplicaciones web institucionales requieren detectar y bloquear ataques comunes (SQLi, XSS, path traversal, command injection, scanners y fuerza bruta) con latencia sub-milisegundo y sin falsos positivos, sin depender de modelos ML/LLM en el camino crítico.",
    repoVisibility: "public",
    githubUrl: "https://github.com/IVasquezRui/Centinela",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "MITRE ATT&CK",
      "React",
      "TypeScript",
      "SSE",
      "Pytest",
      "Docker",
    ],
    metrics: [
      {
        label: "Recall / Falsos Positivos",
        value: "100% / 0%",
        desc: "Compuerta F3 sobre corpus de 1.000 peticiones (30% ataque / 70% legítimo)",
      },
      {
        label: "Latencia p95",
        value: "0.42 ms",
        desc: "Evaluación determinista inline (1.8 ms end-to-end en Docker vs SLA <10 ms)",
      },
      {
        label: "Suite QA Automatizada",
        value: "97 / 97",
        desc: "Tests en verde en 6.47 s cubriendo F1–F5, ReDoS y doble corrida demo",
      },
    ],
    learnings: [
      "Mantener el veredicto BLOCK/ALLOW 100% determinista y mapeado a MITRE ATT&CK garantiza trazabilidad y latencia constante incluso si el clasificador ML o el LLM degradan.",
      "Cerrar evasiones reales de WAF (terminadores nulos %00, separadores invertidos, doble URL-encoding y ReDoS por padding) exige normalización iterativa acotada antes del matching.",
      "Integrar pruebas automatizadas de compuerta (F1–F5) y rotación de IPs en el simulador de ataques evitó regresiones en la demostración en vivo.",
    ],
    tabs: {
      demo: {
        title: "Mi Aporte Funcional (16 Commits · Rama motor)",
        description:
          "Expandí el catálogo de 14 a 20 reglas deterministas en 6 categorías mapeadas a MITRE ATT&CK, blindé el normalizador contra evasiones WAF, implementé rotación de IPs (--rotate-ips) en el simulador de ataques y añadí filas forenses desplegables en EventsTable.tsx para inspeccionar triage IA, score ML y payload.",
        highlights: [
          {
            title: "20 Reglas MITRE ATT&CK",
            text: "Cobertura completa en sqli, xss, traversal, cmdi, scanner y bruteforce sincronizada con PostgreSQL.",
          },
          {
            title: "Cuarentena IPS & UI Forense",
            text: "Bloqueo automático (3 detecciones en 60 s → 300 s de cuarentena) e inspección detallada en el panel SOC.",
          },
        ],
      },
      architecture: {
        title: "Gateway Inline, Cola Asíncrona & WORM",
        description:
          "Reverse proxy asíncrono en FastAPI (:8080) separado de la API SOC (:3000), cola con batching y contrapresión (MAX_REQUEUE = 10.000), y rol PostgreSQL centinela_app con permisos WORM (REVOKE UPDATE, DELETE, TRUNCATE) y cadena de hashes SHA-256.",
        highlights: [
          {
            title: "Normalizador Anti-Evasión",
            text: "Decodificación iterativa acotada (max_passes=3), limpieza de bytes nulos (%00) y estandarización de rutas.",
          },
          {
            title: "Inmutabilidad Forense",
            text: "Auditoría encadenada por SHA-256 verificada con detección automática de alteraciones (broken_at_id).",
          },
        ],
        diagramAscii: `[ Tráfico HTTP ] ---> [ Normalizador Anti-Evasión ]
                                |
                    [ Motor Determinista (20 Reglas) ]
                      (MITRE ATT&CK · 0.42 ms p95)
                                |
           +--------------------+--------------------+
           |                                         |
   [ BLOCK / IPS 403 ]                       [ ALLOW & Proxy ]
   (Cola Asíncrona + SSE)                    (Servicios Target)
           |
   [ PostgreSQL WORM (SHA-256) + Triage ML/IA fuera de ruta crítica ]`,
      },
      aiControl: {
        title: "Sanitización PII & Compuertas de Calidad",
        description:
          "El copiloto IA opera fuera del camino crítico tras redactar PII venezolano (cédulas V-/E-, teléfonos 0412/0414, correos y tarjetas) y cuenta con fallback determinista. Escribí 11 suites de prueba validando reglas, ReDoS, sanitización PII, contrapresión y auditoría.",
        highlights: [
          {
            title: "Blindaje ReDoS",
            text: "Priorización de retorno inmediato al detectar match antes de evaluar timeouts por padding adversarial.",
          },
          {
            title: "11 Suites de Prueba",
            text: "Desde test_rules.py (43 tests) hasta test_f5_demo_double_run.py certificando reset y doble ejecución.",
          },
        ],
      },
    },
    deepDive: {
      context:
        "Proyecto desarrollado en equipo de 5 personas durante el Hackathon UNETI IA 2026 (13 y 14 de noviembre de 2026, Parque Tecnológico + Más Ciencia, Caracas) bajo metodología Specification-Driven Development (SDD).",
      challenge:
        "Asegurar 100% de detección sobre payloads adversariales con evasiones combinadas y 0% de falsos positivos en tráfico legítimo, cumpliendo un SLA estricto menor a 10 ms por solicitud.",
      architectureDetails: [
        "Reordenamiento de reglas por especificidad (cmdi antes de traversal para clasificar '; cat /etc/passwd' como Command Injection y no LFI).",
        "Normalizador _decode_fully() en centinela-core/app/engine/normalizer.py neutralizando doble URL-encoding, secuencias Unicode, '\\x00' y barras invertidas.",
        "Script db/init/03_grants.sql con privilegios mínimos y UPDATE acotado únicamente a columnas (ai_summary, ai_status).",
        "Validación de cola asíncrona con savepoints anidados y pruebas de contrapresión ante fallos temporales de base de datos.",
      ],
      securityHighlights: [
        "Separación de 6 servicios Docker en red aislada dmz-net con Docker Secrets.",
        "Sanitización de PII venezolano y mitigación contra prompt injection validada en test_sanitizer.py.",
        "Cadena SHA-256 inmutable sobre audit_log para preservación de evidencia forense.",
      ],
      codeSnippet: {
        language: "python",
        filename: "centinela-core/app/engine/normalizer.py",
        code: `from urllib.parse import unquote


def _decode_fully(value: str, max_passes: int = 3) -> str:
    """Decodifica URL-encoding iterativamente sin caer en bucles infinitos.

    Neutraliza doble codificación (%2527 -> %27 -> '), bytes nulos (\\x00 / %00)
    y separadores invertidos (\\ -> /) usados para evadir WAFs.
    """
    decoded = value
    for _ in range(max_passes):
        next_decoded = unquote(decoded)
        if next_decoded == decoded:
            break
        decoded = next_decoded

    decoded = _decode_unicode_escapes(decoded)
    return decoded.replace("\\x00", "").replace("\\\\", "/")`,
      },
    },
  },
  {
    slug: "veneclave",
    name: "VeneClave — Autenticador TOTP Local-First & Bóveda Cifrada",
    tagline: "Hackathon Venezuela Innova · Mincyt (Dic 2026) · Air-Gapped Security",
    badge: "Hackathon Mincyt 2026",
    category: "Ciberseguridad",
    role: "Security & Local AI Developer — Motor Heurístico Zero-PII, RBAC Multi-Rol & Auditoría (Rama ia-motor)",
    featured: true,
    summary:
      "Servicio soberano y air-gapped de autenticación multifactor TOTP (RFC 6238) con bóveda cifrada AES-256-GCM y JWT Ed25519. Fui responsable del motor de IA heurística determinista local (Zero-PII), el benchmark CA-05, la separación RBAC de 3 roles en backend/frontend, el mailer SMTP y la auditoría integral v1 del sistema.",
    problem:
      "Entornos institucionales air-gapped requieren detección inteligente de anomalías de autenticación (fuerza bruta, stuffing, deriva temporal y patrones atípicos) sin enviar telemetría a la nube ni exponer datos personales en memoria o logs.",
    repoVisibility: "public",
    githubUrl: "https://github.com/ragnarsson03/veneclave",
    technologies: [
      "Python",
      "Litestar",
      "SQLite WAL",
      "AES-256-GCM",
      "Ed25519",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Pytest",
    ],
    metrics: [
      {
        label: "Benchmark CA-05",
        value: "100% TPR / 0% FPR",
        desc: "100 eventos etiquetados (50 BLOCK, 5 FLAG, 45 ALLOW) · Precision 1.00",
      },
      {
        label: "Latencia en RAM",
        value: "0.016 ms",
        desc: "1.000 evaluaciones en 16.36 ms (~900× más rápido que el SLA de 15 ms)",
      },
      {
        label: "Calidad & Auditoría",
        value: "204 tests",
        desc: "0 errores en ruff, 0 vulnerabilidades en pip-audit (17.2k LOC auditadas)",
      },
    ],
    learnings: [
      "Un motor heurístico puro de 4 vectores ponderados con sinergia multi-señal logra 100% de explicabilidad y latencia de microsegundos sin depender de GPUs ni APIs externas.",
      "Aplicar privacidad por diseño (blind_user_id + hash SHA-256 truncado de IP + historial volátil en RAM acotado con threading.Lock) cumple Zero-PII sin sacrificar detección.",
      "Ejecutar una auditoría técnica integral temprana permitió al equipo remediar hallazgos P0/P1 antes del cierre del hackathon.",
    ],
    tabs: {
      demo: {
        title: "Mi Aporte Funcional (15 Commits · Rama ia-motor)",
        description:
          "Construí security/anomaly_guard.py (+899 líneas) y su benchmark CA-05 (100 eventos), implementé RBAC de 3 roles (Usuario Regular / Auditor de solo lectura / Administrador) en Litestar y React 19, rediseñé la consola AdminAuditView y las plantillas SMTP (mailer.py), y redacté la auditoría integral v1 del sistema.",
        highlights: [
          {
            title: "Motor Heurístico Zero-PII",
            text: "Evalúa velocidad (0.28), fallos consecutivos (0.34), deriva temporal (0.22) y horario atípico (0.16) en microsegundos.",
          },
          {
            title: "RBAC de 3 Roles & Consola",
            text: "Separación estricta de privilegios entre usuario, auditor (solo lectura) y admin, aislando la bóveda de archivos.",
          },
        ],
      },
      architecture: {
        title: "Arquitectura Local-First & Detección en RAM",
        description:
          "Backend ASGI en Litestar + Granian con persistencia endurecida en SQLite3 (WAL, synchronous=FULL, secure_delete=ON y cadena hash SHA-256), más PWA instalable offline en React 19 + Vite sin dependencias de CDN.",
        highlights: [
          {
            title: "Historial Volátil Thread-Safe",
            text: "AnomalyGuard mantiene ventanas deslizantes de 10s, 60s, 15m y 1h en deque acotados con threading.Lock.",
          },
          {
            title: "Métricas en Vivo",
            text: "Exposición estructurada de evaluaciones y desempeño del motor en /api/v1/admin/ia-metrics.",
          },
        ],
        diagramAscii: `[ Intento TOTP / Login ] ---> [ Rate Limiter + AnomalyGuard (RAM) ]
                                       | (0.016 ms · Zero-PII)
                                       v
                     [ RiskAssessment: ALLOW | FLAG | BLOCK ]
                                       |
               +-----------------------+-----------------------+
               |                                               |
      [ RBAC Litestar API ]                           [ SQLite WAL Audit ]
   (Usuario / Auditor / Admin)                      (Triggers WORM + SHA-256)`,
      },
      aiControl: {
        title: "Explicabilidad, Benchmark & Auditoría",
        description:
          "Cada decisión devuelve factores activados y explicación legible en español sin usar random() ni red. Además lideré la auditoría v1 con 20 agentes especializados identificando 8 hallazgos críticos y 10 altos que guiaron el hardening final del equipo.",
        highlights: [
          {
            title: "Suite CA-05 Reproducible",
            text: "data/attack_benchmark.json + tests/test_ca05_heuristics.py verificando TPR ≥90%, FPR ≤5% y latencia <15 ms.",
          },
          {
            title: "Hardening de Regresión",
            text: "Pruebas específicas para aislamiento de archivos seguros, RBAC y correo SMTP en pytest.",
          },
        ],
      },
    },
    deepDive: {
      context:
        "Desarrollado por un equipo de 5 personas (Piso 22 · Grupo 11) en el Hackathon Venezuela Innova 2026 organizado por el Mincyt (Diciembre 2026) como solución soberana de autenticación multifactor offline.",
      challenge:
        "Diseñar un motor de detección de amenazas explicable y 100% offline que operara en tiempo real sin almacenar PII en disco y garantizando separación estricta de permisos multi-rol.",
      architectureDetails: [
        "Función pura evaluate_attempt() que combina suma ponderada, pico dominante y sinergia multi-vector para producir RiskAssessment inmutable.",
        "Integración RBAC en app/routes/admin.py, mfa.py, files.py y frontend (AdminAuditView.tsx, EnrollQRView.tsx, ConfirmDialog.tsx).",
        "Restricción del módulo de bóveda de archivos (/api/v1/files/*) exclusivamente a usuarios regulares con cobertura de pruebas.",
        "Refactorización de plantillas SMTP en app/services/mailer.py con soporte para redes Tailscale y pruebas en test_admin_smtp.py.",
      ],
      securityHighlights: [
        "Cero llamadas de red externas y cero exposición de PII en el motor heurístico (blind_user_id + IP hasheada).",
        "Auditoría integral v1 documentando 8 hallazgos críticos (C-01..C-08) y 10 altos (A-01..A-10) remediados antes de la entrega.",
        "Validación continua con pytest (204 tests), ruff (0 errores) y pip-audit (0 vulnerabilidades).",
      ],
      codeSnippet: {
        language: "python",
        filename: "security/anomaly_guard.py",
        code: `def evaluate_attempt(
    attempt_context: AuthAttemptContext | Mapping[str, Any],
) -> RiskAssessment:
    """Evalúa de forma pura y determinista el riesgo de autenticación."""
    ctx = _coerce_context(attempt_context)

    vel_score, vel_factors, vel_reasons = _score_velocity(ctx)
    fail_score, fail_factors, fail_reasons = _score_failures(ctx)
    drift_score, drift_factors, drift_reasons = _score_time_drift(ctx)
    freq_score, freq_factors, freq_reasons = _score_frequency_and_schedule(ctx)

    weighted_sum = (
        WEIGHT_VELOCITY * vel_score
        + WEIGHT_FAILURES * fail_score
        + WEIGHT_DRIFT * drift_score
        + WEIGHT_FREQUENCY * freq_score
    )
    signal_scores = (vel_score, fail_score, drift_score, freq_score)
    high_signals = sum(1 for s in signal_scores if s >= HIGH_SIGNAL_THRESHOLD)
    synergy = MULTI_SIGNAL_SYNERGY_STEP * (high_signals - 1) if high_signals >= 2 else 0.0

    raw_score = WEIGHTED_BLEND * weighted_sum + PEAK_BLEND * max(signal_scores) + synergy
    risk_score = round(_clamp01(raw_score), 4)`,
      },
    },
  },
  {
    slug: "sd-uneti",
    name: "SD-UNETI — Portal Institucional Headless",
    tagline: "Proyecto Personal / Institucional · Soberanía Digital UNETI (GPL v3)",
    badge: "Producción · Headless",
    category: "Full-Stack Web",
    role: "Creador & Full-Stack Developer — Arquitectura Headless Next.js, WPGraphQL, Seed Portable & CI/CD",
    featured: true,
    summary:
      "Portal institucional headless para la UNETI diseñado y construido end-to-end: 11 rutas públicas en Next.js (App Router) + React + TypeScript, WordPress Headless con WPGraphQL y MariaDB, script de seed idempotente en Python stdlib (sin dumps SQL) y 10 workflows de CI/CD con pentesting automatizado.",
    problem:
      "Un portal universitario basado en WordPress tradicional exponía el panel administrativo a Internet y perdía disponibilidad durante picos de consultas de admisión y publicación de noticias.",
    repoVisibility: "public",
    githubUrl: "https://github.com/IVasquezRui/SD-UNETI",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "WPGraphQL",
      "WordPress Headless",
      "MariaDB",
      "Python",
      "Docker Compose",
      "GitHub Actions",
    ],
    metrics: [
      {
        label: "Rutas & Endpoints",
        value: "11 rutas / 7 APIs",
        desc: "ISR (5 min), stream SSE en vivo y formularios con folio UNETI",
      },
      {
        label: "Pipelines CI/CD",
        value: "10 Workflows",
        desc: "Lint, build, QA funcional, Nuclei, WPScan y gitleaks en GitHub Actions",
      },
      {
        label: "Seed Portable",
        value: "0 Dumps SQL",
        desc: "Reconstrucción idempotente con fixtures JSON y verificación de checksums",
      },
    ],
    learnings: [
      "Desacoplar completamente el CMS en red privada reduce la superficie de ataque mientras Next.js entrega páginas estáticas/ISR de baja latencia.",
      "Reemplazar dumps SQL frágiles por un script seed.py idempotente en Python stdlib hace que cualquier clon limpio sea 100% reproducible sin exponer datos personales.",
      "Automatizar escaneos de seguridad (Nuclei, WPScan, gitleaks) dentro de los workflows de CI detecta malas configuraciones antes de desplegar.",
    ],
    tabs: {
      demo: {
        title: "Alcance Funcional Completo",
        description:
          "Incluye portada institucional, oferta académica (2 PNF, 7 PNFA de postgrado y cursos), admisiones con folio automático UNETI-AAAA-NNNNNN, noticias con ISR + SSE en tiempo real, comentarios moderados y aviso de privacidad.",
        highlights: [
          {
            title: "ISR + Actualización en Vivo (SSE)",
            text: "Noticias servidas con caché incremental de 5 minutos y canal SSE (/api/noticias/stream) para cambios en vivo.",
          },
          {
            title: "Formularios con Trazabilidad",
            text: "Admisiones, postgrados y contacto validados en Next.js y persistidos como CPT privado en WordPress.",
          },
        ],
      },
      architecture: {
        title: "Arquitectura Headless & Seed Portable",
        description:
          "Tres servicios orquestados en Docker Compose (Next.js :3000, WordPress :8080, MariaDB :3306) con endurecimiento en Apache, PHP y base de datos, más guía completa de salida a producción en Proxmox.",
        highlights: [
          {
            title: "Automatización en Python Stdlib",
            text: "scripts/seed/seed.py soporta validate, bootstrap, import, verify y export con marcas _uneti_seed_*.",
          },
          {
            title: "Licencia GPL v3",
            text: "Alineado a los principios de Soberanía Digital y la Ley de Infogobierno.",
          },
        ],
        diagramAscii: `[ Navegador ] ---> [ Next.js :3000 (11 Rutas · ISR + SSE) ]
                             |
            +----------------+----------------+
            |                                 |
     [ WPGraphQL ]                 [ REST /wp-json/uneti/v1 ]
            |                                 |
            +----------------+----------------+
                             v
                  [ WordPress :8080 (Privado) ]
                             |
                     [ MariaDB :3306 ]`,
      },
      aiControl: {
        title: "Hardening, QA & 10 Workflows de CI",
        description:
          "Cobertura automatizada en GitHub Actions: despliegue y seed (01), WordPress/PHP lint (02), TypeScript/ESLint (03), envío real de formularios (04), pentests a Next.js, WordPress y MariaDB (06–08) y auditoría gitleaks/npm audit (09).",
        highlights: [
          {
            title: "Controles OWASP Aplicados",
            text: "CSP, HSTS, COOP/CORP, límites de cuerpo por ruta, rate limiting, honeypot y comparación de tokens en tiempo constante.",
          },
          {
            title: "Retención de Datos",
            text: "Bloqueo de XML-RPC, anti-enumeración de usuarios y política de retención a 365 días.",
          },
        ],
      },
    },
    deepDive: {
      context:
        "Proyecto personal e institucional desarrollado íntegramente por Iván Vásquez para dotar a la UNETI de un portal web moderno, auditable y listo para producción bajo licencia libre GPL v3.",
      challenge:
        "Garantizar reproducibilidad total del contenido sin dumps SQL, mantener la facilidad editorial de WordPress y pasar auditorías automatizadas de seguridad sobre las 3 capas.",
      architectureDetails: [
        "11 rutas públicas en Next.js App Router y 7 endpoints internos (/api/admisiones, /api/posgrados, /api/contacto, /api/noticias, /api/noticias/stream, /api/noticias/[slug]/comentarios, /api/revalidar).",
        "Integración dual: WPGraphQL para lectura de contenido y mu-plugins REST propios de WordPress para solicitudes y comentarios.",
        "Sistema seed/ con fixtures JSON, imágenes y manifiesto de checksums verificado en CI.",
        "Documentación operativa de despliegue en Docker Compose y Proxmox con procedimiento de go-live y rollback.",
      ],
      securityHighlights: [
        "Cabeceras CSP, HSTS, COOP/CORP y límites estrictos de tamaño de body por endpoint.",
        "Bloqueo de XML-RPC, enumeración de usuarios y validación de acceso remoto/local_infile en MariaDB.",
        "10 workflows de CI incluyendo Nuclei, WPScan, npm audit y gitleaks.",
      ],
      codeSnippet: {
        language: "typescript",
        filename: "frontend/src/lib/graphql.ts",
        code: `interface GraphQLResponse<T> {
  data?: T;
  errors?: Array<{ message: string }>;
}

export async function fetchFromHeadlessCMS<T>(
  query: string,
  variables: Record<string, unknown> = {},
  revalidateSeconds = 300
): Promise<T> {
  const endpoint = process.env.WORDPRESS_API_URL;
  if (!endpoint) throw new Error("WORDPRESS_API_URL no configurada.");

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: revalidateSeconds, tags: ["cms-content"] },
  });

  if (!res.ok) throw new Error(\`Error HTTP \${res.status} al consultar CMS.\`);
  const json: GraphQLResponse<T> = await res.json();
  if (json.errors?.length || !json.data) {
    throw new Error(json.errors?.[0]?.message ?? "Respuesta GraphQL vacía.");
  }
  return json.data;
}`,
      },
    },
  },
  {
    slug: "komodo",
    name: "Komodo — Plataforma Resiliente de Boletos",
    tagline: "Proyecto Personal · Arquitectura Híbrida & App Móvil Offline-First",
    badge: "Proyecto Personal",
    category: "Full-Stack Web",
    role: "Creador & Full-Stack / Systems Developer — Gateway Go (Gin), Core FastAPI, PostGIS & App Expo",
    featured: true,
    summary:
      "Plataforma de reserva y emisión de boletos de transporte diseñada específicamente para redes 3G inestables, cortes eléctricos y dispositivos móviles modestos. Combina un Gateway en Go (Gin) con escudo Redis volátil, un Core transaccional ACID en FastAPI, PostgreSQL + PostGIS y una app móvil React Native (Expo) offline-first con SQLite.",
    problem:
      "En entornos con conectividad intermitente y fallos eléctricos, las plataformas convencionales sufren doble cobro por reintentos de red, pérdida de reservas temporales o imposibilidad de mostrar el boleto sin señal.",
    repoVisibility: "institutional",
    repoLabel: "Proyecto personal (repositorio privado)",
    technologies: [
      "Go",
      "Gin",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "PostGIS",
      "Redis",
      "React Native (Expo)",
      "SQLite",
      "Docker Compose",
    ],
    metrics: [
      {
        label: "Caché & Bloqueos",
        value: "< 5 ms",
        desc: "Redis 7 volátil con locks distribuidos de asientos (TTL 5 min) y bypass a PG",
      },
      {
        label: "Durabilidad ACID",
        value: "WAL fsync=on",
        desc: "PostgreSQL + PostGIS con synchronous_commit=on contra cortes eléctricos",
      },
      {
        label: "Resiliencia Móvil",
        value: "Offline-First",
        desc: "Pases QR criptográficos en SQLite local e idempotencia UUID v4",
      },
    ],
    learnings: [
      "Separar la alta concurrencia de lectura/bloqueos efímeros (Go + Redis) de la lógica transaccional ACID (FastAPI + PostgreSQL) simplifica escalar cada capa de forma independiente.",
      "Diseñar Redis como capa estrictamente volátil con failover silencioso a PostgreSQL elimina un punto único de fallo durante cortes de energía.",
      "Aplicar llaves de idempotencia UUID v4 end-to-end evita cobros duplicados cuando un cliente móvil reintenta peticiones sobre redes 3G inestables.",
    ],
    tabs: {
      demo: {
        title: "Garantías de Resiliencia",
        description:
          "Pensado desde el primer día para operar bajo condiciones adversas: compresión Gzip + claves JSON minificadas, llaves de idempotencia UUID v4, failover automático si Redis cae y boletos QR consultables sin conexión desde SQLite.",
        highlights: [
          {
            title: "Cero Doble Cobro",
            text: "Idempotency Keys (UUID v4) garantizan que reintentos de red nunca generen cargos duplicados ni asientos huérfanos.",
          },
          {
            title: "Boletos Offline con QR",
            text: "La app React Native (Expo) almacena pases de abordar firmados en SQLite local para abordaje sin señal.",
          },
        ],
      },
      architecture: {
        title: "Arquitectura Híbrida Multi-Servicio",
        description:
          "5 servicios coordinados con Docker Compose: Go Gateway (:8080, Gin + pgxpool), FastAPI Core (:8000, SQLAlchemy 2.0 + Pydantic v2), PostgreSQL + PostGIS (:5432), Redis 7 efímero (:6379) y cliente Expo (:8081).",
        highlights: [
          {
            title: "Redis Volátil por Diseño",
            text: "Configurado sin persistencia en disco (save \"\" / appendonly no); se reconstruye bajo demanda vía Cache-Aside.",
          },
          {
            title: "Failover Silencioso",
            text: "Si Redis queda fuera de línea, el Gateway delega los locks directamente a transacciones de PostgreSQL.",
          },
        ],
        diagramAscii: `[ App Móvil React Native / Expo (SQLite Offline-First) ]
                         | (Gzip + JSON minificado)
                         v
             [ Go Gateway :8080 (Gin + pgxpool) ]
              /                                \\
  [ Redis 7 Volátil :6379 ]          [ FastAPI Core :8000 ]
  (Cache <5ms · Locks 5m)            (ACID · Pydantic v2)
     (Failover silencioso)                      |
              \\                                /
               v                              v
      [ PostgreSQL 16 + PostGIS :5432 (WAL fsync=on) ]`,
      },
      aiControl: {
        title: "Integridad de Datos & Concurrencia",
        description:
          "El control de concurrencia de asientos combina mutex distribuidos de 5 minutos en Redis con transacciones ACID estrictas en PostgreSQL para impedir sobreventa en horas pico.",
        highlights: [
          {
            title: "Fuente Única de Verdad",
            text: "PostgreSQL con wal_level=replica y synchronous_commit=on asegura cero pérdida ante apagones.",
          },
          {
            title: "Documentación por Fases",
            text: "Planificado y documentado en 5 fases: Infraestructura, Core FastAPI, Gateway Go, Mobile Expo y UI Polish.",
          },
        ],
      },
    },
    deepDive: {
      context:
        "Proyecto personal ideado, arquitectado e implementado por Iván Vásquez para resolver reservas de transporte terrestre en regiones con redes móviles inestables y cortes eléctricos frecuentes.",
      challenge:
        "Garantizar consistencia transaccional de asientos bajo concurrencia alta sin sacrificar velocidad de consulta ni perder el boleto cuando el pasajero pierde señal móvil.",
      architectureDetails: [
        "Gateway en Go (Gin + pgxpool) encargado de alta concurrencia, búsqueda Cache-Aside y retención temporal de asientos.",
        "Core en Python (FastAPI + SQLAlchemy 2.0 + Pydantic v2) dedicado a lógica de negocio y compras ACID.",
        "PostgreSQL + PostGIS para geolocalización de rutas/paradas y durabilidad estricta con WAL.",
        "Cliente móvil React Native (Expo SDK) con persistencia SQLite offline-first para pases QR.",
      ],
      securityHighlights: [
        "Llaves de idempotencia UUID v4 para prevenir ataques de replay o duplicación por reintentos.",
        "Pases de abordar con códigos QR criptográficos verificables sin conexión.",
        "Credenciales aisladas por plantilla .env.example y red interna de contenedores.",
      ],
      codeSnippet: {
        language: "go",
        filename: "gateway/internal/cache/shield.go",
        code: `// Failover silencioso: si Redis falla, el Gateway continúa contra PostgreSQL
func (s *Shield) AcquireSeatHold(ctx context.Context, tripID, seatID, userID string) (bool, error) {
    key := fmt.Sprintf("hold:%s:%s", tripID, seatID)
    ok, err := s.redis.SetNX(ctx, key, userID, 5*time.Minute).Result()
    if err != nil {
        // Degradación controlada: delegar lock transaccional al Core ACID
        return s.fallbackPostgresHold(ctx, tripID, seatID, userID)
    }
    return ok, nil
}`,
      },
    },
  },
  {
    slug: "vaultmap",
    name: "VaultMap — Grafo Estructural para Agentes de Código",
    tagline: "Proyecto Personal · Developer Tooling en Python Stdlib (MIT)",
    badge: "Open Source · MIT",
    category: "Backend & IA",
    role: "Creador & Maintainer — CLI en Python Stdlib, Indexador de Símbolos & Protocolo Multi-Agente",
    featured: false,
    summary:
      "Herramienta CLI en un solo archivo Python (build_graph.py, cero dependencias externas) que escanea cualquier repositorio y construye una bóveda Markdown navegable por wikilinks (compatible con Obsidian Graph View) para que agentes de código y humanos naveguen en 4 niveles progresivos ahorrando contexto y tokens.",
    problem:
      "Los agentes de código suelen desperdiciar tokens haciendo búsquedas recursivas a ciegas (grep -r / cat masivo) y editan archivos sin conocer el grafo real de dependientes ni las rutas/tablas afectadas.",
    repoVisibility: "institutional",
    repoLabel: "Proyecto personal (Python CLI · MIT)",
    technologies: [
      "Python (Stdlib)",
      "CLI Tooling",
      "Obsidian Graph",
      "Markdown / Wikilinks",
      "Static Analysis",
      "Multi-Agent Protocol",
    ],
    metrics: [
      {
        label: "Dependencias Externas",
        value: "0 deps",
        desc: "Un solo script Python (>=3.9) portable y plug-and-play",
      },
      {
        label: "Niveles de Lectura",
        value: "L0 → L4",
        desc: "BOOT.md → INDEX.md → Módulo → Nodo → Rango puntual de código",
      },
      {
        label: "Compatibilidad Agentes",
        value: "6 entornos",
        desc: "Antigravity, Claude Code, Codex, Cursor, Cline y GitHub Copilot",
      },
    ],
    learnings: [
      "Diseñar una herramienta de cero dependencias con la biblioteca estándar de Python maximiza su portabilidad en cualquier workspace.",
      "El análisis de impacto estático (impact <ruta>) antes de refactorizar previene roturas silenciosas en módulos acoplados.",
      "Aplicar salvaguardas de seguridad desde el escáner (enmascarar valores .env, ignorar symlinks y omitir binarios) evita fugas accidentales de secretos al contexto del LLM.",
    ],
    tabs: {
      demo: {
        title: "Capacidades del CLI",
        description:
          "Incluye subcomandos build, check (--check para integridad de wikilinks), query (búsqueda de símbolos/rutas/SQL/env), impact (dependientes directos e indirectos), stats, install y watch para reindexado automático.",
        highlights: [
          {
            title: "Build Incremental",
            text: "Solo reescribe fichas modificadas, limpia nodos obsoletos y preserva notas humanas (NOTES.md).",
          },
          {
            title: "Índices Transversales",
            text: "Genera automáticamente MAP.md, ROUTES.md, DATABASE.md, ENV.md, DEPS.md, TESTS.md y SYMBOLS.md.",
          },
        ],
      },
      architecture: {
        title: "Protocolo de Lectura Progresiva (L0–L4)",
        description:
          "Reemplaza exploraciones masivas por un protocolo jerárquico gobernado por AGENTS.md y vaultmap/HARNESS.md, sincronizando adaptadores para múltiples asistentes de desarrollo.",
        highlights: [
          {
            title: "Instalación Asistida",
            text: "python3 build_graph.py install --root /ruta --agents all inicializa cualquier proyecto en segundos.",
          },
          {
            title: "Compatible con Obsidian",
            text: "Permite visualizar módulos, nodos y dependencias en Obsidian Graph View.",
          },
        ],
        diagramAscii: `[ Workspace ] ---> [ build_graph.py (Python Stdlib · 0 deps) ]
                               |
          +--------------------+--------------------+
          |                                         |
  [ vaultmap/ (L0..L3) ]                 [ Adaptadores Multi-Agente ]
  BOOT · INDEX · modules · nodes         AGENTS.md · CLAUDE · Cursor
  ROUTES · DATABASE · ENV · TESTS        Cline · Copilot`,
      },
      aiControl: {
        title: "Seguridad & Salvaguardas Integradas",
        description:
          "Solo lectura sobre el código fuente del proyecto: nunca edita lógica del usuario y aplica controles estrictos contra fuga de credenciales y archivos malformados.",
        highlights: [
          {
            title: "Enmascaramiento de Secretos",
            text: "mask_env_values=true indexa únicamente nombres de variables en .env y secrets.*, jamás sus valores.",
          },
          {
            title: "Protección Symlinks & Binarios",
            text: "Recorrido con followlinks=False, detección de bytes nulos y límite max_file_bytes (512 KB).",
          },
        ],
      },
    },
    deepDive: {
      context:
        "Herramienta creada por Iván Vásquez para mejorar la precisión y eficiencia de flujos de desarrollo asistidos por agentes de código sobre bases de código reales.",
      challenge:
        "Extraer símbolos, imports, endpoints, tablas SQL y pruebas de proyectos heterogéneos sin requerir compiladores externos ni paquetes pip.",
      architectureDetails: [
        "Escáner modular en un único archivo build_graph.py con configuración persistente en vaultmap/_graph/config.json.",
        "Generación determinista de manifiesto (vaultmap/_graph/manifest.json) y registro de cambios (CHANGELOG.md).",
        "Verificador de integridad (--check) que detecta wikilinks rotos, nodos huérfanos y duplicados.",
        "Flujos documentados para delegar resúmenes HTML portables offline y documentación técnica desde el grafo.",
      ],
      securityHighlights: [
        "Indexación exclusiva de nombres de variables de entorno (nunca valores de secretos).",
        "Protección contra ciclos de symlinks (os.walk(..., followlinks=False)).",
        "Omisión automática de archivos binarios y límite de tamaño de parseo (512 KB).",
      ],
      codeSnippet: {
        language: "bash",
        filename: "vaultmap_workflow.sh",
        code: `# 1. Construir o actualizar el grafo del workspace y sincronizar agentes
python3 build_graph.py --agents all

# 2. Analizar impacto directo e indirecto antes de refactorizar un archivo
python3 build_graph.py impact src/app/api/contact/route.ts --depth 2

# 3. Validar integridad: cero wikilinks rotos ni nodos huérfanos
python3 build_graph.py --check`,
      },
    },
  },
  {
    slug: "sisu",
    name: "SISU — Agente Virtual Académico",
    tagline: "Proyecto Institucional · Célula 04 · Asistente Oficial SIS-UNETI",
    badge: "Fase 1 Operativa",
    category: "Backend & IA",
    role: "Jr. Software Developer (Célula 04 UNETI) — Backend FastAPI, Servidor MCP & Enrutamiento RAG",
    featured: false,
    summary:
      "Asistente conversacional universitario desarrollado en la Célula 04 del SIS-UNETI con enrutamiento en 3 capas (FAQs deterministas, RAG autenticado y escalado a soporte humano) bajo contratos estrictos de Model Context Protocol (MCP).",
    problem:
      "El personal académico recibía cientos de consultas repetitivas sobre normativas y estatus de inscripción sin un canal automatizado que protegiera los datos personales del estudiante.",
    repoVisibility: "institutional",
    repoLabel: "Repositorio institucional (UNETI)",
    technologies: [
      "Python",
      "FastAPI",
      "Pydantic v2",
      "MCP",
      "ChromaDB",
      "RAG",
      "Redis",
      "PostgreSQL",
      "Docker",
    ],
    metrics: [
      {
        label: "Base de Conocimiento",
        value: "235 FAQs",
        desc: "Reglamentos y directrices académicas indexadas y validadas",
      },
      {
        label: "Latencia en Caché",
        value: "< 180 ms",
        desc: "Consultas deterministas resueltas con Redis sin invocar LLM",
      },
      {
        label: "Control de Privacidad",
        value: "100% PII",
        desc: "Redacción automática de cédulas y correos antes del prompt",
      },
    ],
    learnings: [
      "Diseño de límites claros entre reglas deterministas y generación con LLM para evitar alucinaciones en normativas académicas.",
      "Separación de scopes mediante tokens OAuth 2.1 RS256/JWKS para que cada herramienta MCP opere con privilegios mínimos.",
      "Implementación de respaldo determinista automático cuando la API del modelo externo supera el umbral de latencia.",
    ],
    tabs: {
      demo: {
        title: "Resumen Funcional",
        description:
          "Asistente institucional que separa estrictamente visitantes anónimos de estudiantes autenticados vía JWT, respondiendo consultas normativas y de expediente con trazabilidad.",
        highlights: [
          {
            title: "Enrutamiento en 3 Capas",
            text: "Capa 1 determinista (FAQs cacheadas), Capa 2 con RAG acotado en ChromaDB y Capa 3 para escalado a soporte humano.",
          },
          {
            title: "Cero Fuga de PII",
            text: "Sanitización automática de datos sensibles y bloqueo de acceso a expedientes sin sesión autenticada.",
          },
        ],
      },
      architecture: {
        title: "Arquitectura de Servicios",
        description:
          "Microservicios en FastAPI con servidor interno mcp-sisu bajo Model Context Protocol sobre red privada Docker Compose, caché de sesión en Redis y persistencia en PostgreSQL.",
        highlights: [
          {
            title: "Vector Search & Caché",
            text: "Indexación de reglamentos oficiales en ChromaDB y almacenamiento temporal en Redis.",
          },
          {
            title: "Contenerización & Tests",
            text: "Entorno reproducible con Docker Compose y suite de pruebas automatizadas con Pytest.",
          },
        ],
        diagramAscii: `[ Cliente Web ] ---> [ FastAPI Gateway :8000 ]
                           |
          +----------------+----------------+
          |                                 |
 [ Capa 1: Redis FAQ ]             [ Capa 2: MCP Server ]
   (Caché Determinista)              (Tools & Scopes)
                                            |
                           +----------------+----------------+
                           |                                 |
                  [ ChromaDB Vector ]              [ LLM / Fallback ]
                  (Normativas RAG)                 (Plantilla Segura)`,
      },
      aiControl: {
        title: "Control & Guardrails de IA",
        description:
          "Bucle estructurado Plan → Act → Observe → Verify → Respond. El modelo no ejecuta mutaciones directas ni accede a registros sin contratos validados por Pydantic v2.",
        highlights: [
          {
            title: "Fallback Determinista",
            text: "Ante fallos de red o latencia del proveedor LLM, responde con plantillas verificadas sin interrumpir el servicio.",
          },
          {
            title: "Integridad Criptográfica",
            text: "Verificación de documentos normativos ingesta a ingesta mediante hashes SHA-256.",
          },
        ],
      },
    },
    deepDive: {
      context:
        "Desarrollado dentro del equipo institucional de la UNETI (Célula 04) para unificar la atención de consultas recurrentes sin comprometer la privacidad de los expedientes académicos.",
      challenge:
        "Impedir que un modelo de lenguaje inventara artículos reglamentarios o filtrara información sensible mediante técnicas de prompt injection.",
      architectureDetails: [
        "Gateway en FastAPI desacoplado que aplica validación de esquema y control de sesión antes de cualquier inferencia.",
        "Servidor MCP interno ejecutado en Docker que expone herramientas tipadas de solo lectura.",
        "Almacenamiento vectorial en ChromaDB con umbral de similitud conservador y metadatos de acceso.",
        "Tokens OAuth 2.1 con scopes granulares por herramienta.",
      ],
      securityHighlights: [
        "Redacción previa de cédulas, correos electrónicos y tokens antes de construir el contexto del modelo.",
        "Defensas activas contra indirect prompt injection en fragmentos recuperados.",
        "Registro estructurado de auditoría sin exposición de PII en logs.",
      ],
      codeSnippet: {
        language: "python",
        filename: "mcp_tool_contract.py",
        code: `from typing import Literal
from pydantic import BaseModel, ConfigDict, Field


class StudentRecordQuery(BaseModel):
    """Contrato estricto de consulta de solo lectura para herramientas MCP."""

    model_config = ConfigDict(frozen=True, str_strip_whitespace=True)

    student_id: str = Field(..., pattern=r"^[VE]-[0-9]{7,9}$")
    query_scope: Literal["grades", "enrollment", "regulations"]
    auth_token_hash: str = Field(..., min_length=64, max_length=64)
    requester_role: Literal["student", "support"] = "student"`,
      },
    },
  },
];
