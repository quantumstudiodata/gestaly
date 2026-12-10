import Link from "next/link";
import { site } from "@/lib/site";
import { Logotipo } from "../brand";

export const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";

export function Cabecera({ links }: { links: [string, string][] }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur">
      <div className={`${wrap} flex h-14 items-center justify-between gap-6`}>
        <Link href="#" aria-label="Gestaly">
          <Logotipo className="h-[17px] w-auto" />
        </Link>
        <nav className="hidden gap-6 text-sm text-ink-soft md:flex">
          {links.map(([h, t]) => (
            <a key={h} href={h} className="hover:text-ink">
              {t}
            </a>
          ))}
        </nav>
        <a
          href={site.signupUrl}
          className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white"
        >
          Prueba gratis
        </a>
      </div>
    </header>
  );
}

export function Cierre() {
  return (
    <>
      <section className="py-28 text-center">
        <div className={wrap}>
          <h2 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Agenda, cobro, movimientos y analítica. En un solo lugar.
          </h2>
          <p className="mt-4 text-ink-soft">
            Prueba {site.trialDays} días sin tarjeta. Cancela cuando quieras.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={site.signupUrl}
              className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white"
            >
              Empezar gratis
            </a>
            <Link
              href="/#precios"
              className="rounded-full border border-line px-6 py-3 text-sm font-medium"
            >
              Ver precios
            </Link>
          </div>
        </div>
      </section>
      <footer className="border-t border-line py-8">
        <div
          className={`${wrap} flex items-center justify-between text-sm text-ink-faint`}
        >
          <Logotipo className="h-3.5 w-auto text-ink" />
          <span>Hecho en México</span>
        </div>
      </footer>
    </>
  );
}
