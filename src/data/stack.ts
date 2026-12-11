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
    title: "Frontend & Mobile",
    description:
      "Interfaces accesibles, React Server Components, PWA offline y desarrollo móvil multiplataforma.",
    skills: [
      { name: "Next.js (App Router)", projectSlug: "sd-uneti" },
      { name: "React", projectSlug: "veneclave" },
      { name: "TypeScript", projectSlug: "sd-uneti" },
      { name: "Tailwind CSS", projectSlug: "veneclave" },
      { name: "React Native (Expo)", projectSlug: "komodo" },
      { name: "Server-Sent Events", projectSlug: "centinela" },
    ],
  },
  {
    id: "backend",
    iconName: "server",
    title: "Backend & APIs",
    description:
      "Servicios REST/ASGI asíncronos, gateways de alta concurrencia y contratos estrictos.",
    skills: [
      { name: "Python", projectSlug: "centinela" },
      { name: "FastAPI", projectSlug: "komodo" },
      { name: "Litestar", projectSlug: "veneclave" },
      { name: "Go (Gin)", projectSlug: "komodo" },
      { name: "Pydantic v2", projectSlug: "sisu" },
      { name: "WPGraphQL", projectSlug: "sd-uneti" },
    ],
  },
  {
    id: "ai-systems",
    iconName: "cpu",
    title: "IA Aplicada & Tooling",
    description:
      "Motores heurísticos deterministas, recuperación semántica (RAG), MCP y herramientas CLI para agentes.",
    skills: [
      { name: "Heurística Determinista Local", projectSlug: "veneclave" },
      { name: "Model Context Protocol (MCP)", projectSlug: "sisu" },
      { name: "RAG & ChromaDB", projectSlug: "sisu" },
      { name: "CLI & Static Analysis", projectSlug: "vaultmap" },
      { name: "scikit-learn", projectSlug: "centinela" },
    ],
  },
  {
    id: "data-cache",
    iconName: "database",
    title: "Bases de Datos & Caché",
    description:
      "Modelado relacional ACID, geoespacial, SQLite endurecido y caché volátil en memoria.",
    skills: [
      { name: "PostgreSQL & PostGIS", projectSlug: "komodo" },
      { name: "SQLite WAL", projectSlug: "veneclave" },
      { name: "MariaDB", projectSlug: "sd-uneti" },
      { name: "Redis", projectSlug: "komodo" },
    ],
  },
  {
    id: "devops-security",
    iconName: "shield",
    title: "Seguridad, Testing & DevOps",
    description:
      "Seguridad defensiva, criptografía aplicada, suites automatizadas y contenedores reproducibles.",
    skills: [
      { name: "Docker & Compose", projectSlug: "centinela" },
      { name: "GitHub Actions CI/CD", projectSlug: "sd-uneti" },
      { name: "Pytest & QA Gates", projectSlug: "centinela" },
      { name: "MITRE ATT&CK / OWASP", projectSlug: "centinela" },
      { name: "RBAC & Zero-PII", projectSlug: "veneclave" },
      { name: "Linux (Debian/Ubuntu)" },
    ],
  },
];
