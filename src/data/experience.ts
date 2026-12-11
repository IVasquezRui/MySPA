export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  description: string;
  current?: boolean;
  type: "job" | "education" | "certification";
  skills: string[];
  credentialId?: string;
  certificateUrl?: string;
}

export const experiencesData: ExperienceItem[] = [
  {
    id: "uneti-dev",
    period: "Feb 2026 — Actualidad",
    role: "Jr. Software Developer (Desarrollador de Software Junior)",
    organization: "Universidad Nacional Experimental de las Telecomunicaciones e Informática (UNETI)",
    location: "Caracas, Venezuela",
    description:
      "Desarrollo de plataformas web e infraestructura institucional: portal headless SD-UNETI (Next.js App Router, WPGraphQL, seed portable en Python y 10 workflows CI/CD) y participación en la Célula 04 del asistente virtual SISU (FastAPI, MCP, RAG). Participación destacada en el Hackathon UNETI IA 2026 (Centinela — Motor IDS/IPS) y el Hackathon Venezuela Innova 2026 del Mincyt (VeneClave — Motor Heurístico Zero-PII y RBAC).",
    current: true,
    type: "job",
    skills: ["Next.js", "TypeScript", "Python", "FastAPI", "Litestar", "PostgreSQL", "Docker"],
  },
  {
    id: "dyaca-it",
    period: "Nov 2024 — Abr 2025",
    role: "Soporte IT & Sistemas",
    organization: "Inversiones Dyaca 1812, C.A.",
    location: "Caracas, Venezuela",
    description:
      "Mantenimiento y verificación de consistencia en bases de datos administrativas, automatización de respaldos e incidencias de red local (LAN), y soporte técnico preventivo a estaciones de trabajo.",
    type: "job",
    skills: ["SQL & Respaldos", "Redes LAN", "Automatización", "Soporte Técnico"],
  },
  {
    id: "dem-tsj",
    period: "Abr 2022 — Feb 2024",
    role: "Analista de TI — Dirección de Informática",
    organization: "Jurisdicción Disciplinaria Judicial (DEM-TSJ)",
    location: "Caracas, Venezuela",
    description:
      "Administración de servicios compartidos sobre servidores Linux (Samba), soporte a infraestructura de red y cableado estructurado, y atención de incidencias corporativas garantizando continuidad operativa.",
    type: "job",
    skills: ["Linux Server", "Samba", "Infraestructura de Red", "Soporte Corporativo"],
  },
  {
    id: "uneti-student",
    period: "Sep 2025 — En Curso",
    role: "Estudiante de Ingeniería Informática",
    organization: "Universidad Nacional Experimental de las Telecomunicaciones e Informática (UNETI)",
    location: "Caracas, Venezuela",
    description:
      "Formación académica en ciencias de la computación, estructuras de datos, algoritmos, bases de datos relacionales, redes y arquitectura de software, complementada con proyectos institucionales y hackathons de ciberseguridad e IA.",
    current: true,
    type: "education",
    skills: ["Ingeniería de Software", "Estructuras de Datos", "Bases de Datos", "Ciberseguridad"],
  },
];

export const certificationsData: ExperienceItem[] = [
  {
    id: "hackathon-uneti-2026",
    period: "13–14 Nov 2026 · Hackathon Presencial",
    role: "Certificado de Participación — Hackathon UNETI IA 2026",
    organization: "Comité Organizador · UNETI (Parque Tecnológico + Más Ciencia)",
    location: "Caracas, Venezuela",
    description:
      "Edición dedicada a Inteligencia Artificial Ética y Ciberseguridad. Desarrollo del motor determinista IDS/IPS, normalizador anti-evasión y suite de 97 pruebas QA para el proyecto CENTINELA.",
    type: "certification",
    credentialId: "4D25D469",
    certificateUrl: "/certificates/hackathon-uneti-ia-2026.pdf",
    skills: ["IA Ética", "Ciberseguridad Defensiva", "FastAPI", "MITRE ATT&CK"],
  },
  {
    id: "forage-datacom",
    period: "21 Ago 2026 · Forage Job Simulation",
    role: "Software Development Job Simulation",
    organization: "Datacom (Forage)",
    location: "Remoto",
    description:
      "Tareas prácticas completadas en revisión de aplicaciones web (software review), identificación de causa raíz y corrección de defectos funcionales.",
    type: "certification",
    credentialId: "6a7bc7884632498c7fd217de",
    certificateUrl: "/certificates/forage-datacom-software-development.pdf",
    skills: ["Software Review", "Root Cause Analysis", "Bug Fixing"],
  },
  {
    id: "forage-ba",
    period: "12 Ago 2026 · Forage Job Simulation",
    role: "Data Science Job Simulation",
    organization: "British Airways (Forage)",
    location: "Remoto",
    description:
      "Modelado predictivo de elegibilidad de salas en Heathrow Terminal 3 y predicción de comportamiento de compra de clientes con Python.",
    type: "certification",
    credentialId: "6a7311ec860664465958e134",
    certificateUrl: "/certificates/forage-british-airways-data-science.pdf",
    skills: ["Python", "Data Science", "Predictive Modeling"],
  },
  {
    id: "forage-mastercard",
    period: "5 Ago 2026 · Forage Job Simulation",
    role: "Cybersecurity Job Simulation",
    organization: "Mastercard (Forage)",
    location: "Remoto",
    description:
      "Diseño de simulaciones de correos de phishing e interpretación de resultados para fortalecer la concienciación y defensa humana.",
    type: "certification",
    credentialId: "6a7204638497bd6cfc299857",
    certificateUrl: "/certificates/forage-mastercard-cybersecurity.pdf",
    skills: ["Phishing Simulation", "Risk Analysis", "Cybersecurity Awareness"],
  },
];

export const engineeringPrinciples = [
  {
    title: "Contratos y Arquitectura Clara",
    description:
      "Definición previa de esquemas de entrada/salida (TypeScript y Pydantic v2), separación de responsabilidades por capas y código legible fácil de mantener en equipo.",
  },
  {
    title: "Fundamentos Antes que Atajos",
    description:
      "Uso herramientas de asistencia con criterio técnico: toda línea integrada pasa por lectura crítica, validación de tipos, pruebas automatizadas y revisión de casos borde.",
  },
  {
    title: "Seguridad Defensiva desde el Inicio",
    description:
      "Validación estricta de entradas en backend, protección de datos personales (Zero-PII), cabeceras HTTP seguras y principio de mínimo privilegio en rutas y tokens.",
  },
  {
    title: "Rendimiento Medible",
    description:
      "Prioridad a Server Components (RSC), generación estática (SSG), motores deterministas de baja latencia e imágenes optimizadas sin dependencias innecesarias.",
  },
];
