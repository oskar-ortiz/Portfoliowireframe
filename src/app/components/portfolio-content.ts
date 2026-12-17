export type Locale = "es" | "en";

export type ContactFormValues = {
  name: string;
  email: string;
  message: string;
  honey: string;
};

export type ContactField = keyof Omit<ContactFormValues, "honey">;
export type FieldErrors = Partial<Record<ContactField, string>>;

export const LOCALE_STORAGE_KEY = "portfolio-locale-v2";
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const DEFAULT_FORM_VALUES: ContactFormValues = {
  name: "",
  email: "",
  message: "",
  honey: "",
};

export const navigationIds = [
  "about",
  "skills",
  "projects",
  "certifications",
  "experience",
  "contact",
] as const;

export const certifications = [
  {
    title: { es: "AWS MLOps Demonstrated", en: "AWS MLOps Demonstrated" },
    issuer: {
      es: "AWS Microcredential · Amazon Web Services Training and Certification",
      en: "AWS Microcredential · Amazon Web Services Training and Certification",
    },
    detail: {
      es: "Emitida el 16 de diciembre de 2026 · Vence el 16 de diciembre de 2027",
      en: "Issued December 16, 2026 · Expires December 16, 2027",
    },
    badge:
      "https://images.credly.com/images/60d4b86c-cbec-4d31-aeb1-5e86864305a1/linkedin_thumb_blob",
    file: "https://www.credly.com/badges/9ba6def4-807b-474a-a4c0-8dd56b84eb30/public_url",
  },
  {
    title: {
      es: "AWS Databases for Agentic AI Demonstrated",
      en: "AWS Databases for Agentic AI Demonstrated",
    },
    issuer: {
      es: "AWS Microcredential · Amazon Web Services Training and Certification",
      en: "AWS Microcredential · Amazon Web Services Training and Certification",
    },
    detail: {
      es: "Emitida el 15 de diciembre de 2026 · Vence el 15 de diciembre de 2027",
      en: "Issued December 15, 2026 · Expires December 15, 2027",
    },
    badge:
      "https://images.credly.com/images/0376ad65-85fc-48a3-ac47-f4f74a19c929/linkedin_thumb_blob",
    file: "https://www.credly.com/badges/8d0389d9-3b58-40c6-92ef-7725bd8b8b97/public_url",
  },
  {
    title: {
      es: "AWS Securing Agent Identities Demonstrated",
      en: "AWS Securing Agent Identities Demonstrated",
    },
    issuer: {
      es: "AWS Microcredential · Amazon Web Services Training and Certification",
      en: "AWS Microcredential · Amazon Web Services Training and Certification",
    },
    detail: {
      es: "Emitida el 15 de diciembre de 2026 · Vence el 15 de diciembre de 2027",
      en: "Issued December 15, 2026 · Expires December 15, 2027",
    },
    badge:
      "https://images.credly.com/images/d5137ca1-d9a1-4afb-b0da-82711fcb16e9/linkedin_thumb_blob",
    file: "https://www.credly.com/badges/4545b819-0d49-4034-94c7-256e66adff31/public_url",
  },
  {
    title: {
      es: "Develop GenAI Apps with Gemini and Streamlit Skill Badge",
      en: "Develop GenAI Apps with Gemini and Streamlit Skill Badge",
    },
    issuer: { es: "Google Cloud", en: "Google Cloud" },
    detail: {
      es: "Emitida el 15 de diciembre de 2026",
      en: "Issued December 15, 2026",
    },
    badge:
      "https://images.credly.com/images/1dbef1bd-cdb0-40e1-bff4-8200448c3161/linkedin_thumb_blob",
    file: "https://www.credly.com/badges/31e2f8c2-d746-4902-a9cd-d8e1d2b382d4/public_url",
  },
  {
    title: {
      es: "Build a Smart Cloud Application with Vibe Coding and MCP",
      en: "Build a Smart Cloud Application with Vibe Coding and MCP",
    },
    issuer: { es: "Google Cloud", en: "Google Cloud" },
    detail: {
      es: "Emitida el 15 de diciembre de 2026",
      en: "Issued December 15, 2026",
    },
    badge:
      "https://images.credly.com/images/86b07cc4-b6cc-43d8-855c-a945d2642111/linkedin_thumb_blob",
    file: "https://www.credly.com/badges/74fd4621-0e87-4a9a-b5bc-526a69506923/public_url",
  },
  {
    title: {
      es: "Bootcamp Análisis de Datos Nivel Avanzado",
      en: "Advanced Data Analysis Bootcamp",
    },
    issuer: { es: "UTP-AZ · Ministerio TIC", en: "UTP-AZ · Ministry of ICT" },
    detail: {
      es: "159 horas · 16 de agosto de 2024",
      en: "159 hours · August 16, 2024",
    },
    file: "/certificates/bootcamp-analisis-datos.pdf",
  },
  {
    title: {
      es: "Aprendizaje automático: ejemplos prácticos en sostenibilidad",
      en: "Machine Learning: Sustainability",
    },
    issuer: { es: "IBM SkillsBuild", en: "IBM SkillsBuild" },
    detail: {
      es: "9 h 30 min · 14 de julio de 2026",
      en: "9 h 30 min · July 14, 2026",
    },
    file: "/certificates/skillsbuild-machine-learning.pdf",
  },
  {
    title: {
      es: "Getting Started with Cisco Packet Tracer",
      en: "Getting Started with Cisco Packet Tracer",
    },
    issuer: {
      es: "Networking Academy · Cisco",
      en: "Networking Academy · Cisco",
    },
    detail: { es: "4 de agosto de 2026", en: "August 4, 2026" },
    file: "/certificates/cisco-packet-tracer.pdf",
  },
] as const;

