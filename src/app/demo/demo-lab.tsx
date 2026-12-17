"use client";

import { useEffect, useState } from "react";

type Demo = "cuyielite" | "rappi-stream";

const sampleAnswers = [
  {
    keywords: ["aliment", "forraje", "dieta"],
    es: "Esta respuesta es de ejemplo: una recomendación sobre alimentación debería contrastarse con la guía técnica aplicable y con la etapa productiva del animal.",
    en: "Sample response: a feeding recommendation should be checked against the applicable technical guide and the animal's production stage.",
    source: "Documento de prueba · Alimentación · fragmento sintético",
  },
  {
    keywords: ["peso", "crecimiento", "pesaje"],
    es: "Esta respuesta es de ejemplo: registra pesajes comparables en el tiempo y revisa el contexto antes de interpretar cambios de crecimiento.",
    en: "Sample response: record comparable weights over time and review the context before interpreting growth changes.",
    source: "Documento de prueba · Registro productivo · fragmento sintético",
  },
  {
    keywords: ["reprodu", "macho", "selecci"],
    es: "Esta respuesta es de ejemplo: la selección de reproductores requiere revisar varias variables productivas y la calidad de los datos disponibles.",
    en: "Sample response: selecting breeding animals requires reviewing multiple production variables and the quality of available data.",
    source: "Documento de prueba · Reproducción · fragmento sintético",
  },
];

const eventNames = ["order.created", "courier.assigned", "delivery.status.updated"];

