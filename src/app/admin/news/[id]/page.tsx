"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Plus, Trash2, Save, Loader2 } from "lucide-react";
import Link from "next/link";
import { ImageInput } from "../../_components/ImageInput";

const CATEGORIES = ["Impact", "Harvest Updates", "Events", "Media"] as const;

type FormState = {
  id: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  images: string[];
  isVideo: boolean;
};

const blank: FormState = {
  id: "", category: "Events", date: "", title: "", excerpt: "", images: [""], isVideo: false,
};

export default function NewsEditPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const isNew = params.id === "new";

  const [form, setForm] = useState<FormState>(blank);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isNew) return;
    fetch(`/api/admin/news/${params.id}`)
      .then((r) => r.json())
      .then((data) => {
        setForm({
          id: data.id,
          category: data.category,
          date: data.date,
          title: data.title,
          excerpt: data.excerpt,
          images: Array.isArray(data.images) && data.images.length > 0 ? data.images : [""],
          isVideo: data.isVideo ?? false,
        });
      })
      .finally(() => setLoading(false));
  }, [params.id, isNew]);

  function updateImage(idx: number, url: string) {
    setForm((f) => ({ ...f, images: f.images.map((img, i) => (i === idx ? url : img)) }));
  }
  function addImage() { setForm((f) => ({ ...f, images: [...f.images, ""] })); }
  function removeImage(idx: number) { setForm((f) => ({ ...f, images: f.images.filter((_, i) => i !== idx) })); }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      const images = form.images.filter(Boolean);
      const payload = { ...form, images };

      let res: Response;
      if (isNew) {
        if (!form.id) { setError("Slug/ID is required"); setSaving(false); return; }
        res = await fetch("/api/admin/news", {
          method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
        });
      } else {
        res = await fetch(`/api/admin/news/${params.id}`, {
          method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
        });
      }

      const data = await res.json();
      if (!res.ok) { setError(data.error ?? "Save failed"); return; }
      router.push("/admin/news");
    } catch {
      setError("Network error");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="py-20 text-center text-sm text-[#9ca3af]">Loading…</div>;

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/admin/news" className="text-[#6b7280] hover:text-[#1a1a1a] transition-colors">
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-[#1a1a1a]">{isNew ? "New Article" : "Edit Article"}</h1>
          {!isNew && <p className="text-sm text-[#6b7280] mt-0.5">{form.id}</p>}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Slug — only for new */}
        {isNew && (
          <div className="bg-white rounded-xl border border-black/[0.06] p-6">
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-2">
              Article Slug / ID <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.id}
              onChange={(e) => setForm((f) => ({ ...f, id: e.target.value.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") }))}
              required
              placeholder="my-article-title"
              className="w-full border border-black/[0.1] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#b08a5a] transition-colors"
            />
            <p className="mt-1.5 text-xs text-[#9ca3af]">URL-friendly ID — lowercase letters, numbers, hyphens only</p>
          </div>
        )}

        {/* Main details */}
        <div className="bg-white rounded-xl border border-black/[0.06] p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-2">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                className="w-full border border-black/[0.1] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#b08a5a] transition-colors bg-white"
              >
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-2">Date</label>
              <input
                type="text"
                value={form.date}
                onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                placeholder="May 22, 2026"
                className="w-full border border-black/[0.1] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#b08a5a] transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-2">Title <span className="text-red-500">*</span></label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              required
              placeholder="Article headline"
              className="w-full border border-black/[0.1] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#b08a5a] transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-2">Excerpt / Summary</label>
            <textarea
              value={form.excerpt}
              onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
              rows={4}
              placeholder="Brief description shown in news feed…"
              className="w-full border border-black/[0.1] rounded-lg px-3 py-2.5 text-sm resize-none focus:outline-none focus:border-[#b08a5a] transition-colors"
            />
          </div>

          <label className="flex items-center gap-2.5 cursor-pointer">
            <input type="checkbox" checked={form.isVideo} onChange={(e) => setForm((f) => ({ ...f, isVideo: e.target.checked }))}
              className="w-4 h-4 accent-[#b08a5a]" />
            <span className="text-sm text-[#374151]">This article contains a video</span>
          </label>
        </div>

        {/* Images */}
        <div className="bg-white rounded-xl border border-black/[0.06] p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-[#1a1a1a]">Images</h3>
            <button type="button" onClick={addImage}
              className="flex items-center gap-1.5 text-xs font-medium text-[#b08a5a] hover:text-[#9a7848]">
              <Plus size={13} /> Add Image
            </button>
          </div>
          <div className="space-y-4">
            {form.images.map((img, idx) => (
              <div key={idx} className="flex gap-3">
                <div className="flex-1">
                  <ImageInput
                    label={idx === 0 ? "Cover Image (shown in news feed)" : `Gallery Image ${idx + 1}`}
                    value={img}
                    onChange={(url) => updateImage(idx, url)}
                  />
                </div>
                {form.images.length > 1 && (
                  <button type="button" onClick={() => removeImage(idx)}
                    className="mt-6 p-1.5 text-[#d1d5db] hover:text-red-500 transition-colors shrink-0">
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {error && <p className="text-sm text-red-500 bg-red-50 border border-red-100 rounded-lg px-4 py-3">{error}</p>}

        <div className="flex gap-3">
          <button type="submit" disabled={saving}
            className="flex items-center gap-2 bg-[#b08a5a] hover:bg-[#9a7848] disabled:opacity-50 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors">
            {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
            {saving ? "Saving…" : "Save Article"}
          </button>
          <Link href="/admin/news"
            className="px-5 py-2.5 rounded-lg border border-black/[0.1] text-sm font-medium text-[#6b7280] hover:text-[#1a1a1a] transition-colors">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
