"use client";
import React, { memo } from "react";
import Link from "next/link";
import { Startup } from "../../types/startup";
import { TagBadge, SectorBadge, StageBadge, InfoBadge } from "../../components/ui/Badge";
import { cleanLocation, formatFunding, formatStage } from "../../lib/utils";

export default memo(function StartupCard({ s }: { s: Startup }) {
  return (
    <article className="rounded-2xl p-5 backdrop-blur-xl bg-white/70 dark:bg-white/10 shadow-xl border border-slate-200/50 dark:border-white/10 hover:shadow-2xl hover:-translate-y-1 hover:bg-white/80 dark:hover:bg-white/20 transition-all duration-300">
      <div className="flex items-start gap-4">
        <img src={s.logo} alt={s.name} className="w-14 h-14 object-contain rounded-xl shadow-sm" />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-lg">
              <Link href={`/startups/${s.slug}?from=startups`} className="hover:underline">{s.name}</Link>
            </h3>
            <StageBadge>{formatStage(s.stage)}</StageBadge>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300 mt-2 line-clamp-3">{s.description}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        {s.tags.slice(0,5).map(t => <Link key={t} href={`/tags/${t}`}><TagBadge>#{t}</TagBadge></Link>)}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <SectorBadge>{s.sector}</SectorBadge>
        <InfoBadge>{cleanLocation(s.hq)} • {formatFunding(s.funding_usd)}</InfoBadge>
      </div>
    </article>
  );
});
