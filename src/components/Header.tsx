import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/85 px-6 py-4 backdrop-blur-xl shadow-[0_1px_30px_-20px_rgba(15,23,42,0.8)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/15">
            MP
          </span>
          <span className="text-lg font-semibold tracking-[0.12em] text-white">Mon Portfolio</span>
        </div>

        <nav className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-300">
          <Link href="/" className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white">
            Accueil
          </Link>
          <Link href="/about" className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white">
            À propos
          </Link>
          <Link href="/projects" className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white">
            Projets
          </Link>
          <Link href="/contact" className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
