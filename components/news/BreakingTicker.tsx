"use client";

import Link from "next/link";

interface BreakingTickerProps {
  items: { id: string; title: string; slug?: string }[];
}

export function BreakingTicker({ items }: BreakingTickerProps) {
  if (items.length === 0) return null;

  return (
    <div className="bg-amber-600 dark:bg-amber-700 text-white py-2 overflow-hidden">
      <div className="flex animate-ticker">
        {[...items, ...items].map((item, i) => (
          <Link
            key={`${item.id}-${i}`}
            href={item.slug ? `/news/${item.slug}` : "#"}
            className="flex-shrink-0 mx-6 text-sm font-medium hover:underline whitespace-nowrap"
          >
            Breaking: {item.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
