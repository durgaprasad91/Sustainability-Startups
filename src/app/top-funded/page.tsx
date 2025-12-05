import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { loadStartups } from "../../lib/server/loadStartups";

export default function TopFundedPage() {
  const startups = loadStartups();

  const top = startups
    .filter((s) => (s.funding_usd ?? 0) > 0)
    .sort((a, b) => (b.funding_usd ?? 0) - (a.funding_usd ?? 0))
    .slice(0, 20);

  return (
    <div className="space-y-6">
      <Link
        href="/"
        className="
          inline-flex items-center gap-2 w-fit px-4 py-2 rounded-full
          bg-white/40 dark:bg-white/10 backdrop-blur-md
          text-slate-700 dark:text-white border border-slate-300/40
          dark:border-white/20 shadow-sm hover:bg-slate-200/60 
          dark:hover:bg-slate-800/40 transition-all"
      >
        <ArrowLeft size={18} /> Back
      </Link>

      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        Top Funded Startups
      </h1>

      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5
        pr-2 overflow-y-auto"
        style={{ maxHeight: "72vh" }}
      >
        {top.map((s, i) => (
          <Link
            key={s.slug}
            href={`/startups/${s.slug}?from=top-funded`}
            className="
              rounded-xl p-4 bg-white/70 dark:bg-white/10 
              border border-slate-200/50 dark:border-white/10 
              shadow-md backdrop-blur-xl transition-all duration-300 
              hover:shadow-xl hover:-translate-y-1 hover:bg-white/90 
              dark:hover:bg-white/20 flex items-center gap-4"
          >
            <img src={s.logo} className="w-14 h-14 object-contain rounded-xl" />

            <div className="flex-1">
              <div className="font-semibold text-lg">
                {i + 1}. {s.name}
              </div>

              <div className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                <span className="font-medium text-purple-700 dark:text-purple-300">
                  ${s.funding_usd?.toLocaleString()}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