export default function DemoLab() {
  const [demo, setDemo] = useState<Demo>("cuyielite");
  const [english, setEnglish] = useState(false);
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [events, setEvents] = useState<string[]>([]);

  useEffect(() => {
    if (window.location.hash === "#rappi-stream") setDemo("rappi-stream");
  }, []);

  useEffect(() => {
    document.documentElement.lang = english ? "en-US" : "es-CO";
  }, [english]);

  const text = english
    ? {
        back: "Back to portfolio",
        eyebrow: "Interactive technical demos",
        title: "Portfolio demo lab",
        note: "These browser-only demos use synthetic sample data. They do not connect to the projects' services or represent production behavior.",
        cuyi: "CuyiElite · document retrieval",
        rappi: "Rappi-Stream · event flow",
        query: "Ask a sample question",
        placeholder: "For example: what should I review about feeding?",
        search: "Retrieve sample context",
        result: "Illustrative response",
        citation: "Sample source",
        noResult: "No matching sample fragment. The demonstration abstains instead of making up a citation.",
        event: "Publish a test event",
        flow: "Kafka topic → in-memory aggregator → WebSocket dashboard",
        dashboard: "Dashboard event log",
        empty: "No sample events yet.",
        clear: "Clear events",
      }
    : {
        back: "Volver al portafolio",
        eyebrow: "Demos técnicas interactivas",
        title: "Laboratorio de demos del portafolio",
        note: "Estas demos funcionan solo en el navegador y usan datos sintéticos de prueba. No se conectan a los servicios de los proyectos ni representan comportamiento de producción.",
        cuyi: "CuyiElite · recuperación documental",
        rappi: "Rappi-Stream · flujo de eventos",
        query: "Haz una pregunta de ejemplo",
        placeholder: "Por ejemplo: ¿qué revisar sobre alimentación?",
        search: "Recuperar contexto de prueba",
        result: "Respuesta ilustrativa",
        citation: "Fuente de ejemplo",
        noResult: "No hay un fragmento de prueba coincidente. La demo se abstiene en lugar de inventar una cita.",
        event: "Publicar evento de prueba",
        flow: "Tópico Kafka → agregador en memoria → dashboard WebSocket",
        dashboard: "Registro de eventos del dashboard",
        empty: "Todavía no hay eventos de prueba.",
        clear: "Vaciar eventos",
      };

  const answer = sampleAnswers.find((item) =>
    item.keywords.some((keyword) => submittedQuery.toLocaleLowerCase().includes(keyword)),
  );

  function publishEvent() {
    const eventName = eventNames[events.length % eventNames.length];
    const timestamp = new Date().toLocaleTimeString(english ? "en-US" : "es-CO");
    setEvents((current) => [`${timestamp} · ${eventName} · sample-${String(current.length + 1).padStart(3, "0")}`, ...current]);
  }

  return (
    <main className="demo-page">
      <header className="demo-topbar">
        <a href="/" className="demo-back">← {text.back}</a>
        <button className="demo-language" type="button" onClick={() => setEnglish((value) => !value)}>
          {english ? "ES" : "EN"}
        </button>
      </header>
      <section className="demo-shell" aria-labelledby="demo-title">
        <p className="demo-eyebrow">{text.eyebrow}</p>
        <h1 id="demo-title">{text.title}</h1>
        <p className="demo-disclaimer">{text.note}</p>
        <div className="demo-tabs" role="tablist" aria-label={text.eyebrow}>
          <button type="button" role="tab" aria-selected={demo === "cuyielite"} onClick={() => setDemo("cuyielite")}>
            {text.cuyi}
          </button>
          <button type="button" role="tab" aria-selected={demo === "rappi-stream"} onClick={() => setDemo("rappi-stream")}>
            {text.rappi}
          </button>
        </div>

        {demo === "cuyielite" ? (
          <section className="demo-panel" id="cuyielite" aria-labelledby="cuyielite-title">
            <div className="demo-panel-heading">
              <span className="demo-index">01 / RAG</span>
              <h2 id="cuyielite-title">{text.cuyi}</h2>
            </div>
            <p className="demo-flow">Question → sample retrieval → illustrative answer with source</p>
            <form className="demo-query" onSubmit={(event) => { event.preventDefault(); setSubmittedQuery(query); }}>
              <label htmlFor="demo-question">{text.query}</label>
              <input id="demo-question" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={text.placeholder} />
              <button type="submit">{text.search}</button>
            </form>
            {submittedQuery && (
              <div className="demo-answer" aria-live="polite">
                <h3>{text.result}</h3>
                {answer ? <p>{english ? answer.en : answer.es}</p> : <p>{text.noResult}</p>}
                {answer && <p className="demo-source"><strong>{text.citation}:</strong> {answer.source}</p>}
              </div>
            )}
            <p className="demo-footnote">{english ? "This is a deterministic UI simulation. It does not call an LLM or the CuyiElite backend." : "Es una simulación determinista de interfaz. No consulta un LLM ni el backend de CuyiElite."}</p>
          </section>
        ) : (
          <section className="demo-panel" id="rappi-stream" aria-labelledby="rappi-title">
            <div className="demo-panel-heading">
              <span className="demo-index">02 / EVENTS</span>
              <h2 id="rappi-title">{text.rappi}</h2>
            </div>
            <p className="demo-flow">{text.flow}</p>
            <div className="demo-event-control">
              <button type="button" onClick={publishEvent}>{text.event}</button>
              <span>{english ? "Synthetic events · local only" : "Eventos sintéticos · solo locales"}</span>
            </div>
            <div className="demo-event-log" aria-live="polite">
              <div className="demo-event-log-heading"><h3>{text.dashboard}</h3><button type="button" onClick={() => setEvents([])}>{text.clear}</button></div>
              {events.length ? <ol>{events.map((item, index) => <li key={`${item}-${index}`}><span className="demo-live-dot" />{item}</li>)}</ol> : <p>{text.empty}</p>}
            </div>
            <p className="demo-footnote">{english ? "The actual repository documents Kafka → aggregator → WebSocket integration; this page simulates the visual event flow without running those services." : "El repositorio documenta la integración Kafka → agregador → WebSocket; esta página simula el flujo visual sin ejecutar esos servicios."}</p>
          </section>
        )}
      </section>
    </main>
  );
}
