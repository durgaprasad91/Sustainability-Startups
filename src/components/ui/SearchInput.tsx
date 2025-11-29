"use client";
import React from "react";
import { Search } from "lucide-react";

export default function SearchInput({ value, onChange, placeholder = "Search startups or tags..." }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div className="relative">
      <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="pl-10 pr-3 py-2 w-full border rounded-lg shadow-sm focus:ring-2 focus:ring-slate-300 dark:focus:ring-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition"
      />
    </div>
  );
}
