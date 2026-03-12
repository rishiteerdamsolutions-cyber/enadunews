"use client";

import { useEffect, useState, useCallback } from "react";
import { NewsCard } from "./NewsCard";

interface NewsItem {
  id: string;
  title_telugu: string;
  description_telugu: string;
  image: string;
  category: string;
  district: string;
  created_at: string;
}

export function NewsFeed({
  initialCategory,
  initialDistrict,
}: {
  initialCategory?: string;
  initialDistrict?: string;
}) {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);

  const loadMore = useCallback(async (reset = false) => {
    const p = reset ? 1 : page;
    const params = new URLSearchParams();
    if (initialCategory) params.set("category", initialCategory);
    if (initialDistrict) params.set("district", initialDistrict);
    params.set("page", String(p));
    params.set("limit", "10");
    const res = await fetch(`/api/news?${params}`);
    const data = await res.json();
    if (reset) {
      setNews(data.news || []);
      setPage(2);
    } else {
      setNews((prev) => [...prev, ...(data.news || [])]);
      setPage((prev) => prev + 1);
    }
    setHasMore(data.hasMore ?? false);
    setLoading(false);
  }, [page, initialCategory, initialDistrict]);

  useEffect(() => {
    setLoading(true);
    loadMore(true);
  }, [initialCategory, initialDistrict]);

  useEffect(() => {
    const el = document.getElementById("news-feed-sentinel");
    if (!el || !hasMore || loading) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) void loadMore();
      },
      { rootMargin: "100px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  // loadMore is stable enough - adding causes refetch loops
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasMore, loading]);

  if (loading && news.length === 0) {
    return (
      <div className="p-4 space-y-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-64 rounded-xl bg-slate-200 dark:bg-slate-700 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (news.length === 0) {
    return (
      <div className="p-8 text-center text-slate-500">
        <p>No news found. Check back later!</p>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6">
      {news.map((item) => (
        <NewsCard
          key={item.id}
          id={item.id}
          title={item.title_telugu}
          description={item.description_telugu}
          image={item.image}
          category={item.category}
          district={item.district}
          createdAt={item.created_at}
        />
      ))}
      <div id="news-feed-sentinel" className="h-4" />
      {loading && (
        <div className="flex justify-center py-4">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
}
