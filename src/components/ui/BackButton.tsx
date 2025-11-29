"use client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import React from "react";

export default function BackButton({ href = "/", label = "Back" }: { href?: string; label?: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 w-fit px-4 py-2 rounded-full bg-white/40 dark:bg-white/10 backdrop-blur-md text-slate-700 dark:text-white border border-slate-300/40 dark:border-white/20 shadow-sm hover:bg-slate-200/60 dark:hover:bg-slate-800/40 transition-all"
    >
      <ArrowLeft size={18} />
      {label}
    </Link>
  );
}
