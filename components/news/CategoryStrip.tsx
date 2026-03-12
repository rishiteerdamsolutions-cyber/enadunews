"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CATEGORIES } from "@/lib/config";

interface CategoryStripProps {
  basePath?: string;
}

export function CategoryStrip({ basePath = "" }: CategoryStripProps) {
  const pathname = usePathname();

  return (
    <div className="overflow-x-auto scrollbar-hide border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 sticky top-14 z-30">
      <div className="flex gap-1 p-2 min-w-max">
        {CATEGORIES.map((cat) => {
          const href = basePath || (cat === "Latest" ? "/" : `/?category=${cat}`);
          const isActive =
            (cat === "Latest" && pathname === "/") ||
            (pathname.includes(cat.toLowerCase()) && cat !== "Latest") ||
            (typeof window !== "undefined" &&
              new URLSearchParams(window.location.search).get("category") === cat);

          return (
            <Link
              key={cat}
              href={href}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {cat}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
