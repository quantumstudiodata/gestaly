import type { Metadata } from "next";
import { PropuestasPrecios } from "@/components/landing/PropuestasPrecios";
import { fuentes } from "@/lib/fuentes";
import "../../espejo.css";

export const metadata: Metadata = { title: "Propuestas de precios | Gestaly", robots: { index: false } };

export default function Page() {
  return (
    <div className={fuentes}>
      <PropuestasPrecios />
    </div>
  );
}
