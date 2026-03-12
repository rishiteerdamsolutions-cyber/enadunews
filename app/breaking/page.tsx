import { BreakingTicker } from "@/components/news/BreakingTicker";
import { NewsFeed } from "@/components/news/NewsFeed";

async function getBreaking() {
  try {
    const base = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000";
    const res = await fetch(`${base}/api/news?breaking=true&limit=20`, { next: { revalidate: 60 } });
    const data = await res.json();
    return data.news || [];
  } catch {
    return [];
  }
}

async function getTicker() {
  try {
    const base = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000";
    const res = await fetch(`${base}/api/news/breaking`, { next: { revalidate: 60 } });
    return await res.json();
  } catch {
    return [];
  }
}

export default async function BreakingPage() {
  const [, ticker] = await Promise.all([getBreaking(), getTicker()]);
  return (
    <>
      <BreakingTicker items={ticker} />
      <div className="p-4">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
          Breaking News
        </h1>
      </div>
      <NewsFeed initialCategory="Breaking" />
    </>
  );
}
