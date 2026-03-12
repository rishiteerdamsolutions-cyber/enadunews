"use client";

import { useState } from "react";

export default function NotificationsPage() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSent(false);
    try {
      const res = await fetch("/api/superadmin/notifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, message }),
      });
      if (res.ok) setSent(true);
      setTitle("");
      setMessage("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Send Notification</h1>
      <form onSubmit={handleSend} className="max-w-md space-y-4">
        {sent && (
          <div className="p-3 rounded-lg bg-green-500/20 text-green-400 text-sm">
            Notification sent.
          </div>
        )}
        <div>
          <label className="block text-sm text-slate-400 mb-1">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white"
            placeholder="Breaking: Headline"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">Message</label>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white"
            placeholder="Short description..."
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send Push Notification"}
        </button>
      </form>
      <p className="text-slate-500 text-sm mt-4">
        Firebase Cloud Messaging must be configured. Add FIREBASE_* env vars.
      </p>
    </div>
  );
}
