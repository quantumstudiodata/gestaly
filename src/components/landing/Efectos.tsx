"use client";

// Efectos de toda la página, en un solo lugar:
// [data-r]  aparece al entrar en pantalla (con --d como retraso)
// .luz      brillo que sigue al cursor o al dedo
// .tilt     se inclina hacia el cursor o el dedo
// .iman     el botón se acerca un poco al cursor
// .foco     en celular, se levanta cuando pasa por el centro de la pantalla
// .barra    se pone blanca al bajar

import { useEffect, useRef, useState } from "react";

export function Efectos() {
  useEffect(() => {
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    root.classList.add("js");

    // Entrada al hacer scroll
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    const observar = () =>
      document.querySelectorAll("[data-r]:not(.in)").forEach((el) => io.observe(el));
    observar();
    const mo = new MutationObserver(observar);
    mo.observe(document.body, { childList: true, subtree: true });

    // En celular: lo que pasa por el centro se resalta
    const centro = new IntersectionObserver(
      (es) => es.forEach((e) => e.target.classList.toggle("centro", e.isIntersecting)),
      { rootMargin: "-42% 0px -42% 0px" },
    );
    const tactil = window.matchMedia("(hover: none)").matches;
    if (tactil) document.querySelectorAll(".foco").forEach((el) => centro.observe(el));

    // Barra superior
    const barra = document.querySelector(".espejo .barra");
    const alBajar = () => barra?.classList.toggle("llena", window.scrollY > 12);
    alBajar();
    window.addEventListener("scroll", alBajar, { passive: true });

    // Cursor y dedo
    let tocados: Element[] = [];
    const mover = (x: number, y: number, target: EventTarget | null) => {
      const el = target instanceof Element ? target : null;
      const luz = el?.closest(".luz") as HTMLElement | null;
      if (luz) {
        const r = luz.getBoundingClientRect();
        luz.style.setProperty("--mx", `${x - r.left}px`);
        luz.style.setProperty("--my", `${y - r.top}px`);
      }
      if (quieto) return;
      const tilt = el?.closest(".tilt") as HTMLElement | null;
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (x - r.left) / r.width - 0.5;
        const py = (y - r.top) / r.height - 0.5;
        tilt.style.setProperty("--ry", `${px * 9}deg`);
        tilt.style.setProperty("--rx", `${-py * 9}deg`);
      }
      const iman = el?.closest(".iman") as HTMLElement | null;
      if (iman) {
        const r = iman.getBoundingClientRect();
        iman.style.setProperty("--ix", `${(x - r.left - r.width / 2) * 0.18}px`);
        iman.style.setProperty("--iy", `${(y - r.top - r.height / 2) * 0.28}px`);
      }
    };
    const soltar = (el: Element) => {
      const h = el as HTMLElement;
      ["--rx", "--ry", "--ix", "--iy"].forEach((v) => h.style.removeProperty(v));
      h.classList.remove("toque");
    };
    const alMover = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mover(e.clientX, e.clientY, e.target);
    };
    const salirDe = (e: Event) => {
      const el = e.target as Element;
      if (el.matches?.(".tilt, .iman")) soltar(el);
    };
    const alTocar = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      const el = document.elementFromPoint(t.clientX, t.clientY);
      mover(t.clientX, t.clientY, el);
      const nuevos = el ? [el.closest(".luz"), el.closest(".tilt")].filter(Boolean) as Element[] : [];
      tocados.filter((x) => !nuevos.includes(x)).forEach(soltar);
      nuevos.forEach((x) => x.classList.add("toque"));
      tocados = nuevos;
    };
    const alSoltar = () => {
      tocados.forEach(soltar);
      tocados = [];
    };
    document.addEventListener("pointermove", alMover, { passive: true });
    document.addEventListener("pointerleave", salirDe, true);
    document.addEventListener("touchstart", alTocar, { passive: true });
    document.addEventListener("touchmove", alTocar, { passive: true });
    document.addEventListener("touchend", alSoltar, { passive: true });
    document.addEventListener("touchcancel", alSoltar, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      centro.disconnect();
      window.removeEventListener("scroll", alBajar);
      document.removeEventListener("pointermove", alMover);
      document.removeEventListener("pointerleave", salirDe, true);
      document.removeEventListener("touchstart", alTocar);
      document.removeEventListener("touchmove", alTocar);
      document.removeEventListener("touchend", alSoltar);
      document.removeEventListener("touchcancel", alSoltar);
    };
  }, []);
  return null;
}

/** Número que sube hasta su valor cuando cambia. */
export function useCuenta(valor: number, ms = 700) {
  const [v, setV] = useState(valor);
  const desde = useRef(valor);
  useEffect(() => {
    const ini = desde.current;
    if (ini === valor) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(valor);
      desde.current = valor;
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const paso = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      const e = 1 - Math.pow(1 - k, 3);
      setV(Math.round(ini + (valor - ini) * e));
      if (k < 1) raf = requestAnimationFrame(paso);
      else desde.current = valor;
    };
    raf = requestAnimationFrame(paso);
    return () => {
      cancelAnimationFrame(raf);
      desde.current = valor;
    };
  }, [valor, ms]);
  return v;
}
