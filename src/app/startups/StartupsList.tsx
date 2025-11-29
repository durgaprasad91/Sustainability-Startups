"use client";
import React, { useCallback, useMemo, useState } from "react";
import { Tags, SlidersHorizontal } from "lucide-react";
import StartupCard from "../startups/StartupCard";
import SearchInput from "../../components/ui/SearchInput";
import { Startup } from "../../types/startup";

export default function StartupsList({ initialItems }: { initialItems: Startup[] }) {
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState("All");
  const [sort, setSort] = useState("impact");
  const [page, setPage] = useState(1);
  const perPage = 12;

  const sectors = useMemo(() => ["All", ...Array.from(new Set(initialItems.map(i => i.sector)))], [initialItems]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let items = initialItems.filter(item => {
      const inName = item.name.toLowerCase().includes(q);
      const inTags = item.tags.join(" ").toLowerCase().includes(q);
      return inName || inTags;
    });
    if (sector !== "All") items = items.filter(i => i.sector === sector);
    if (sort === "funding") items = items.slice().sort((a,b)=> (b.funding_usd||0)-(a.funding_usd||0));
    if (sort === "impact") items = items.slice().sort((a,b)=> (b.impact_score||0)-(a.impact_score||0));
    return items;
  }, [initialItems, query, sector, sort]);

  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / perPage));
  const paginated = useMemo(() => filtered.slice((page-1)*perPage, page*perPage), [filtered, page]);

  const onSearch = useCallback((v: string) => { setQuery(v); setPage(1); }, []);
  const onSector = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => { setSector(e.target.value); setPage(1); }, []);
  const onSort = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => setSort(e.target.value), []);

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-3">
        <div className="flex items-center gap-4">
          {/* Back button is added at page-level (parent) */}
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Startups</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SearchInput value={query} onChange={onSearch} />
        <div className="relative">
          <Tags size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <select value={sector} onChange={onSector} className="pl-9 pr-6 py-2 w-full border rounded-lg shadow-sm focus:ring-2 focus:ring-slate-300 dark:focus:ring-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition">
            {sectors.map(s => <option key={s} value={s} className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-200">{s}</option>)}
          </select>
        </div>
        <div className="relative">
          <SlidersHorizontal size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <select value={sort} onChange={onSort} className="pl-9 pr-6 py-2 w-full border rounded-lg shadow-sm focus:ring-2 focus:ring-slate-300 dark:focus:ring-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition">
            <option className="bg-white dark:bg-slate-800" value="impact">Top Impact</option>
            <option className="bg-white dark:bg-slate-800" value="funding">Most Funded</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto pr-2" style={{ maxHeight: "70vh" }}>
        {paginated.map(s => <StartupCard key={s.id} s={s} />)}
      </div>

      <div className="flex items-center justify-between mt-4">
        <span className="text-sm text-slate-500">{total} results</span>
        <div className="flex gap-2 items-center">
          <button className="px-3 py-1 border rounded" onClick={()=>setPage(Math.max(1, page-1))} disabled={page===1}>Prev</button>
          <span className="px-3">{page} / {pages}</span>
          <button className="px-3 py-1 border rounded" onClick={()=>setPage(Math.min(pages, page+1))} disabled={page===pages}>Next</button>
        </div>
      </div>
    </div>
  );
}