export const projects = [
  {
    title: {
      es: "CuyiElite | IA aplicada a la producción de cuyes",
      en: "CuyiElite | Applied AI for Guinea Pig Production",
    },
    description: {
      es: "Aplicación de escritorio y móvil para productores de cuyes, con participación de profesionales del Centro Agropecuario Lope del SENA. Integra registro sin conexión, sincronización, clasificación con Random Forest y consultas RAG con citas.",
      en: "Desktop and mobile app for guinea pig producers, with input from SENA’s Centro Agropecuario Lope. It combines offline records, synchronization, Random Forest classification and RAG with citations.",
    },
    image: "/images/projects/cuyielite-system.svg",
    githubUrl: "",
    demoUrl: "/demo#cuyielite",
    demoLabel: { es: "Probar demo de muestra", en: "Try sample demo" },
    tech: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "SQLite",
      "RAG",
      "Ionic",
      "React",
    ],
    evidence: {
      es: "Evaluación de recuperación sobre 17 preguntas válidas: hit@1 82,35 %, hit@3 88,24 %, hit@5 94,12 % y MRR 0,8578. En sondas fuera del corpus el sistema se abstuvo en 7 de 10 casos. Los resultados describen recuperación documental sobre un manual y una muestra acotada.",
      en: "Retrieval evaluation on 17 valid questions: hit@1 82.35%, hit@3 88.24%, hit@5 94.12%, and MRR 0.8578. In out-of-corpus probes, the system abstained in 7 of 10 cases. These results describe document retrieval over one manual and a limited sample.",
    },
  },
  {
    title: {
      es: "Rappi-Stream | Plataforma logística basada en eventos",
      en: "Rappi-Stream | Event-Driven Logistics Platform",
    },
    description: {
      es: "Proyecto en desarrollo. Implementé la integración Kafka → agregador en memoria → dashboard WebSocket. Los demás servicios aún están en construcción.",
      en: "In development. Implemented the Kafka → in-memory aggregator → WebSocket dashboard integration. Other services are still under development.",
    },
    image: "/images/projects/rappi-stream.svg",
    githubUrl: "https://github.com/oskar-ortiz/Rappi-Stream",
    demoUrl: "/demo#rappi-stream",
    demoLabel: {
      es: "Explorar demo interactiva",
      en: "Explore interactive demo",
    },
    tech: [
      "Java 17",
      "Spring Boot",
      "Apache Kafka",
      "WebSockets",
      "Docker Compose",
    ],
  },
  {
    title: {
      es: "EcoAir Backend | Infraestructura Dockerizada y Microservicios",
      en: "EcoAir Backend | Dockerized Infrastructure & Microservices",
    },
    description: {
      es: "Backend en Spring Boot 3 con Java 17 y PostgreSQL empaquetado en Docker. Despliegue orquestado con Docker Compose detrás de un Nginx Reverse Proxy, aislamiento de redes internas y persistencia de datos.",
      en: "Spring Boot 3 backend with Java 17 and PostgreSQL packaged in Docker. Orchestrated with Docker Compose behind an Nginx Reverse Proxy, with internal network isolation and persistent data storage.",
    },
    image: "/images/projects/ecoair-backend.png",
    githubUrl: "https://github.com/oskar-ortiz/ecoair-docker-backend",
    demoUrl: "",
    tech: [
      "Java 17",
      "Spring Boot",
      "Docker",
      "Docker Compose",
      "Nginx",
      "PostgreSQL",
    ],
  },
  {
    title: {
      es: "Sistema de matrícula universitaria distribuido en AWS",
      en: "Distributed University Enrollment System on AWS",
    },
    description: {
      es: "Diseñé e implementé con Terraform una arquitectura de matrícula en AWS con VPC segmentada, EC2 detrás de un Application Load Balancer y Auto Scaling, RDS MySQL Multi-AZ, Lambda, SES y monitoreo CloudWatch.",
      en: "Designed and implemented a Terraform-based AWS enrollment architecture with segmented VPC, EC2 behind an Application Load Balancer and Auto Scaling, RDS MySQL Multi-AZ, Lambda, SES and CloudWatch monitoring.",
    },
    image: "/images/projects/aws-proyecto.jpg",
    githubUrl: "https://github.com/oskar-ortiz/aws_proyecto",
    demoUrl: "/demo#aws",
    tech: [
      "Terraform",
      "AWS",
      "VPC",
      "EC2",
      "ALB",
      "Auto Scaling",
      "RDS MySQL",
      "Lambda",
      "SES",
      "CloudWatch",
    ],
  },
  {
    title: { es: "Backend de reservas hoteleras", en: "Hotel booking backend" },
    description: {
      es: "Backend empresarial para gestión hotelera construido con Java y Spring Boot.",
      en: "Enterprise hotel management backend built with Java and Spring Boot.",
    },
    image: "/images/projects/hotel-springboot.jpg",
    githubUrl: "https://github.com/oskar-ortiz/HotelSpringBoot_V1",
    demoUrl: "",
    tech: ["Java", "Spring Boot", "REST API"],
  },
  {
    title: {
      es: "Pipeline ETL para Extracción de Datos",
      en: "Data Extraction ETL Pipeline",
    },
    description: {
      es: "Flujo de extracción, transformación y procesamiento de datos usando scraping con Python.",
      en: "Pipeline for data extraction, transformation, and processing using Python web scraping.",
    },
    image: "/images/projects/lab-etl-scrapy.jpg",
    githubUrl: "https://github.com/oskar-ortiz/Laboratorio_ETL_SCRAPY",
    demoUrl: "",
    tech: ["Python", "Scrapy", "ETL"],
  },
  {
    title: {
      es: "Procesamiento Distribuido con Apache Spark",
      en: "Distributed Processing with Apache Spark",
    },
    description: {
      es: "Exploración de procesamiento distribuido y análisis de datos con Apache Spark y Python.",
      en: "Exploration of distributed processing and data analysis with Apache Spark and Python.",
    },
    image: "/images/projects/lab-spark.jpg",
    githubUrl: "https://github.com/oskar-ortiz/Laboratorio_Spark",
    demoUrl: "",
    tech: ["Python", "Apache Spark", "Data"],
  },
  {
    title: {
      es: "Senda Café de Nariño | Plataforma Digital",
      en: "Senda Café de Nariño | Digital Platform",
    },
    description: {
      es: "Proyecto colaborativo de comercio y experiencia digital alrededor del café de Nariño.",
      en: "Collaborative commerce and digital experience project around coffee from Nariño.",
    },
    image: "/images/projects/senda-cafe.jpg",
    githubUrl: "https://github.com/DieryValencia/Senda-Caf--de-Nari-o.git",
    demoUrl: "",
    tech: ["TypeScript", "Web", "Team Project"],
  },
] as const;

