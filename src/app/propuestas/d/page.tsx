import { Space_Grotesk } from "next/font/google";
import PropuestaD from "@/components/propuestas/D";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

export const metadata = {
  title: "Propuesta D: Bloque | Gestaly",
  robots: { index: false },
};

export default function Page() {
  return (
    <div className={grotesk.variable}>
      <PropuestaD />
    </div>
  );
}
