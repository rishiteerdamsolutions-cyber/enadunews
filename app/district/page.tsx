import { Suspense } from "react";
import { DistrictSelector } from "@/components/news/DistrictSelector";

export default function DistrictPage() {
  return (
    <div className="p-6">
      <h1 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
        District News
      </h1>
      <p className="text-slate-600 dark:text-slate-400 mb-6">
        Select your district to see local news
      </p>
      <Suspense fallback={<div>Loading...</div>}>
        <DistrictSelector />
      </Suspense>
    </div>
  );
}
