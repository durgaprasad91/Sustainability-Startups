import React from "react";

export const TagBadge = React.memo(({ children }: { children: React.ReactNode }) => (
  <span className="px-3 py-1 text-xs rounded-full bg-slate-100 dark:bg-slate-800 
    text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
    {children}
  </span>
));

export const SectorBadge = React.memo(({ children }: { children: React.ReactNode }) => (
  <span className="px-3 py-1 text-xs rounded-full bg-blue-50 dark:bg-blue-900/40 
    text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-700">
    {children}
  </span>
));

export const StageBadge = React.memo(({ children }: { children: React.ReactNode }) => (
  <span className="px-2 py-1 text-[10px] rounded-full bg-green-50 dark:bg-green-900/40 
    text-green-700 dark:text-green-300 border border-green-200 dark:border-green-700">
    {children}
  </span>
));

export const InfoBadge = React.memo(({ children }: { children: React.ReactNode }) => (
  <span className="px-3 py-1 text-xs rounded-full 
    bg-purple-600/10 dark:bg-purple-400/10 
    text-purple-700 dark:text-purple-300 
    border border-purple-300/40 dark:border-purple-500/40 
    backdrop-blur-md">
    {children}
  </span>
));
