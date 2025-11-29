"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Hide layout on internal pages
  const hideLayout =
    pathname.startsWith("/startups") || pathname.startsWith("/top-funded");

  return (
    <div className="min-h-screen flex flex-col relative">

      {/* ============================= */}
      {/* NAVBAR (Hidden on some pages) */}
      {/* ============================= */}
      {!hideLayout && (
        <header className="w-full flex flex-col items-center mt-4 gap-3 px-4">

          {/* LOGO */}
          <Link
            href="/"
            className="
              text-xl sm:text-2xl font-bold tracking-wide
              text-slate-900 dark:text-white
              drop-shadow-lg animate-fadeDown text-center
            "
          >
            Sustainability Startups
          </Link>

          {/* NAVBAR */}
          <nav
            className="
              backdrop-blur-xl bg-black/70
              border border-white/10
              shadow-2xl rounded-full
              px-8 py-2.5 gap-8 text-sm
              
              sm:flex flex items-center 
              text-white font-medium
              transition-all duration-300 animate-fadeUp

              max-sm:px-5 max-sm:py-2 max-sm:gap-3 max-sm:text-xs
            "
          >
            <Link href="/" className="nav-link">Home</Link>
            <Link href="/startups" className="nav-link">Startups</Link>
            <Link href="/about" className="nav-link">About</Link>

            <div className="ml-1">
              <ThemeToggle />
            </div>
          </nav>
        </header>
      )}

      {/* ============================= */}
      {/* MAIN CONTENT */}
      {/* ============================= */}
      <main className="container mx-auto px-4 py-8 flex-1">
        {children}
      </main>

      {/* ============================= */}
      {/* FOOTER */}
      {/* ============================= */}
      {!hideLayout && (
        <footer
          className="
            py-6 mt-10 text-center text-sm
            text-slate-700 dark:text-slate-300
            bg-white/40 dark:bg-white/5
            backdrop-blur-xl border-t border-slate-300/40 dark:border-white/10
          "
        >
          © {new Date().getFullYear()} Sustainability Directory · Built with Next.js + Tailwind
        </footer>
      )}
    </div>
  );
}
