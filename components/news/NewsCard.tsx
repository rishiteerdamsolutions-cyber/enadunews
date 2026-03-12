"use client";

import Image from "next/image";
import Link from "next/link";
import { ShareButtons } from "./ShareButtons";

interface NewsCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  district: string;
  createdAt: string;
}

export function NewsCard({
  id,
  title,
  description,
  image,
  category,
  district,
  createdAt,
}: NewsCardProps) {
  const shareUrl = typeof window !== "undefined" ? `${window.location.origin}/news/${id}` : `https://enadunews.com/news/${id}`;

  return (
    <article className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700">
      <Link href={`/news/${id}`} className="block">
        <div className="relative aspect-video w-full">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-xs font-medium bg-blue-600 text-white">
            {category}
          </span>
        </div>
        <div className="p-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-2 mb-2" style={{ fontFamily: "var(--font-telugu), sans-serif" }}>
            {title}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm line-clamp-2 mb-2" style={{ fontFamily: "var(--font-telugu), sans-serif" }}>
            {description}
          </p>
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{district}</span>
            <time>{new Date(createdAt).toLocaleDateString("te-IN")}</time>
          </div>
        </div>
      </Link>
      <div className="px-4 pb-4">
        <ShareButtons
          title={title}
          summary={description}
          url={shareUrl}
        />
      </div>
    </article>
  );
}
