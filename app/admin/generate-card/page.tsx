"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function GenerateCardPage() {
  const router = useRouter();
  const [photo, setPhoto] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!photo) {
      setError("Photo is required");
      return;
    }
    if (photo.size > 2 * 1024 * 1024) {
      setError("Photo must be under 2MB");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = reader.result as string;
        const res = await fetch("/api/admin/generate-card", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ photo: base64 }),
        });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || "Failed to generate card");
        }
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "reporter-card.pdf";
        a.click();
        URL.revokeObjectURL(url);
        router.push("/admin/dashboard");
      };
      reader.readAsDataURL(photo);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
        Generate Reporter Card
      </h1>
      <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm">
        Upload your photo for the card. It will be used only for PDF generation and is not stored.
      </p>
      <form onSubmit={handleGenerate} className="space-y-4">
        {error && (
          <div className="p-3 rounded-lg bg-red-500/20 text-red-600 dark:text-red-400 text-sm">
            {error}
          </div>
        )}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Photo *
          </label>
          <input
            type="file"
            accept="image/jpeg,image/png"
            required
            onChange={(e) => setPhoto(e.target.files?.[0] || null)}
            className="w-full text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate PDF"}
        </button>
      </form>
    </div>
  );
}
