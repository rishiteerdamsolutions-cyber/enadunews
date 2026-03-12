"use client";

import { useRouter } from "next/navigation";

export function ApproveRejectButtons({ userId }: { userId: string }) {
  const router = useRouter();

  const handle = async (action: "approve" | "reject") => {
    const res = await fetch(`/api/superadmin/reporters/${userId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action }),
    });
    if (res.ok) router.refresh();
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={() => handle("approve")}
        className="px-3 py-1 rounded bg-green-600 text-white text-sm hover:bg-green-700"
      >
        Approve
      </button>
      <button
        onClick={() => handle("reject")}
        className="px-3 py-1 rounded bg-red-600 text-white text-sm hover:bg-red-700"
      >
        Reject
      </button>
    </div>
  );
}
