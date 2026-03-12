import { Suspense } from "react";
import { BreakingTicker } from "@/components/news/BreakingTicker";
import { CategoryStrip } from "@/components/news/CategoryStrip";
import { NewsFeedClient } from "@/components/news/NewsFeedClient";

async function BreakingTickerServer() {
  try {
    const base = process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000";
    const res = await fetch(`${base}/api/news/breaking`, {
      next: { revalidate: 60 },
    });
    const data = await res.json();
    return <BreakingTicker items={data || []} />;
  } catch {
    return null;
  }
}

export default function HomePage() {
  return (
    <>
      <Suspense fallback={null}>
        <BreakingTickerServer />
      </Suspense>
      <CategoryStrip />
      <Suspense fallback={<div className="p-4">Loading news...</div>}>
        <NewsFeedClient />
      </Suspense>
    </>
  );
}
