"use client";

import { useSearchParams } from "next/navigation";
import { NewsFeed } from "./NewsFeed";

export function NewsFeedClient() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") || undefined;
  const district = searchParams.get("district") || undefined;

  return <NewsFeed initialCategory={category} initialDistrict={district} />;
}