export const experience = [
  {
    year: "jul. 2025 / ene. 2026",
    title: {
      es: "Backend Developer | Stealth Startup",
      en: "Backend Developer | Stealth Startup",
    },
    description: {
      es: "Remoto · Jornada completa · Confidencial. Desarrollé backend para un cliente bajo NDA, construí APIs REST con Java/Spring Boot y Python/FastAPI sobre PostgreSQL, contenericé servicios con Docker y desplegué cargas de trabajo en AWS. Referencia profesional disponible bajo solicitud.",
      en: "Remote · Full-time · Confidential. Built backend systems for an NDA-protected client, maintained REST APIs with Java/Spring Boot and Python/FastAPI on PostgreSQL, containerized services with Docker, and deployed workloads on AWS. Professional reference available upon request.",
    },
  },
  {
    year: "feb. 2026 / actualidad",
    title: {
      es: "Software Engineer | CuyiElite",
      en: "Software Engineer | CuyiElite",
    },
    description: {
      es: "Proyecto independiente · San Juan de Pasto, Colombia. Arquitectura y backend de una plataforma de apoyo a decisiones para productores de cuy, con sincronización offline-first, PostgreSQL con pgvector, clasificador Random Forest y motor RAG con LLM.",
      en: "Independent project · San Juan de Pasto, Colombia. Architecture and backend for a decision-support platform for guinea pig producers, combining offline-first synchronization, PostgreSQL with pgvector, a Random Forest classifier, and an LLM-powered RAG engine.",
    },
  },
  {
    year: "En curso · Graduación estimada: finales de 2027",
    title: {
      es: "Ingeniería de Software | Universidad Cooperativa de Colombia",
      en: "Software Engineering | Universidad Cooperativa de Colombia",
    },
    description: {
      es: "Pasto, Colombia.",
      en: "Pasto, Colombia.",
    },
  },
] as const;

