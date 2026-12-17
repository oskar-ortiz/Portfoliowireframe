import type { Metadata } from "next";
import DemoLab from "./demo-lab";

export const metadata: Metadata = {
  title: "Demos técnicas | Oskar Ortiz",
  description:
    "Demostraciones interactivas con datos sintéticos para explicar recuperación documental RAG y flujos de eventos.",
  alternates: { canonical: "/demo" },
  robots: { index: false, follow: true },
};

export default function DemoPage() {
  return <DemoLab />;
}
