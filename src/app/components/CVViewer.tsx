"use client";
import { useEffect, useState } from "react";
import { ArrowLeft, Download, FileText } from "lucide-react";
import { LOCALE_STORAGE_KEY } from "./portfolio-content";
export function CVViewer() {
  const [es, set] = useState(true);
  useEffect(() => set(localStorage.getItem(LOCALE_STORAGE_KEY) !== "en"), []);
  useEffect(() => {
    document.documentElement.lang = es ? "es-CO" : "en-US";
  }, [es]);
  const pdf = "/Oskar_Ortiz_CV_" + (es ? "ES" : "EN") + ".pdf";
  return (
    <main className="wrap reader">
      <a href="/#about">
        <ArrowLeft />
        {es ? "Portafolio" : "Portfolio"}
      </a>
      <h1>Oskar Ortiz · CV</h1>
      <div className="links">
        <button className="btn" onClick={() => set(!es)}>
          {es ? "English" : "Español"}
        </button>
        <a className="btn" href={pdf} target="_blank" rel="noopener">
          <FileText />
          {es ? "Abrir PDF" : "Open PDF"}
        </a>
        <a download className="btn main" href={pdf}>
          <Download />
          {es ? "Descargar CV" : "Download CV"} ({es ? "ES" : "EN"})
        </a>
      </div>
      <iframe
        key={pdf}
        src={pdf}
        title={es ? "Hoja de vida en español" : "English résumé"}
      />
    </main>
  );
}
