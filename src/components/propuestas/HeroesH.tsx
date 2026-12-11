// Inicio de la landing: el texto a la izquierda y dos pantallas reales de la app (celular) a la derecha.

import { site } from "@/lib/site";

export const Flecha = () => (
  <span className="fl" aria-hidden="true">
    <svg
      viewBox="0 0 16 16"
      width="15"
      height="15"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  </span>
);

function Celular({
  src,
  alt,
  className = "",
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`glass p-2 ${className}`}
      style={{
        borderRadius: 40,
        boxShadow: "var(--e-pop), var(--e-hi)",
        ...style,
      }}
    >
      <div className="pantalla overflow-hidden" style={{ borderRadius: 32 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          width={390}
          height={844}
          className="block h-auto w-full"
        />
      </div>
    </div>
  );
}

export function HeroInicio() {
  return (
    <div className="e-wrap grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      <div>
        <span className="lab">Gestaly para barberías y salones</span>
        <h1 className="mt-4 text-[2.6rem] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-[3.6rem]">
          Agenda, cobra y cierra caja.{" "}
          <span style={{ color: "#6b7b8c" }}>Sin libreta.</span>
        </h1>
        <p className="muted mt-5 max-w-md text-[17px]">
          Mira abajo la app real, pantalla por pantalla.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={site.signupUrl} className="bt">
            Empezar {site.trialDays} días gratis <Flecha />
          </a>
          <a href="#precios" className="bt sec solo">
            Ver precios
          </a>
        </div>
      </div>

      <div className="relative mx-auto h-[560px] w-full max-w-[460px] sm:h-[610px]">
        <Celular
          src="/app/m-agenda.webp"
          alt="Agenda de la app en el celular"
          className="absolute left-0 top-10 hidden w-[240px] sm:block"
          style={{ transform: "rotate(-6deg)", opacity: 0.92 }}
        />
        <Celular
          src="/app/m-cobro.webp"
          alt="Cobro de la app en el celular"
          className="absolute left-1/2 top-0 w-[250px] -translate-x-1/2 sm:left-auto sm:right-0 sm:w-[270px] sm:translate-x-0"
        />
      </div>
    </div>
  );
}
