"use client";

import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { DISTRICTS } from "@/lib/config";
import { NewsFeed } from "./NewsFeed";
import { useEffect } from "react";

export function DistrictSelector() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const district = searchParams.get("district");

  useEffect(() => {
    if (district && typeof window !== "undefined") {
      localStorage.setItem("preferred_district", district);
    }
  }, [district]);

  if (district) {
    return (
      <div>
        <div className="flex items-center gap-4 mb-4">
          <select
            value={district}
            onChange={(e) => router.push(`/district?district=${e.target.value}`)}
            className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white"
          >
            {DISTRICTS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          <span className="text-slate-500 text-sm">showing news from {district}</span>
        </div>
        <NewsFeed initialDistrict={district} />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      {DISTRICTS.map((d) => (
        <button
          key={d}
          onClick={() => router.push(`/district?district=${d}`)}
          className="py-4 px-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium hover:border-blue-500"
        >
          {d}
        </button>
      ))}
    </div>
  );
}
