const contactMethods = [
  {
    label: "Email",
    value: "hello@example.com",
    detail: "Réponse rapide pour projets et collaborations.",
  },
  {
    label: "Téléphone",
    value: "+33 6 12 34 56 78",
    detail: "Disponible pour appels professionnels et freelance.",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/votreprofil",
    detail: "Connectez-vous pour échanger sur vos idées.",
  },
];

export default function Contact() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl space-y-10 px-6 py-16 text-slate-100">
      <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/90 p-10 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300">Contact</p>
          <h1 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Échangeons sur votre prochain projet.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Je suis toujours prêt à discuter de nouvelles idées, collaborations et projets
            web. Parlez-moi de votre objectif, je vous dirai comment le transformer en produit.
          </p>
        </div>

        <div className="space-y-6">
          {contactMethods.map((method) => (
            <article key={method.label} className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20 transition hover:-translate-y-1">
              <p className="text-xs uppercase tracking-[0.35em] text-sky-300">{method.label}</p>
              <p className="mt-3 text-xl font-semibold text-white">{method.value}</p>
              <p className="mt-2 text-sm leading-7 text-slate-300">{method.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-10 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
        <h2 className="text-2xl font-semibold text-white">Message rapide</h2>
        <p className="mt-3 text-slate-300">Envoyez une note et je reviendrai vers vous avec une proposition.</p>

        <form className="mt-8 grid gap-6 sm:grid-cols-2">
          <input type="text" placeholder="Votre nom" className="rounded-3xl border border-white/10 bg-slate-950/90 px-5 py-4 text-white outline-none transition focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/10" />
          <input type="email" placeholder="Email" className="rounded-3xl border border-white/10 bg-slate-950/90 px-5 py-4 text-white outline-none transition focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/10" />
          <textarea rows={5} placeholder="Votre message" className="sm:col-span-2 rounded-3xl border border-white/10 bg-slate-950/90 px-5 py-4 text-white outline-none transition focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/10" />
          <button type="submit" className="sm:col-span-2 inline-flex justify-center rounded-full bg-sky-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-sky-400">
            Envoyer un message
          </button>
        </form>
      </section>
    </main>
  );
}
