import {
  Big_Shoulders,
  IBM_Plex_Mono,
  Instrument_Sans,
} from "next/font/google";
import PropuestaH from "@/components/propuestas/H";
import "./espejo.css";

const display = Big_Shoulders({
  subsets: ["latin"],
  weight: ["600", "800"],
  variable: "--font-display",
});
const body = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-mono",
});

export default function Home() {
  return (
    <div className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <PropuestaH />
    </div>
  );
}
