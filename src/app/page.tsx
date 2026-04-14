import Image from "next/image";
import Button from "../components/Button";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-14 px-6 py-16 text-slate-100">
      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/90 p-10 shadow-[0_30px_80px_-45px_rgba(15,23,42,0.8)]">
        <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-r from-sky-500/20 via-indigo-500/10 to-violet-500/10 blur-3xl" />
        <div className="relative grid gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
          <div className="space-y-8">
            <span className="inline-flex rounded-full bg-sky-400/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.35em] text-sky-200">
              Développement créatif
            </span>
            <div className="space-y-6">
              <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Je transforme les idées en interfaces web élégantes et rapides.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                Conception d’expériences numériques immersives avec un sens aigu du détail,
                de la stratégie produit au dépôt en production.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button href="/projects">Voir mes projets</Button>
              <a href="/contact" className="inline-flex items-center rounded-full border border-slate-600 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-400 hover:bg-white/10">
                Me contacter
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -right-8 top-8 h-40 w-40 rounded-full bg-sky-500/20 blur-2xl" />
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
              <Image
                src="/profile.svg"
                alt="Illustration de profil"
                width={360}
                height={360}
                className="h-auto w-full"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-3">
        <article className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20 transition hover:-translate-y-1 hover:border-sky-500/20">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300">Valeurs</p>
          <h2 className="mt-4 text-2xl font-semibold text-white">Design réfléchi</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Je mets l’accent sur l’ergonomie, l’accessibilité et la clarté visuelle.
          </p>
        </article>
        <article className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20 transition hover:-translate-y-1 hover:border-sky-500/20">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300">Technos</p>
          <h2 className="mt-4 text-2xl font-semibold text-white">Stack moderne</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Next.js, Tailwind, TypeScript et expériences front-end performantes.
          </p>
        </article>
        <article className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20 transition hover:-translate-y-1 hover:border-sky-500/20">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300">Impact</p>
          <h2 className="mt-4 text-2xl font-semibold text-white">Résultats concrets</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Des interfaces rapides, intuitives et prêtes pour la croissance. 
          </p>
        </article>
      </section>
    </main>
  );
}
