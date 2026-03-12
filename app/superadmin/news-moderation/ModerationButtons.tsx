"use client";

import { useRouter } from "next/navigation";

export function ModerationButtons({ newsId }: { newsId: string }) {
  const router = useRouter();

  const handle = async (action: "approve" | "reject") => {
    const res = await fetch(`/api/superadmin/news/${newsId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action }),
    });
    if (res.ok) router.refresh();
  };

  return (
    <div className="flex gap-2 flex-shrink-0">
      <button
        onClick={() => handle("approve")}
        className="px-4 py-2 rounded-lg bg-green-600 text-white text-sm hover:bg-green-700"
      >
        Approve
      </button>
      <button
        onClick={() => handle("reject")}
        className="px-4 py-2 rounded-lg bg-red-600 text-white text-sm hover:bg-red-700"
      >
        Reject
      </button>
    </div>
  );
}
