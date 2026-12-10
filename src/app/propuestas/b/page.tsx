import { Plus_Jakarta_Sans } from "next/font/google";
import PropuestaB from "@/components/propuestas/B";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  title: "Propuesta B: Suave | Gestaly",
  robots: { index: false },
};

export default function Page() {
  return (
    <div className={jakarta.variable}>
      <PropuestaB />
    </div>
  );
}
