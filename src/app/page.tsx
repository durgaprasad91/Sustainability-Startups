import Link from "next/link";

export default function Home() {
  return (
    <section className="space-y-5">
      <header className="relative overflow-hidden rounded-3xl p-8 md:p-10 bg-gradient-to-br from-green-100 via-white to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 shadow-lg min-h-[300px]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-10 w-28 h-28 bg-green-300/20 dark:bg-green-500/10 blur-3xl rounded-full" />
          <div className="absolute bottom-0 right-10 w-28 h-28 bg-teal-300/20 dark:bg-teal-500/10 blur-3xl rounded-full" />
        </div>

        <div className="relative container mx-auto px-4 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="animate-fadeInUp space-y-3 max-w-xl">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">Sustainability Startups — India</h1>
            <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">Explore India's top sustainability-focused startups across clean energy, climate, agri-tech, and circular economy.</p>

            <div className="flex gap-3 mt-3">
              <Link href="/startups" className="px-5 py-2.5 rounded-full font-semibold text-white bg-slate-900 dark:bg-white/10 dark:text-white hover:bg-slate-700 dark:hover:bg-white/20 transition-all shadow">Browse Startups</Link>
              <Link href="/top-funded" className="px-5 py-2.5 rounded-full font-semibold text-white bg-teal-600 hover:bg-teal-700 transition-all shadow">Top Funded</Link>
            </div>
          </div>

          <div className="hidden md:flex w-56 h-36 rounded-2xl bg-white/60 dark:bg-white/10 backdrop-blur-xl border border-slate-300/40 dark:border-white/10 shadow-lg items-center justify-center animate-fadeIn">
            <div className="text-center">
              <div className="text-2xl font-bold text-slate-900 dark:text-white">120+</div>
              <div className="text-xs text-slate-600 dark:text-slate-300">Startups curated</div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 grid md:grid-cols-3 gap-5">
        <article className="p-5 rounded-2xl h-36 bg-white/70 dark:bg-white/10 backdrop-blur-xl border border-slate-200/50 dark:border-white/10 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
          <h3 className="font-semibold text-lg text-slate-900 dark:text-white">Dataset</h3>
          <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">Static JSON of curated startups — lightweight & fast.</p>
        </article>

        <article className="p-5 rounded-2xl h-36 bg-white/70 dark:bg-white/10 backdrop-blur-xl border border-slate-200/50 dark:border-white/10 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
          <h3 className="font-semibold text-lg text-slate-900 dark:text-white">Design</h3>
          <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">Polished, animated UI inspired by Dribbble & Awwwards.</p>
        </article>

        <article className="p-5 rounded-2xl h-36 bg-white/70 dark:bg-white/10 backdrop-blur-xl border border-slate-200/50 dark:border-white/10 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
          <h3 className="font-semibold text-lg text-slate-900 dark:text-white">Deploy</h3>
          <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">Deploy instantly to Vercel with global fast edge hosting.</p>
        </article>
      </div>
    </section>
  );
}
