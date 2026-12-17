"use client";
import { useState, useEffect } from "react";
import { LOCALE_STORAGE_KEY, projects } from "../components/portfolio-content";
import { ArrowLeft } from "lucide-react";
export default function DemoLab() {
  const [es, set] = useState(true),
    [current, select] = useState("cuyielite"),
    [step, pick] = useState(0),
    [orders, update] = useState<number[]>([]),
    [offline, toggleModel] = useState(false),
    [paused, pause] = useState(false),
    [log, record] = useState<string[]>([]);
  useEffect(() => {
    set(localStorage.getItem(LOCALE_STORAGE_KEY) !== "en");
    function sync() {
      select(location.hash.slice(1) || "cuyielite");
      pick(0);
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    document.documentElement.lang = es ? "es-CO" : "en-US";
  }, [es]);
  const t = (a: string, b: string) => (es ? a : b);
  const network = current === "aws",
    events = current === "rappi-stream";
  const nodes = network
    ? [
        [
          "ALB",
          t(
            "La VPC separa las subredes públicas de las privadas. El balanceador recibe las solicitudes de matrícula.",
            "The VPC separates public and private subnets. The load balancer accepts enrollment requests.",
          ),
        ],
        [
          "EC2",
          t(
            "El balanceador reparte las solicitudes entre instancias de aplicación en subredes privadas. Auto Scaling ajusta la capacidad.",
            "The load balancer distributes requests to application instances in private subnets. Auto Scaling adjusts capacity.",
          ),
        ],
        [
          "RDS MySQL",
          t(
            "La aplicación escribe en la base principal. Multi-AZ aporta redundancia y una réplica separada atiende lecturas.",
            "The application writes to the primary database. Multi-AZ adds redundancy and a separate replica handles reads.",
          ),
        ],
        [
          "Lambda + SES",
          t(
            "En una rama asíncrona, Lambda solicita a SES el envío de correos. CloudWatch permite supervisar el flujo.",
            "On a separate asynchronous path, Lambda invokes SES for email delivery. CloudWatch monitors the workflow.",
          ),
        ],
      ]
    : [
        [
          "Android + Windows",
          t(
            "Ionic y React comparten la interfaz. Capacitor la lleva a Android y Electron a Windows. SQLite conserva los registros cuando no hay señal.",
            "Ionic and React share the interface across Android with Capacitor and Windows with Electron. SQLite keeps records offline.",
          ),
        ],
        [
          "FastAPI",
          t(
            "Al volver la conexión, la API sincroniza cambios en ambas direcciones. Pydantic valida los datos antes de procesarlos.",
            "Once connectivity returns, the API syncs changes both ways. Pydantic validates incoming records.",
          ),
        ],
        [
          "PostgreSQL + pgvector",
          t(
            "Guardar los vectores junto a los datos relacionales permite buscar fragmentos del manual sin mantener otro servicio de almacenamiento.",
            "Keeping embeddings alongside relational data enables manual searches without a separate vector store.",
          ),
        ],
        [
          "RAG + Ollama",
          t(
            "El asistente recupera fragmentos del manual y genera una respuesta con documento y página. Si Ollama no está disponible, usa una respuesta extractiva.",
            "The assistant retrieves manual excerpts and cites the document and page. If Ollama is unavailable, it returns an extractive answer.",
          ),
        ],
        [
          "Random Forest",
          t(
            "En un flujo independiente, el clasificador combina variables productivas y reproductivas para explorar candidatos a reproductores.",
            "A separate classifier combines production and reproductive records to help assess potential breeding animals.",
          ),
        ],
      ];
  const labels = es
    ? ["Creado", "Asignado", "En camino", "Entregado"]
    : ["Created", "Assigned", "In transit", "Delivered"];
  function advance(i: number) {
    const n = (orders[i] ?? -1) + 1;
    if (paused || n > 3) return;
    const next = orders.slice();
    next[i] = n;
    update(next);
    record(
      [
        "#" +
          (i + 1) +
          " · " +
          [
            "order.created",
            "courier.assigned",
            "delivery.started",
            "delivery.completed",
          ][n],
        ...log,
      ].slice(0, 8),
    );
  }
  return (
    <main className="wrap reader">
      <div className="row">
        <a href="/#projects">
          <ArrowLeft />
          {t("Proyectos", "Projects")}
        </a>
        <button className="btn" onClick={() => set(!es)}>
          {es ? "EN" : "ES"}
        </button>
      </div>
      <h1>
        {events
          ? "Rappi-Stream"
          : network
            ? t("Matrícula en AWS", "AWS enrollment")
            : "CuyiElite"}
      </h1>
      <div className="links">
        {[
          ["cuyielite", "CuyiElite"],
          ["aws", "AWS"],
          ["rappi-stream", "Rappi-Stream"],
        ].map(([id, title]) => (
          <a
            key={id}
            className="btn"
            aria-current={current === id ? "page" : undefined}
            href={"#" + id}
          >
            {title}
          </a>
        ))}
      </div>
      {events ? (
        <article>
          <h2>{t("Simulador de pedidos", "Order simulator")}</h2>
          <p>
            {t(
              "En desarrollo. Datos sintéticos en el navegador. Esta simulación reproduce el flujo de eventos sin conectarse a servicios reales.",
              "In development. Synthetic data in your browser. This simulation models the event flow without connecting to live services.",
            )}
          </p>
          <p className="eyebrow">
            Kafka → {t("Agregador en memoria", "In-memory aggregator")} →
            WebSocket
          </p>
          <div className="links">
            <button
              className="btn main"
              disabled={paused}
              onClick={() => advance(orders.length)}
            >
              {t("Crear pedido", "Create order")}
            </button>
            <button className="btn" onClick={() => pause(!paused)}>
              {paused ? t("Continuar", "Resume") : t("Pausar", "Pause")}
            </button>
            <button
              className="btn"
              onClick={() => {
                update([]);
                record([]);
                pause(false);
              }}
            >
              {t("Reiniciar", "Reset")}
            </button>
          </div>
          <p aria-live="polite">
            {t("Pedidos", "Orders")} {orders.length} ·{" "}
            {t("Entregados", "Delivered")}{" "}
            {orders.filter((n) => n === 3).length}
          </p>
          {orders.map((n, i) => (
            <div className="row ticket" key={i}>
              #{i + 1} · {labels[n]} {n > 0 && " · R" + (i + 1)}
              {n < 3 && (
                <button
                  className="btn"
                  disabled={paused}
                  onClick={() => advance(i)}
                >
                  {
                    [
                      t("Asignar repartidor", "Assign courier"),
                      t("Despachar", "Dispatch"),
                      t("Entregar", "Deliver"),
                    ][n]
                  }
                </button>
              )}
            </div>
          ))}
          <h3>{t("Últimos eventos", "Recent events")}</h3>
          <ol>
            {log.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ol>
        </article>
      ) : (
        <article>
          <h2>{t("Arquitectura interactiva", "Interactive architecture")}</h2>
          <p>
            {network
              ? t(
                  "Infraestructura modular con Terraform. Selecciona un componente para ver su función.",
                  "Modular infrastructure with Terraform. Select a component to inspect its role.",
                )
              : t(
                  "¿Cómo registrar pesajes en campo y consultar un manual cuando la conexión es intermitente? Exploramos este problema con profesionales del Centro Agropecuario Lope del SENA. El código y los datos son confidenciales.",
                  "How can producers log weights and consult a manual with intermittent connectivity? We explored this with professionals from SENA’s Centro Agropecuario Lope. Code and data are confidential.",
                )}
          </p>
          <div className="diagram">
            {nodes.map(([title], i) => (
              <button
                className="btn"
                key={title}
                aria-pressed={step === i}
                onClick={() => pick(i)}
              >
                {title}
              </button>
            ))}
          </div>
          <p className="result" aria-live="polite">
            {nodes[step]?.[1]}
          </p>
          {!network && (
            <>
              <h3>{t("Evaluación del RAG", "RAG evaluation")}</h3>
              <p>{projects[0].evidence[es ? "es" : "en"]}</p>
              <p>
                {t(
                  "Revisamos las citas y la abstención. En tres preguntas del tema sin respuesta en el manual, el sistema no se abstuvo en ningún caso. Es una limitación de esta evaluación.",
                  "We checked citations and abstention. The system failed to abstain on all three in-domain questions without an answer in the manual. This is a limitation of this evaluation.",
                )}
              </p>
              <details>
                <summary>
                  {t(
                    "Explorar un ejemplo sintético",
                    "Explore a synthetic example",
                  )}
                </summary>
                <p>
                  {t(
                    "Consulta de prueba sobre el pesaje. Cambia la disponibilidad del modelo para comparar las salidas simuladas.",
                    "Sample question about weighing. Toggle model availability to compare simulated outputs.",
                  )}
                </p>
                <button className="btn" onClick={() => toggleModel(!offline)}>
                  Ollama · {offline ? "OFF" : "ON"}
                </button>
                <p>
                  {offline
                    ? t(
                        "Extracto del manual ficticio, p. 2. «Registrar fecha y peso».",
                        "Fictional manual excerpt, p. 2. “Record date and weight.”",
                      )
                    : t(
                        "Respuesta simulada. El registro incluye la fecha y el peso del animal (manual ficticio, p. 2).",
                        "Simulated answer. The record includes the date and the animal’s weight (fictional manual, p. 2).",
                      )}
                </p>
              </details>
            </>
          )}
        </article>
      )}
    </main>
  );
}
