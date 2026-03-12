"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CATEGORIES, DISTRICTS, NEWS_LIMITS } from "@/lib/config";

export default function SubmitNewsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    district: "",
  });
  const [imageFile, setImageFile] = useState<File | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > NEWS_LIMITS.imageMaxMB * 1024 * 1024) {
      setError(`Image must be under ${NEWS_LIMITS.imageMaxMB}MB`);
      return;
    }
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Image must be JPEG, PNG or WebP");
      return;
    }
    setImageFile(file);
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.title.trim() || !form.description.trim() || !form.category || !form.district || !imageFile) {
      setError("All fields are required");
      return;
    }
    if (form.title.length > NEWS_LIMITS.titleMax) {
      setError(`Title must be under ${NEWS_LIMITS.titleMax} characters`);
      return;
    }
    if (form.description.length > NEWS_LIMITS.descriptionMax) {
      setError(`Description must be under ${NEWS_LIMITS.descriptionMax} characters`);
      return;
    }
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("title", form.title);
      fd.append("description", form.description);
      fd.append("category", form.category);
      fd.append("district", form.district);
      fd.append("image", imageFile);

      const res = await fetch("/api/admin/news", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");
      router.push("/admin/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
        Submit News
      </h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-lg bg-red-500/20 text-red-600 dark:text-red-400 text-sm">
            {error}
          </div>
        )}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Title (Telugu) * ({form.title.length}/{NEWS_LIMITS.titleMax})
          </label>
          <input
            type="text"
            required
            maxLength={NEWS_LIMITS.titleMax}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            style={{ fontFamily: "var(--font-telugu), sans-serif" }}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Short Description (Telugu) * ({form.description.length}/{NEWS_LIMITS.descriptionMax})
          </label>
          <textarea
            required
            rows={4}
            maxLength={NEWS_LIMITS.descriptionMax}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
            style={{ fontFamily: "var(--font-telugu), sans-serif" }}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Image * (max 2MB)
          </label>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            required
            onChange={handleImageChange}
            className="w-full text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Category *
          </label>
          <select
            required
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          >
            <option value="">Select</option>
            {CATEGORIES.filter((c) => c !== "Latest" && c !== "Breaking").map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            District *
          </label>
          <select
            required
            value={form.district}
            onChange={(e) => setForm({ ...form, district: e.target.value })}
            className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          >
            <option value="">Select</option>
            {DISTRICTS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
}
