import Link from "next/link";
import React from "react";
import { Startup } from "../../types/startup";

export default function StartupRelated({ related }: { related: Startup[] }) {
  if (!related || related.length === 0) return null;

  return (
    <section className="p-5 rounded-xl bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-lg backdrop-blur-xl">
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Related startups</h3>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {related.map(r => (
          <Link key={r.slug} href={`/startups/${r.slug}`} className="p-3 border rounded-lg bg-white/80 dark:bg-white/10 shadow-sm hover:shadow-md transition flex gap-3">
            <img src={r.logo} className="w-10 h-10 object-contain rounded" />
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">{r.name}</p>
              <p className="text-xs text-slate-600 dark:text-slate-300">{r.stage} · ${r.funding_usd?.toLocaleString()}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
