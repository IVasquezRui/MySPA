export type StackIconName = "layout" | "server" | "cpu" | "database" | "shield";

export interface StackSkill {
  name: string;
  projectSlug?: string;
}

export interface StackCategory {
  id: string;
  iconName: StackIconName;
  title: string;
  description: string;
  skills: StackSkill[];
}

export const stackCategories: StackCategory[] = [
  {
    id: "frontend",
    iconName: "layout",
    title: "Frontend & Web",
    description:
      "Interfaces accesibles, React Server Components, tipado estricto y diseño responsive.",
    skills: [
      { name: "Next.js (App Router)", projectSlug: "sd-uneti" },
      { name: "React", projectSlug: "sd-uneti" },
      { name: "TypeScript", projectSlug: "sd-uneti" },
      { name: "Tailwind CSS", projectSlug: "sd-uneti" },
      { name: "HTML5 & CSS3" },
      { name: "Server-Sent Events", projectSlug: "centinela" },
    ],
  },
  {
    id: "backend",
    iconName: "server",
    title: "Backend & APIs",
    description:
      "Servicios REST asíncronos, validación de contratos e integración de protocolos.",
    skills: [
      { name: "Python", projectSlug: "sisu" },
      { name: "FastAPI", projectSlug: "sisu" },
      { name: "Pydantic v2", projectSlug: "sisu" },
      { name: "Node.js" },
      { name: "WPGraphQL", projectSlug: "sd-uneti" },
      { name: "OAuth 2.1 / JWT", projectSlug: "sisu" },
    ],
  },
  {
    id: "ai-systems",
    iconName: "cpu",
    title: "IA Aplicada & Agentes",
    description:
      "Integración controlada de modelos, recuperación semántica (RAG) y clasificación ML.",
    skills: [
      { name: "Model Context Protocol (MCP)", projectSlug: "sisu" },
      { name: "RAG & Embeddings", projectSlug: "sisu" },
      { name: "ChromaDB", projectSlug: "sisu" },
      { name: "scikit-learn", projectSlug: "centinela" },
      { name: "Guardrails & PII Redaction", projectSlug: "sisu" },
    ],
  },
  {
    id: "data-cache",
    iconName: "database",
    title: "Bases de Datos & Caché",
    description:
      "Modelado relacional, integridad transaccional y almacenamiento en memoria.",
    skills: [
      { name: "PostgreSQL", projectSlug: "centinela" },
      { name: "MariaDB", projectSlug: "sd-uneti" },
      { name: "Redis", projectSlug: "sisu" },
      { name: "MongoDB" },
    ],
  },
  {
    id: "devops-security",
    iconName: "shield",
    title: "DevOps, Testing & Seguridad",
    description:
      "Contenedores reproducibles, integración continua, pruebas automatizadas y hardening.",
    skills: [
      { name: "Docker & Compose", projectSlug: "sisu" },
      { name: "Git & GitHub Actions", projectSlug: "sd-uneti" },
      { name: "Pytest", projectSlug: "sisu" },
      { name: "Linux (Debian/Ubuntu)" },
      { name: "OWASP Web Hardening", projectSlug: "centinela" },
    ],
  },
];
