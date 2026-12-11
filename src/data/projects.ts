export type ProjectCategory = "Backend & IA" | "Ciberseguridad" | "Full-Stack Web";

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
    slug: "sisu",
    name: "SISU — Agente Virtual Académico",
    tagline: "Célula 04 · Asistente Institucional SIS-UNETI",
    badge: "Fase 1 Operativa",
    category: "Backend & IA",
    role: "Jr. Software Developer — Backend FastAPI, MCP & RAG",
    featured: true,
    summary:
      "Asistente conversacional universitario con enrutamiento en 3 capas (FAQs deterministas, RAG autenticado y escalado a soporte humano) bajo contratos estrictos de Model Context Protocol (MCP).",
    problem:
      "El personal académico recibía cientos de consultas repetitivas sobre normativas y estatus de inscripción sin un canal automatizado que protegiera los datos personales del estudiante.",
    repoVisibility: "institutional",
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
        "Desarrollado dentro del equipo estudiantil/institucional de la UNETI para unificar la atención de consultas recurrentes sin comprometer la privacidad de los expedientes académicos.",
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
  {
    slug: "centinela",
    name: "CENTINELA — Motor IDS/IPS Defensivo",
    tagline: "Hackathon UNETI IA 2026 · Detección de Anomalías & Observatorio SOC",
    badge: "MVP en IDS/IPS",
    category: "Ciberseguridad",
    role: "Jr. Software Developer — Gateway FastAPI, Scoring ML & Panel React",
    featured: true,
    summary:
      "Gateway HTTP inline en FastAPI que inspecciona peticiones en <10 ms de CPU mediante reglas deterministas y un modelo Random Forest (NSL-KDD), con streaming de eventos en vivo vía SSE.",
    problem:
      "Los servicios web expuestos necesitan detectar y aislar patrones anómalos (SQLi, XSS, path traversal y escaneos automatizados) sin añadir latencia perceptible al tráfico legítimo.",
    repoVisibility: "institutional",
    technologies: [
      "Python",
      "FastAPI",
      "scikit-learn",
      "Random Forest",
      "React",
      "PostgreSQL",
      "Docker",
      "SSE",
    ],
    metrics: [
      {
        label: "Evaluación de Gateway",
        value: "< 10 ms",
        desc: "Tiempo de inspección por petición HTTP en CPU",
      },
      {
        label: "Clasificador NSL-KDD",
        value: "97.4%",
        desc: "Precisión experimental sobre conjunto de prueba validado",
      },
      {
        label: "Registro Forense",
        value: "SHA-256",
        desc: "Eventos sellados con hash en PostgreSQL",
      },
    ],
    learnings: [
      "Combinar reglas deterministas rápidas en primera línea antes de invocar inferencia ML mantiene la latencia acotada.",
      "Separar la decisión de bloqueo (determinista/ML) de la síntesis narrativa del copiloto evita errores operativos por alucinaciones.",
      "Uso de Server-Sent Events (SSE) como alternativa ligera a WebSockets para telemetría unidireccional hacia el panel SOC.",
    ],
    tabs: {
      demo: {
        title: "Resumen Funcional",
        description:
          "Puerta de enlace inline que evalúa cada solicitud HTTP entrante. Opera en modo pasivo de alerta (IDS) o de aislamiento automático de IPs maliciosas (IPS), transmitiendo eventos al panel SOC.",
        highlights: [
          {
            title: "Modo Dual IDS / IPS",
            text: "Permite auditar anomalías en observación o ejecutar cuarentena automática según el nivel de riesgo.",
          },
          {
            title: "Observatorio en Tiempo Real",
            text: "Interfaz React conectada vía SSE para visualizar eventos, firmas detectadas y métricas de tráfico.",
          },
        ],
      },
      architecture: {
        title: "Pipeline de Detección",
        description:
          "Middleware asíncrono en FastAPI que extrae características del request, evalúa firmas OWASP y calcula score probabilístico con scikit-learn antes de reenviar al servicio destino.",
        highlights: [
          {
            title: "Inferencia Vectorizada",
            text: "Modelo serializado cargado una sola vez al arranque del contenedor para evitar overhead por solicitud.",
          },
          {
            title: "Persistencia Auditada",
            text: "Almacenamiento en PostgreSQL con hashes SHA-256 para preservar la integridad de cada incidente.",
          },
        ],
        diagramAscii: `[ Tráfico HTTP ] ---> [ Inline Gateway :8080 ]
                              |
          +-------------------+-------------------+
          |                                       |
 [ Reglas Deterministas ]              [ Random Forest ML ]
 (SQLi, XSS, Traversal)                (Scoring NSL-KDD)
          |                                       |
          +-------------------+-------------------+
                              |
              [ Motor de Decisión IDS / IPS ]
                              |
          +-------------------+-------------------+
          |                                       |
   [ DROP / Cuarentena ]                 [ ALLOW & Forward ]
   (Evento SSE al Panel)                 (Servicio Destino)`,
      },
      aiControl: {
        title: "Asistencia Forense Acotada",
        description:
          "Un módulo analítico resume incidentes para el operador; si el modelo externo no responde a tiempo, el sistema genera resúmenes estructurados mediante plantillas deterministas.",
        highlights: [
          {
            title: "Aislamiento de Decisión",
            text: "El modelo generativo nunca decide bloqueos ni modifica reglas de firewall.",
          },
          {
            title: "Trazabilidad",
            text: "Cada reporte queda vinculado al hash del payload inspeccionado en base de datos.",
          },
        ],
      },
    },
    deepDive: {
      context:
        "Prototipo desarrollado para el Hackathon UNETI IA 2026 (Parque Tecnológico + Más Ciencia · IVIC), enfocado en defensa activa de aplicaciones web.",
      challenge:
        "Ejecutar inspección de cabeceras y payloads sin convertirse en un cuello de botella para el servidor backend.",
      architectureDetails: [
        "Reverse proxy asíncrono sobre FastAPI con lectura controlada de cuerpo de petición.",
        "Clasificador Random Forest pre-cargado en memoria compartido en el ciclo lifespan de la aplicación.",
        "Canalización de alertas hacia clientes del dashboard mediante Server-Sent Events (SSE).",
        "Registro transaccional en PostgreSQL con sellado SHA-256.",
      ],
      securityHighlights: [
        "Detección temprana de firmas SQL Injection, XSS y traversal antes de tocar la lógica de negocio.",
        "Lista de cuarentena temporal con expiración controlada para mitigar bloqueos permanentes por falsos positivos.",
        "Validación estricta de esquemas en la API del observatorio SOC.",
      ],
      codeSnippet: {
        language: "python",
        filename: "gateway_interceptor.py",
        code: `import hashlib
from fastapi import Request


async def inspect_incoming_traffic(request: Request, classifier) -> dict:
    body = await request.body()
    payload_hash = hashlib.sha256(body).hexdigest()

    if has_deterministic_owasp_signature(request.url.path, body):
        return {"action": "DROP", "reason": "SIGNATURE_MATCH", "hash": payload_hash}

    features = extract_traffic_features(request, len(body))
    anomaly_score = float(classifier.predict_proba([features])[0][1])

    if anomaly_score >= 0.85:
        return {"action": "QUARANTINE", "score": anomaly_score, "hash": payload_hash}

    return {"action": "ALLOW", "score": anomaly_score, "hash": payload_hash}`,
      },
    },
  },
  {
    slug: "sd-uneti",
    name: "SD-UNETI — Portal Institucional Headless",
    tagline: "Secretaría Digital UNETI · Frontend Desacoplado & CI/CD",
    badge: "Producción / Headless",
    category: "Full-Stack Web",
    role: "Jr. Software Developer — Frontend Next.js, Tipado GraphQL & CI/CD",
    featured: true,
    summary:
      "Frontend desacoplado en Next.js (App Router), React y TypeScript conectado a WordPress Headless vía WPGraphQL y MariaDB, respaldado por 10 flujos de validación y seguridad en GitHub Actions.",
    problem:
      "Un portal institucional basado únicamente en WordPress tradicional sufría exposición directa del panel administrativo y caídas de rendimiento ante picos de consultas académicas.",
    repoVisibility: "public",
    githubUrl: "https://github.com/IVasquezRui/SD-UNETI",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "WPGraphQL",
      "MariaDB",
      "Docker",
      "GitHub Actions",
    ],
    metrics: [
      {
        label: "Rendimiento Web",
        value: "99 / 100",
        desc: "Páginas pre-renderizadas con ISR y activos optimizados",
      },
      {
        label: "Pipelines CI/CD",
        value: "10 Flujos",
        desc: "Linting, type-checking, build y escaneo automatizado",
      },
      {
        label: "Aislamiento CMS",
        value: "100%",
        desc: "Backend editorial separado de la capa pública de lectura",
      },
    ],
    learnings: [
      "Reducir la superficie de ataque aislando el CMS en red privada mientras los visitantes consumen vistas estáticas/ISR en Next.js.",
      "Integrar validación de tipos y escaneos automatizados (Nuclei / WPScan) en cada pull request previene regresiones.",
      "Mantener los Server Components libres de estado innecesario reduce el tamaño del bundle JavaScript enviado al navegador.",
    ],
    tabs: {
      demo: {
        title: "Resumen Funcional",
        description:
          "Portal informativo de la Secretaría Digital que separa la edición de contenidos (WordPress privado) de la entrega pública al estudiante (Next.js App Router con caché incremental).",
        highlights: [
          {
            title: "Entrega Estática con ISR",
            text: "Publicación instantánea de resoluciones y cronogramas sin consultar la base de datos en cada visita.",
          },
          {
            title: "Superficie de Ataque Reducida",
            text: "El tráfico público solo interactúa con el frontend Next.js; el CMS permanece aislado.",
          },
        ],
      },
      architecture: {
        title: "Arquitectura Headless & Pipelines",
        description:
          "Next.js App Router consume consultas WPGraphQL tipadas en TypeScript. Orquestación reproducible en Docker Compose con MariaDB y flujos automáticos en GitHub Actions.",
        highlights: [
          {
            title: "10 Workflows de CI/CD",
            text: "Automatización de pruebas, validación de tipos TypeScript, build y auditoría de dependencias.",
          },
          {
            title: "Escaneo Automatizado",
            text: "Ejecución periódica de Nuclei y WPScan antes de promover cambios.",
          },
        ],
        diagramAscii: `[ Estudiante / Visitante ] ---> [ Next.js Frontend (RSC / ISR) ]
                                            | (GraphQL + Cache)
                                            v
                              [ WordPress Headless Privado ]
                                            |
                                      [ MariaDB ]`,
      },
      aiControl: {
        title: "Calidad & Automatización",
        description:
          "Scripts idempotentes en Python para verificación de enlaces rotos, sincronización de activos y control estricto de calidad en cada entrega.",
        highlights: [
          {
            title: "Contratos GraphQL Tipados",
            text: "Interfaces TypeScript estrictas para prevenir errores en tiempo de ejecución ante cambios del CMS.",
          },
          {
            title: "Hardening Web",
            text: "Cabeceras CSP, sanitización de HTML proveniente del CMS y políticas de caché.",
          },
        ],
      },
    },
    deepDive: {
      context:
        "Modernización del canal informativo de la Secretaría Digital UNETI para garantizar disponibilidad durante procesos masivos de inscripción y publicación de actas.",
      challenge:
        "Conservar el flujo editorial familiar de WordPress para el equipo administrativo eliminando la exposición pública de sus endpoints clásicos.",
      architectureDetails: [
        "Uso de React Server Components para renderizar páginas de contenido sin enviar JavaScript innecesario al cliente.",
        "Consultas WPGraphQL acotadas únicamente a los campos visibles por cada plantilla.",
        "Revalidación incremental (ISR) con etiquetas de caché para actualizar contenido tras publicación.",
        "Entorno contenerizado en Docker Compose para paridad entre desarrollo y despliegue.",
      ],
      securityHighlights: [
        "Acceso al panel de administración restringido en red privada.",
        "Pipelines de verificación de seguridad continua en GitHub Actions.",
        "Sanitización del HTML renderizado y cabeceras HTTP defensivas.",
      ],
      codeSnippet: {
        language: "typescript",
        filename: "graphql_client.ts",
        code: `interface GraphQLResponse<T> {
  data?: T;
  errors?: Array<{ message: string }>;
}

export async function fetchFromHeadlessCMS<T>(
  query: string,
  variables: Record<string, unknown> = {},
  revalidateSeconds = 3600
): Promise<T> {
  const endpoint = process.env.WORDPRESS_API_URL;
  if (!endpoint) {
    throw new Error("WORDPRESS_API_URL no configurada.");
  }

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: revalidateSeconds, tags: ["cms-content"] },
  });

  if (!res.ok) {
    throw new Error(\`Error HTTP \${res.status} al consultar CMS.\`);
  }

  const json: GraphQLResponse<T> = await res.json();
  if (json.errors?.length || !json.data) {
    throw new Error(json.errors?.[0]?.message ?? "Respuesta GraphQL vacía.");
  }
  return json.data;
}`,
      },
    },
  },
];
