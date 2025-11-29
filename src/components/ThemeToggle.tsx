"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  useEffect(() => {
    const root = window.document.documentElement;
    const saved = localStorage.getItem("theme");
    if (saved === "dark" || (!saved && root.classList.contains("dark"))) {
      setIsDark(true);
      root.classList.add("dark");
    } else {
      setIsDark(false);
      root.classList.remove("dark");
    }
  }, []);

  const toggle = () => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  return (
    <button onClick={toggle} aria-label="Toggle theme" className="p-2 rounded-full bg-transparent">
      {isDark ? "🌙" : "☀️"}
    </button>
  );
}
