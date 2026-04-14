const projects = [
  {
    title: "Dashboard Analytique",
    description:
      "Une interface de données performante conçue pour visualiser les KPI en temps réel.",
    tags: ["Next.js", "Charts", "UI Design"],
  },
  {
    title: "Landing page produit",
    description:
      "Une expérience visuelle immersive qui met en valeur une nouvelle application mobile.",
    tags: ["Tailwind", "Responsive", "Animation"],
  },
  {
    title: "Portfolio freelance",
    description:
      "Site personnel avec un design moderne, une navigation fluide et une présentation claire.",
    tags: ["TypeScript", "SEO", "Performance"],
  },
];

export default function Projects() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl space-y-10 px-6 py-16 text-slate-100">
      <section className="rounded-[2rem] border border-white/10 bg-slate-950/90 p-10 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
        <div className="space-y-5">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300">Projets récents</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Travaux créatifs pour des expériences haut de gamme.</h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-300">
            Chaque projet illustre ma capacité à mêler design et performances techniques,
            avec un souci constant de l’expérience utilisateur.
          </p>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.title} className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-7 shadow-xl shadow-slate-950/20 transition hover:-translate-y-1 hover:border-sky-500/20">
            <h2 className="text-2xl font-semibold text-white">{project.title}</h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">{project.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-slate-300">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
