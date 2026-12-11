import type { Metadata } from "next";
import { PropuestasDistinto } from "@/components/landing/PropuestasDistinto";
import { fuentes } from "@/lib/fuentes";
import "../../espejo.css";

export const metadata: Metadata = { title: "Propuestas: lo que lo hace distinto | Gestaly", robots: { index: false } };

export default function Page() {
  return (
    <div className={fuentes}>
      <PropuestasDistinto />
    </div>
  );
}
