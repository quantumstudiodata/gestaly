import { fuentes } from "@/lib/fuentes";
import { Efectos } from "./Efectos";
import { Barra, Pie } from "./Landing";

export type Seccion = { t: string; p: (string | string[])[] };

export function Legal({ titulo, fecha, intro, secciones }: { titulo: string; fecha: string; intro: string; secciones: Seccion[] }) {
  return (
    <div className={fuentes}>
      <main className="espejo">
        <Efectos />
        <Barra />
        <div className="pt-20 sm:pt-28">
        <article className="e-wrap">
          <div className="mx-auto max-w-3xl">
            <span className="lab" data-r>
              Última actualización: {fecha}
            </span>
            <h1 className="display mt-3 text-[46px] sm:text-[64px]" data-r>
              {titulo}
            </h1>
            <p className="muted mt-4 text-[16px] leading-relaxed" data-r>
              {intro}
            </p>

            <nav className="glass mt-8 p-5" data-r aria-label="Contenido">
              <p className="lab">Contenido</p>
              <ol className="mt-3 grid gap-1.5 text-[14px] sm:grid-cols-2">
                {secciones.map((s, i) => (
                  <li key={s.t}>
                    <a href={`#s${i + 1}`} className="muted hover:text-[#13171c]">
                      {i + 1}. {s.t}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="mt-10 grid gap-8">
              {secciones.map((s, i) => (
                <section key={s.t} id={`s${i + 1}`} className="scroll-mt-24" data-r>
                  <h2 className="titulo">
                    {i + 1}. {s.t}
                  </h2>
                  <div className="mt-3 grid gap-3 text-[15px] leading-relaxed text-[#2c343c]">
                    {s.p.map((x, k) =>
                      Array.isArray(x) ? (
                        <ul key={k} className="grid gap-2 pl-1">
                          {x.map((y) => (
                            <li key={y} className="flex gap-2.5">
                              <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[#4b6274]" />
                              <span>{y}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p key={k}>{x}</p>
                      ),
                    )}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </article>
        </div>
        <Pie />
      </main>
    </div>
  );
}
