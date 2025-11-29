import React from "react";
import { Startup } from "../../types/startup";

export default function StartupDetailHeader({ startup }: { startup: Startup }) {
  return (
    <div className="p-5 rounded-xl bg-white/70 dark:bg-white/10 border border-slate-200/40 dark:border-white/10 shadow-lg backdrop-blur-xl">
      <div className="flex items-start gap-4">
        <div className="relative">
          <img src={startup.logo} alt={startup.name} className="w-20 h-20 object-contain rounded-lg shadow" />
        </div>

        <div className="flex-1">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{startup.name}</h1>
          <div className="flex gap-2 mt-2 flex-wrap">
            <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-full text-xs">{startup.sector}</span>
            <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 rounded-full text-xs">{startup.stage}</span>
            <span className="px-2 py-1 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-full text-xs">{startup.hq}</span>
          </div>
        </div>
      </div>

      <p className="mt-4 text-slate-700 dark:text-slate-300">{startup.description}</p>
    </div>
  );
}
