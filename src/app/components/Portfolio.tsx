"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useEffect, useState, useTransition } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { PortfolioHeader } from "./PortfolioHeader";
import {
  ContactField,
  certifications,
  copy,
  DEFAULT_FORM_VALUES,
  experience,
  LOCALE_STORAGE_KEY,
  projects,
  validateForm,
} from "./portfolio-content";
import type { FieldErrors, Locale } from "./portfolio-content";
import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  Download,
  Github,
  Linkedin,
  MapPin,
  Mail,
  GraduationCap,
  BrainCircuit,
  BookOpen,
  Database,
  Workflow,
  Network,
  ChartColumn,
  Search,
  ClipboardCheck,
  Cloud,
  Layers,
  Server,
  MessageSquare,
} from "lucide-react";
import {
  FaAws,
  FaJava,
  FaPython,
  FaReact,
  FaGitAlt,
  FaLinux,
} from "react-icons/fa";
import {
  SiApachekafka,
  SiGooglecloud,
  SiCisco,
  SiOllama,
  SiScikitlearn,
  SiSpringboot,
  SiFastapi,
  SiTerraform,
  SiPandas,
  SiIonic,
  SiCapacitor,
  SiElectron,
  SiApachespark,
  SiPostgresql,
  SiDocker,
  SiGithubactions,
  SiNextdotjs,
  SiMysql,
  SiSqlite,
  SiNginx,
  SiApachemaven,
} from "react-icons/si";
export function Portfolio() {
  const [locale, setLocale] = useState<Locale>("es");
  const [formValues, setFormValues] = useState(DEFAULT_FORM_VALUES);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [submitMessage, setSubmitMessage] = useState("");
  const [, startLocaleTransition] = useTransition();
  const currentCopy = copy[locale];

  useEffect(() => {
    const storedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);

    if (storedLocale === "es" || storedLocale === "en") {
      setLocale(storedLocale);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "es" ? "es-CO" : "en-US";
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  }, [locale]);

  const es = locale === "es";
  const groups: [string, [string, React.ElementType][]][] = [
    [
      es ? "IA aplicada" : "Applied AI",
      [
        ["RAG", BookOpen],
        ["LLMs", BrainCircuit],
        ["Embeddings", Network],
        ["pgvector", Search],
        ["Ollama", SiOllama],
        ["RAG evals", ClipboardCheck],
        ["Prompt engineering", MessageSquare],
      ],
    ],
    [
      es ? "Modelos y datos" : "ML & data",
      [
        ["Random Forest", Workflow],
        ["scikit-learn", SiScikitlearn],
        ["PySpark", SiApachespark],
        ["Pandas", SiPandas],
        ["ETL", Layers],
        ["Power BI", ChartColumn],
      ],
    ],
    [
      "Backend",
      [
        ["Python", FaPython],
        ["FastAPI", SiFastapi],
        ["Java", FaJava],
        ["Spring Boot", SiSpringboot],
        ["REST APIs", Server],
        ["JPA/Hibernate", Database],
        ["Maven", SiApachemaven],
        ["Kafka", SiApachekafka],
        [es ? "Microservicios" : "Microservices", Network],
      ],
    ],
    [
      "Full stack",
      [
        ["React", FaReact],
        ["Next.js", SiNextdotjs],
        ["Ionic", SiIonic],
        ["Capacitor", SiCapacitor],
        ["Electron", SiElectron],
      ],
    ],
    [
      "Cloud & DevOps",
      [
        ["AWS", FaAws],
        ["Terraform", SiTerraform],
        ["Docker", SiDocker],
        ["GitHub Actions", SiGithubactions],
        ["CI/CD", Workflow],
        ["Git", FaGitAlt],
        ["Linux", FaLinux],
        ["Nginx", SiNginx],
        ["EC2", Server],
        ["Lambda", Cloud],
        ["VPC", Network],
        ["CloudWatch", ChartColumn],
      ],
    ],
    [
      es ? "Bases de datos" : "Databases",
      [
        ["PostgreSQL", SiPostgresql],
        ["SQLite", SiSqlite],
        ["MySQL", SiMysql],
        ["Amazon RDS", FaAws],
        ["SQL", Database],
      ],
    ],
  ];
  const handleLocaleToggle = () => {
    startLocaleTransition(() => {
      setLocale((currentLocale) => (currentLocale === "es" ? "en" : "es"));
    });
  };

  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name } = event.target;
    const rawValue = event.target.value;
    const value =
      name === "email"
        ? rawValue.replace(/\s+/g, "")
        : rawValue.replace(/^\s+/, "");

    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));

    if (name !== "honey") {
      setFieldErrors((currentErrors) => {
        if (!(name in currentErrors)) {
          return currentErrors;
        }

        const nextErrors = { ...currentErrors };
        delete nextErrors[name as ContactField];
        return nextErrors;
      });
    }

    if (submitState !== "idle") {
      setSubmitState("idle");
      setSubmitMessage("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateForm(formValues, locale);

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setSubmitState("error");
      setSubmitMessage(currentCopy.contact.feedbackInvalid);
      toast.error(currentCopy.contact.feedbackInvalid);
      return;
    }

    try {
      setSubmitState("submitting");
      setSubmitMessage("");

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formValues),
      });

      if (!response.ok) {
        throw new Error("Contact request failed.");
      }

      setFormValues(DEFAULT_FORM_VALUES);
      setFieldErrors({});
      setSubmitState("success");
      setSubmitMessage(currentCopy.contact.feedbackSuccess);
      toast.success(currentCopy.contact.feedbackSuccess);
    } catch {
      setSubmitState("error");
      setSubmitMessage(currentCopy.contact.feedbackError);
      toast.error(currentCopy.contact.feedbackError);
    }
  };

  return (
    <div className="portfolio-shell">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-white focus:px-4 focus:py-2 focus:text-slate-950"
      >
        {currentCopy.skipToContent}
      </a>

      <PortfolioHeader locale={locale} onToggleLocale={handleLocaleToggle} />
      <main id="main-content" className="wrap">
        <section id="home" className="cover">
          <div>
            <p className="eyebrow">Pasto, Colombia</p>
            <h1>Oskar Ortiz</h1>
            <h2>
              AI Engineer <span>|</span> Software Engineer
            </h2>
            <strong>LLMs, RAG &amp; AI Evaluation</strong>
            <p>
              {es
                ? "Desarrollo aplicaciones de IA que conectan modelos de lenguaje con datos y documentación técnica. Trabajo con Python, FastAPI, PostgreSQL y AWS, desde el diseño de la arquitectura hasta la evaluación de las respuestas."
                : "I build AI applications that connect language models to data and technical documents. I work with Python, FastAPI, PostgreSQL and AWS, from system design to evaluating answers."}
            </p>
            <div className="links">
              <a className="btn main" href="#projects">
                {currentCopy.hero.projectsAction}
                <ArrowDown />
              </a>
              <a className="btn" href="/cv">
                <FileText />
                {es ? "Ver CV" : "View CV"}
              </a>
            </div>
            <div className="links">
              <a href="https://github.com/oskar-ortiz">
                <Github />
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/oskar-ortiz-4862233b8/">
                <Linkedin />
                LinkedIn
              </a>
              <a href="#contact">
                <Mail />
                {currentCopy.hero.contactAction}
              </a>
            </div>
          </div>
          <div className="portrait">
            <Image
              src="/images/oskar-ortiz-profile.png"
              alt={es ? "Retrato de Oskar Ortiz" : "Oskar Ortiz portrait"}
              width={400}
              height={460}
              sizes="(max-width: 760px) 144px, 380px"
              priority
            />
          </div>
        </section>
        <section id="about">
          <h2>{es ? "Perfil" : "Profile"}</h2>
          <div className="profile">
            <p>
              {es
                ? "En CuyiElite trabajé con profesionales del Centro Agropecuario Lope del SENA. Diseñé la arquitectura y el backend para registrar datos sin conexión y consultar manuales técnicos con citas. También desarrollo APIs con Java y Spring Boot, interfaces con React e infraestructura en AWS."
                : "At CuyiElite I worked with professionals from SENA’s Centro Agropecuario Lope. I designed the architecture and backend for offline records and technical manual searches with citations. I also build Java and Spring Boot APIs, React interfaces and AWS infrastructure."}
            </p>
            <div>
              {["ES", "EN"].map((lang) => (
                <a
                  className="cv"
                  key={lang}
                  download
                  href={"/Oskar_Ortiz_CV_" + lang + ".pdf"}
                >
                  <FileText />
                  {lang === "ES"
                    ? currentCopy.hero.cvSpanish
                    : currentCopy.hero.cvEnglish}{" "}
                  · PDF
                  <Download />
                </a>
              ))}
            </div>
          </div>
        </section>
        <section id="projects">
          <h2>{es ? "Proyectos destacados" : "Featured projects"}</h2>
          <div className="work">
            {[
              projects[0],
              projects[3],
              projects[1],
              projects[2],
              ...projects.slice(4),
            ].map((p, i) => (
              <article key={p.image}>
                <div className="art">
                  <Image
                    src={p.image}
                    alt={p.title[locale]}
                    fill
                    sizes="(max-width: 760px) 100vw, 550px"
                  />
                  {(i === 0 || i === 2) && (
                    <small>{es ? "Diseño conceptual" : "Concept design"}</small>
                  )}
                </div>
                <div className="panel">
                  <h3>{p.title[locale]}</h3>
                  <p>{p.description[locale]}</p>
                  {!i && (
                    <p>
                      {es
                        ? "Por confidencialidad, el código y los datos operativos son privados."
                        : "The source code and operational data are confidential."}
                    </p>
                  )}
                  <ul>
                    {p.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <div className="links">
                    {p.demoUrl && (
                      <a className="btn main" href={p.demoUrl}>
                        {i === 0
                          ? es
                            ? "Explorar caso técnico"
                            : "Explore case study"
                          : i === 1
                            ? es
                              ? "Explorar red"
                              : "Explore network"
                            : es
                              ? "Probar demo"
                              : "Try demo"}
                        <ArrowUpRight />
                      </a>
                    )}
                    {p.githubUrl && (
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={"GitHub · " + p.title[locale]}
                      >
                        <Github />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="skills">
          <h2>{es ? "Tecnologías" : "Technologies"}</h2>
          {groups.map(([title, items]) => (
            <div className="stack" key={title}>
              <h3>{title}</h3>
              <ul>
                {items.map(([label, Icon]) => (
                  <li key={label}>
                    <Icon aria-hidden />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
        <section id="certifications">
          <h2>{es ? "Credenciales" : "Credentials"}</h2>
          <div className="creds">
            {certifications.map((c, i) => {
              const Icon = [
                FaAws,
                FaAws,
                FaAws,
                SiGooglecloud,
                SiGooglecloud,
                GraduationCap,
                BrainCircuit,
                SiCisco,
              ][i];
              return (
                <a
                  key={c.file}
                  href={c.file}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {"badge" in c ? (
                    <img
                      alt=""
                      width="64"
                      height="64"
                      className="badge"
                      loading="lazy"
                      src={c.badge}
                      onError={(e) => {
                        e.currentTarget.hidden = true;
                        e.currentTarget.nextElementSibling?.removeAttribute(
                          "hidden",
                        );
                      }}
                    />
                  ) : null}
                  <span hidden={"badge" in c}>
                    <Icon aria-hidden />
                  </span>
                  <div>
                    <small>{c.issuer[locale]}</small>
                    <h3>{c.title[locale]}</h3>
                    <p>{c.detail[locale]}</p>
                    <b>
                      {i < 5
                        ? es
                          ? "Verificar en Credly"
                          : "Verify on Credly"
                        : currentCopy.certifications.view}
                    </b>
                  </div>
                  <ArrowUpRight />
                </a>
              );
            })}
          </div>
        </section>
        <section id="experience">
          <h2>{currentCopy.sections.experience}</h2>
          {[experience[1], experience[0], experience[2]].map((item, i) => (
            <article className="history" key={item.year}>
              <small>
                {es
                  ? item.year
                  : [
                      "Feb 2026 to present",
                      "Jul 2025 to Jan 2026",
                      "Expected late 2027",
                    ][i]}
              </small>
              <div>
                <h3>{item.title[locale]}</h3>
                <p>{item.description[locale]}</p>
              </div>
            </article>
          ))}
        </section>
        <section
          id="contact"
          className="section-wrapper"
          aria-labelledby="contact-title"
        >
          <div className="section-container">
            <div className="section-header">
              <h2 id="contact-title" className="section-title">
                {currentCopy.sections.contact}
              </h2>
              <div className="section-divider"></div>
            </div>

            <div className="contact-grid">
              <div className="contact-panel">
                <form
                  className="contact-form"
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <input
                    type="text"
                    name="honey"
                    value={formValues.honey}
                    onChange={handleInputChange}
                    className="contact-hidden-field"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <div className="contact-field">
                    <label className="contact-label" htmlFor="name">
                      {currentCopy.contact.name}
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formValues.name}
                      onChange={handleInputChange}
                      className="contact-input"
                      placeholder={currentCopy.contact.namePlaceholder}
                      autoComplete="name"
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={
                        fieldErrors.name ? "name-error" : undefined
                      }
                    />
                    <p
                      id="name-error"
                      className="contact-field-status"
                      role={fieldErrors.name ? "alert" : undefined}
                    >
                      {fieldErrors.name ?? ""}
                    </p>
                  </div>

                  <div className="contact-field">
                    <label className="contact-label" htmlFor="email">
                      {currentCopy.contact.email}
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formValues.email}
                      onChange={handleInputChange}
                      className="contact-input"
                      placeholder={currentCopy.contact.emailPlaceholder}
                      autoComplete="email"
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={
                        fieldErrors.email ? "email-error" : undefined
                      }
                    />
                    <p
                      id="email-error"
                      className="contact-field-status"
                      role={fieldErrors.email ? "alert" : undefined}
                    >
                      {fieldErrors.email ?? ""}
                    </p>
                  </div>

                  <div className="contact-field contact-field-message">
                    <label className="contact-label" htmlFor="message">
                      {currentCopy.contact.message}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formValues.message}
                      onChange={handleInputChange}
                      className="contact-input contact-textarea"
                      placeholder={currentCopy.contact.messagePlaceholder}
                      rows={5}
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={
                        fieldErrors.message ? "message-error" : undefined
                      }
                    />
                    <p
                      id="message-error"
                      className="contact-field-status"
                      role={fieldErrors.message ? "alert" : undefined}
                    >
                      {fieldErrors.message ?? ""}
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="contact-submit"
                    disabled={submitState === "submitting"}
                  >
                    {submitState === "submitting"
                      ? currentCopy.contact.submitting
                      : currentCopy.contact.submit}
                  </button>

                  <p
                    className={`contact-feedback contact-feedback-${submitState}`}
                    aria-live="polite"
                  >
                    {submitMessage}
                  </p>
                </form>
              </div>

              <div className="contact-stack">
                <div className="contact-card">
                  <div className="contact-row">
                    <div className="contact-icon-box">
                      <Mail
                        className="contact-method-icon"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="contact-copy">
                      <h3 className="contact-title">
                        {currentCopy.contact.emailTitle}
                      </h3>
                      <a
                        href="mailto:oskarortiz124@gmail.com"
                        className="contact-link"
                      >
                        oskarortiz124@gmail.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="contact-card">
                  <div className="contact-row">
                    <div className="contact-icon-box">
                      <MapPin
                        className="contact-method-icon"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="contact-copy">
                      <h3 className="contact-title">
                        {currentCopy.contact.locationTitle}
                      </h3>
                      <p className="contact-text">
                        {currentCopy.hero.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap">
        © 2026 Oskar Ortiz{" "}
        <a href="#home">{es ? "Volver arriba" : "Back to top"} ↑</a>
      </footer>
    </div>
  );
}
