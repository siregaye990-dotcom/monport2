export default function About() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl space-y-12 px-6 py-16 text-slate-100">
      <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/90 p-10 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300">À propos</p>
            <h1 className="text-4xl font-semibold text-white sm:text-5xl">
              Développeur web créatif, orienté produit et détail.
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-slate-300">
              J’aide les marques à se démarquer avec des expériences numériques fluides,
              accessibles et belles. Mon travail mêle stratégie, design et développement
              front-end pour créer des sites qui inspirent confiance.
            </p>
          </div>

          <div className="space-y-4 rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20">
            <div className="space-y-2">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Compétences</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {['Next.js', 'TypeScript', 'Tailwind CSS', 'UI/UX', 'API REST', 'Responsive'].map(
                  (skill) => (
                    <span key={skill} className="rounded-2xl bg-white/5 px-4 py-3 text-sm text-slate-200">
                      {skill}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-sky-500/10 via-indigo-500/10 to-violet-500/10 p-5 text-slate-200">
              <p className="text-sm text-slate-300">Approche</p>
              <p className="mt-3 text-base leading-7 text-white">
                Je conçois des produits clairs avec une attention particulière portée à
                la performance, l’accessibilité et le storytelling visuel.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <article className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20 transition hover:-translate-y-1">
          <p className="text-xs uppercase tracking-[0.35em] text-sky-300">Vison</p>
          <h2 className="mt-4 text-xl font-semibold text-white">Clarté numérique</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Créer des interfaces où le message est clair et l’expérience est mémorable.
          </p>
        </article>
        <article className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20 transition hover:-translate-y-1">
          <p className="text-xs uppercase tracking-[0.35em] text-sky-300">Valeurs</p>
          <h2 className="mt-4 text-xl font-semibold text-white">Design humain</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Penser pour l’utilisateur, livrer pour le client, et respecter l’esthétique.
          </p>
        </article>
        <article className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20 transition hover:-translate-y-1">
          <p className="text-xs uppercase tracking-[0.35em] text-sky-300">Impact</p>
          <h2 className="mt-4 text-xl font-semibold text-white">Livré & prêt</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Des livrables fiables, testés et conçus pour évoluer avec vos besoins.
          </p>
        </article>
      </section>
    </main>
  );
}
