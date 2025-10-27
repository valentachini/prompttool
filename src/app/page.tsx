// src/app/page.tsx
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-[calc(100dvh-56px)] bg-slate-950 text-slate-200">
      {/* HERO con robot + chips/flows */}
      <section className="relative overflow-hidden">
        {/* Fondo sutil con gradientes */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 -left-32 h-[420px] w-[420px] rounded-full bg-indigo-500/10 blur-3xl" />
          <div className="absolute -bottom-40 -right-32 h-[420px] w-[420px] rounded-full bg-fuchsia-500/10 blur-3xl" />
        </div>

        <div className="mx-auto max-w-6xl px-4 pt-16 pb-12 grid md:grid-cols-2 gap-10 items-center">
          {/* Columna izquierda: texto + CTA */}
          <div>
            <p className="text-sm uppercase tracking-wider text-indigo-300/80 font-semibold">
              Chatea menos, crea más
            </p>

            <h1 className="mt-3 text-4xl md:text-6xl font-extrabold leading-tight">
              PromptTool, para flujos de IA.
            </h1>

            <p className="mt-4 max-w-2xl text-slate-400">
              Markdown Live Preview + Mapa mental (Markmap) y tutoriales.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/editor"
                className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition shadow-lg shadow-indigo-600/20"
              >
                Ir al editor
              </Link>
              <Link
                href="/tutoriales"
                className="px-5 py-3 rounded-xl border border-slate-700 hover:bg-slate-800 transition"
              >
                Ver tutoriales
              </Link>
            </div>
          </div>

          {/* Columna derecha: robot con glow + animación + chips */}
          <div className="relative mx-auto w-[320px] sm:w-[380px] md:w-[460px]">
            <div className="relative rounded-3xl p-[2px] bg-gradient-to-br from-indigo-500/30 via-fuchsia-500/20 to-transparent">
              <div className="rounded-3xl bg-slate-900/40 ring-1 ring-white/5 soft-glow">
                <Image
                  src="/IAFlujo.png"
                  alt="Asistente de IA con flujos"
                  width={920}
                  height={920}
                  priority
                  className="w-full h-auto animate-float"
                />
              </div>
            </div>

            {/* Chips de “flujos” alrededor */}
            <span className="hidden md:block absolute -top-3 left-4 px-3 py-1 text-xs font-medium rounded-full bg-indigo-600/20 text-indigo-200 ring-1 ring-indigo-400/30 backdrop-blur">
              Markdown
            </span>
            <span className="hidden md:block absolute top-8 -right-3 px-3 py-1 text-xs font-medium rounded-full bg-fuchsia-600/20 text-fuchsia-200 ring-1 ring-fuchsia-400/30 backdrop-blur">
              Markmap
            </span>
            <span className="hidden md:block absolute -bottom-3 right-6 px-3 py-1 text-xs font-medium rounded-full bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-400/30 backdrop-blur">
              Flujos
            </span>
            <span className="hidden md:block absolute -left-5 bottom-16 px-3 py-1 text-xs font-medium rounded-full bg-sky-500/15 text-sky-200 ring-1 ring-sky-400/30 backdrop-blur">
              Herramientas
            </span>
          </div>
        </div>
      </section>

      {/* Cards inferiores (tus secciones) */}
      <section className="mx-auto max-w-6xl px-4 pb-16 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
          <h3 className="font-semibold mb-2">Live Preview</h3>
          <p className="text-slate-400 text-sm">Escribí en Markdown y visualizá en vivo.</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
          <h3 className="font-semibold mb-2">Mapa mental</h3>
          <p className="text-slate-400 text-sm">Convertí tu texto a Markmap interactivo.</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
          <h3 className="font-semibold mb-2">Tutoriales</h3>
          <p className="text-slate-400 text-sm">Aprendé a dominar las herramientas.</p>
        </div>
      </section>
    </main>
  );
}
