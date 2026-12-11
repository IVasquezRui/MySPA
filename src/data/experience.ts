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
}

export const experiencesData: ExperienceItem[] = [
  {
    id: "uneti-dev",
    period: "2026 — Actualidad",
    role: "Jr. Software Developer (Desarrollador de Software Junior)",
    organization: "Universidad Nacional Experimental de las Telecomunicaciones e Informática (UNETI)",
    location: "Caracas, Venezuela",
    description:
      "Participación activa en el desarrollo de plataformas institucionales: frontend desacoplado de SD-UNETI (Next.js App Router y WPGraphQL), backend FastAPI e integración MCP/RAG para el asistente académico SISU, y prototipo defensivo CENTINELA (IDS/IPS con scikit-learn) presentado en el Hackathon UNETI IA 2026.",
    current: true,
    type: "job",
    skills: ["Next.js", "TypeScript", "Python", "FastAPI", "MCP", "PostgreSQL", "Docker"],
  },
  {
    id: "dyaca-it",
    period: "2024 — 2025",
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
    period: "2022 — 2024",
    role: "Analista Profesional I — Dirección de Informática",
    organization: "Tribunal Supremo de Justicia (DEM-TSJ) · Jurisdicción Disciplinaria Judicial",
    location: "Caracas, Venezuela",
    description:
      "Administración de servicios compartidos sobre servidores Linux (Samba), soporte a infraestructura de red y cableado estructurado, y atención de incidencias corporativas garantizando continuidad operativa.",
    type: "job",
    skills: ["Linux Server", "Samba", "Infraestructura de Red", "Soporte Corporativo"],
  },
  {
    id: "uneti-student",
    period: "En Curso",
    role: "Estudiante de Ingeniería Informática",
    organization: "Universidad Nacional Experimental de las Telecomunicaciones e Informática (UNETI)",
    location: "Caracas, Venezuela",
    description:
      "Formación académica en fundamentos de ciencias de la computación, estructuras de datos, algoritmos, bases de datos relacionales, redes y arquitectura de software aplicada a proyectos reales.",
    current: true,
    type: "education",
    skills: ["Ingeniería de Software", "Estructuras de Datos", "Bases de Datos", "Redes"],
  },
];

export const certificationsData: ExperienceItem[] = [
  {
    id: "forage-datacom",
    period: "Forage · Simulación Laboral",
    role: "Software Development Job Simulation",
    organization: "Datacom",
    location: "Remoto",
    description:
      "Revisión técnica de aplicaciones web, diagnóstico de fallos funcionales y análisis de causa raíz para corrección de errores en código existente.",
    type: "certification",
    skills: ["Code Review", "Debugging", "Root Cause Analysis"],
  },
  {
    id: "forage-ba",
    period: "Forage · Simulación Laboral",
    role: "Data Science Job Simulation",
    organization: "British Airways",
    location: "Remoto",
    description:
      "Análisis exploratorio de datos de comportamiento de clientes y entrenamiento de modelos predictivos de clasificación con Python y scikit-learn.",
    type: "certification",
    skills: ["Python", "scikit-learn", "Análisis de Datos"],
  },
  {
    id: "forage-cyber",
    period: "Forage · Simulación Laboral",
    role: "Cybersecurity Job Simulation",
    organization: "Programa de Ciberseguridad (Forage)",
    location: "Remoto",
    description:
      "Evaluación de vectores de ingeniería social, diseño de pruebas de concienciación contra phishing y documentación de medidas de mitigación.",
    type: "certification",
    skills: ["Seguridad Defensiva", "Análisis de Riesgos", "Mitigación"],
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
      "Validación estricta de entradas en backend, protección de datos personales (PII), cabeceras HTTP seguras y principio de mínimo privilegio en rutas y tokens.",
  },
  {
    title: "Rendimiento Medible",
    description:
      "Prioridad a Server Components (RSC), generación estática (SSG) para contenido sin estado por usuario, imágenes optimizadas y cero dependencias pesadas innecesarias.",
  },
];
