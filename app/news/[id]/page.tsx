import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ShareButtons } from "@/components/news/ShareButtons";

async function getNews(id: string) {
  const base = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";
  const res = await fetch(`${base}/api/news/${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

export default async function NewsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const news = await getNews(id);
  if (!news) notFound();

  const base = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : process.env.NEXTAUTH_URL || "http://localhost:3000";
  const shareUrl = `${base}/news/${id}`;

  return (
    <article className="max-w-2xl mx-auto px-4 py-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-slate-500 hover:text-white mb-4"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </Link>
      <div className="relative aspect-video w-full rounded-xl overflow-hidden mb-6">
        <Image
          src={news.image}
          alt={news.title_telugu}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 768px) 100vw, 672px"
        />
        <span className="absolute top-4 left-4 px-3 py-1 rounded-lg text-sm font-medium bg-blue-600 text-white">
          {news.category}
        </span>
      </div>
      <h1
        className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-4"
        style={{ fontFamily: "var(--font-telugu), sans-serif" }}
      >
        {news.title_telugu}
      </h1>
      <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
        <span>
          {news.reporter?.name || news.admin_id?.name || "Reporter"} •{" "}
          {news.reporter?.reporter_id || news.admin_id?.reporter_id}
        </span>
        <span>{news.district}</span>
        <time>{new Date(news.published_at || news.created_at).toLocaleString("te-IN")}</time>
      </div>
      <div
        className="prose prose-slate dark:prose-invert max-w-none mb-8"
        style={{ fontFamily: "var(--font-telugu), sans-serif" }}
      >
        <p className="text-lg text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
          {news.description_telugu}
        </p>
      </div>
      <ShareButtons
        title={news.title_telugu}
        summary={news.description_telugu}
        url={shareUrl}
      />
      <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Related News</h3>
        <Link
          href="/"
          className="text-blue-600 hover:underline"
        >
          View more news →
        </Link>
      </div>
    </article>
  );
}
