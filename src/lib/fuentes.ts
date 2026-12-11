import { Big_Shoulders, IBM_Plex_Mono, Instrument_Sans } from "next/font/google";

export const display = Big_Shoulders({ subsets: ["latin"], weight: ["600", "800"], variable: "--font-display" });
export const body = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body" });
export const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["500"], variable: "--font-mono" });
export const fuentes = `${display.variable} ${body.variable} ${mono.variable}`;