export const copy = {
  es: {
    navigation: {
      about: "Acerca de mí",
      skills: "Habilidades",
      projects: "Proyectos",
      certifications: "Certificaciones",
      testimonials: "Testimonios",
      experience: "Experiencia",
      contact: "Contacto",
      localeToggle: "Cambiar a inglés",
      themeLight: "Cambiar a modo claro",
      themeDark: "Cambiar a modo oscuro",
      menuOpen: "Abrir menú de navegación",
      menuClose: "Cerrar menú de navegación",
    },
    skipToContent: "Saltar al contenido principal",
    hero: {
      status: "Disponible para trabajar",
      role: "AI Engineer · RAG · evaluación de IA · Python · FastAPI · AWS",
      location: "Pasto, Nariño, Colombia",
      intro:
        "Construyo aplicaciones de IA que conectan modelos de lenguaje con datos y documentación técnica. En CuyiElite trabajé en una plataforma para productores de cuy junto con profesionales del Centro Agropecuario Lope del SENA, combinando APIs FastAPI, sincronización sin conexión, clasificación Random Forest y consulta documental RAG con referencias.",
      primaryAction: "Descargar CV",
      primaryActionLabel: "Descargar hoja de vida de Oskar Ortiz",
      primaryActionPending: "CV disponible por solicitud al correo",
      cvEnglish: "CV en inglés",
      cvSpanish: "CV en español",
      projectsAction: "Ver proyectos",
      contactAction: "Contacto",
    },
    sections: {
      about: "Acerca de mí",
      skills: "Habilidades y tecnologías",
      projects: "Proyectos Destacados",
      certifications: "Certificaciones",
      testimonials: "Testimonios",
      experience: "Experiencia",
      contact: "Contacto",
    },
    about: {
      lead: "AI Engineer y Software Engineer. Construyo aplicaciones con modelos de lenguaje, recuperación RAG y evaluación de respuestas, usando Python, FastAPI, PostgreSQL con pgvector y AWS.",
      body: "En CuyiElite trabajé con profesionales del Centro Agropecuario Lope del SENA en una plataforma de apoyo a decisiones para productores de cuy. Implementé recuperación documental con citas sobre manuales técnicos, almacenamiento offline-first con sincronización y un clasificador Random Forest. La evaluación documentada de recuperación usó 17 preguntas válidas: hit@1 82,35 %, hit@3 88,24 %, hit@5 94,12 % y MRR 0,8578. También se probó la abstención ante preguntas fuera del corpus; la muestra fue acotada y no representa una evaluación de producción. Mi base de ingeniería incluye APIs con Java/Spring Boot y Python/FastAPI, sistemas de datos y arquitecturas en AWS.",
    },
    certifications: { view: "Ver certificado" },
    projectActions: {
      github: "GitHub",
      demo: "Demo",
      githubLabel: "Abrir repositorio de GitHub de",
      demoLabel: "Abrir demo interactiva de",
    },
    contact: {
      name: "Nombre",
      email: "Correo",
      message: "Mensaje",
      namePlaceholder: "Tu nombre",
      emailPlaceholder: "tu@correo.com",
      messagePlaceholder: "Tu mensaje",
      submit: "Enviar mensaje",
      submitting: "Enviando...",
      emailTitle: "Correo",
      locationTitle: "Ubicación",
      feedbackSuccess: "Mensaje enviado correctamente.",
      feedbackError: "No se pudo enviar el mensaje. Inténtalo de nuevo.",
      feedbackInvalid: "Revisa los campos del formulario antes de enviar.",
      validation: {
        name: "Ingresa tu nombre.",
        email: "Ingresa un correo válido.",
        message: "Escribe un mensaje de al menos 10 caracteres.",
      },
    },
    footer: {
      rights: "Todos los derechos reservados.",
      mailLabel: "Enviar correo a Oskar Ortiz",
      githubLabel: "Perfil de GitHub de Oskar Ortiz",
      linkedinLabel: "Perfil de LinkedIn de Oskar Ortiz",
    },
  },
  en: {
    navigation: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      certifications: "Certifications",
      testimonials: "Testimonials",
      experience: "Experience",
      contact: "Contact",
      localeToggle: "Switch to Spanish",
      themeLight: "Switch to light mode",
      themeDark: "Switch to dark mode",
      menuOpen: "Open navigation menu",
      menuClose: "Close navigation menu",
    },
    skipToContent: "Skip to main content",
    hero: {
      status: "Available for work",
      role: "AI Engineer · RAG · AI Evaluation · Python · FastAPI · AWS",
      location: "Pasto, Nariño, Colombia",
      intro:
        "I build AI applications that connect language models with data and technical documentation. For CuyiElite, I worked on a platform for guinea pig producers with professionals from SENA's Centro Agropecuario Lope, combining FastAPI services, offline synchronization, Random Forest classification and cited document retrieval.",
      primaryAction: "Download CV",
      primaryActionLabel: "Download Oskar Ortiz CV",
      primaryActionPending: "CV available by email request",
      cvEnglish: "English CV",
      cvSpanish: "Spanish CV",
      projectsAction: "View Projects",
      contactAction: "Contact",
    },
    sections: {
      about: "About Me",
      skills: "Skills & Technologies",
      projects: "Featured Projects",
      certifications: "Certifications",
      testimonials: "Testimonials",
      experience: "Experience",
      contact: "Get In Touch",
    },
    about: {
      lead: "AI Engineer and Software Engineer. I build applications with language models, RAG retrieval, and response evaluation using Python, FastAPI, PostgreSQL with pgvector, and AWS.",
      body: "For CuyiElite, I worked with professionals from SENA's Centro Agropecuario Lope on a decision-support platform for guinea pig producers. I implemented cited document retrieval over technical manuals, offline-first storage with synchronization, and a Random Forest classifier. The documented retrieval evaluation used 17 valid questions: hit@1 82.35%, hit@3 88.24%, hit@5 94.12%, and MRR 0.8578. Abstention was also probed with out-of-corpus questions; the sample was limited and is not a production evaluation. My software engineering foundation includes Java/Spring Boot and Python/FastAPI APIs, data systems, and AWS architectures.",
    },
    certifications: { view: "View certificate" },
    projectActions: {
      github: "GitHub",
      demo: "Demo",
      githubLabel: "Open GitHub repository for",
      demoLabel: "Open interactive demo for",
    },
    contact: {
      name: "Name",
      email: "Email",
      message: "Message",
      namePlaceholder: "Name",
      emailPlaceholder: "your@email.com",
      messagePlaceholder: "Your message",
      submit: "Send Message",
      submitting: "Sending...",
      emailTitle: "Email",
      locationTitle: "Location",
      feedbackSuccess: "Message sent successfully.",
      feedbackError: "The message could not be sent. Please try again.",
      feedbackInvalid: "Please review the form fields before submitting.",
      validation: {
        name: "Please enter your name.",
        email: "Please enter a valid email address.",
        message: "Please write a message with at least 10 characters.",
      },
    },
    footer: {
      rights: "All rights reserved.",
      mailLabel: "Send email to Oskar Ortiz",
      githubLabel: "GitHub profile of Oskar Ortiz",
      linkedinLabel: "LinkedIn profile of Oskar Ortiz",
    },
  },
} as const;

export function validateForm(
  values: ContactFormValues,
  locale: Locale,
): FieldErrors {
  const { validation } = copy[locale].contact;
  const nextErrors: FieldErrors = {};

  if (values.name.trim().length < 2) {
    nextErrors.name = validation.name;
  }

  if (!EMAIL_REGEX.test(values.email.trim())) {
    nextErrors.email = validation.email;
  }

  if (values.message.trim().length < 10) {
    nextErrors.message = validation.message;
  }

  return nextErrors;
}
