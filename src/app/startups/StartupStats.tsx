import React from "react";
import { Startup } from "../../types/startup";
import { formatFunding } from "../../lib/utils";

export default function StartupStats({ startup }: { startup: Startup }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
      <div className="p-3 border rounded-lg bg-white/60 dark:bg-white/10">
        <p className="text-xs text-slate-500">Funding</p>
        <p className="text-lg font-semibold text-purple-700 dark:text-purple-300">{formatFunding(startup.funding_usd)}</p>
      </div>
      <div className="p-3 border rounded-lg bg-white/60 dark:bg-white/10">
        <p className="text-xs text-slate-500">Founded</p>
        <p className="text-lg font-semibold">{startup.founded_year}</p>
      </div>
      <div className="p-3 border rounded-lg bg-white/60 dark:bg-white/10">
        <p className="text-xs text-slate-500">Impact Score</p>
        <p className="text-lg font-semibold">{startup.impact_score}</p>
      </div>
    </div>
  );
}
