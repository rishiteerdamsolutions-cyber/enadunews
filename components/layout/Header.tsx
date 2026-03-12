"use client";

import Link from "next/link";
import { useState } from "react";
import { PLATFORM_NAME } from "@/lib/config";
import { CATEGORIES } from "@/lib/config";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-slate-900 dark:bg-slate-950 border-b border-slate-700/50">
        <div className="flex items-center justify-between h-14 px-4">
          <Link href="/" className="font-bold text-lg text-white">
            {PLATFORM_NAME}
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/become-reporter"
              className="px-3 py-1.5 text-sm font-medium text-blue-400 hover:text-blue-300"
            >
              Become Reporter
            </Link>
            <button
              onClick={() => setMenuOpen(true)}
              className="p-2 text-slate-400 hover:text-white"
              aria-label="Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-72 bg-slate-900 dark:bg-slate-950 border-l border-slate-700/50 transform transition-transform ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b border-slate-700/50">
          <span className="font-bold text-white">{PLATFORM_NAME}</span>
          <button
            onClick={() => setMenuOpen(false)}
            className="p-2 text-slate-400 hover:text-white"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav className="p-4 space-y-2">
          <Link href="/" className="block py-2 text-slate-300 hover:text-white" onClick={() => setMenuOpen(false)}>
            Latest News
          </Link>
          <Link href="/breaking" className="block py-2 text-slate-300 hover:text-white" onClick={() => setMenuOpen(false)}>
            Breaking News
          </Link>
          <Link href="/district" className="block py-2 text-slate-300 hover:text-white" onClick={() => setMenuOpen(false)}>
            District News
          </Link>
          {CATEGORIES.slice(2).map((cat) => (
            <Link
              key={cat}
              href={`/category/${cat.toLowerCase()}`}
              className="block py-2 text-slate-300 hover:text-white"
              onClick={() => setMenuOpen(false)}
            >
              {cat}
            </Link>
          ))}
          <Link href="/submit-tip" className="block py-2 text-slate-300 hover:text-white" onClick={() => setMenuOpen(false)}>
            Submit Tip
          </Link>
          <Link href="/about" className="block py-2 text-slate-300 hover:text-white" onClick={() => setMenuOpen(false)}>
            About
          </Link>
          <Link href="/contact" className="block py-2 text-slate-300 hover:text-white" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
        </nav>
      </aside>
    </>
  );
}
