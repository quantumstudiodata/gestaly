import type { Metadata } from "next";
import { fuentes } from "@/lib/fuentes";
import { PropuestasPortada } from "@/components/landing/PropuestasPortada";
import "../../espejo.css";

export const metadata: Metadata = { title: "Propuestas de portada | Gestaly", robots: { index: false } };

export default function Page() {
  return (
    <div className={fuentes}>
      <PropuestasPortada />
    </div>
  );
}
