"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, Search } from "lucide-react";

type NewsItem = {
  id: string;
  category: string;
  date: string;
  title: string;
  images: string[];
};

export default function AdminNewsPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/news")
      .then((r) => r.json())
      .then(setNews)
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(id: string) {
    if (!confirm("Delete this news article? This cannot be undone.")) return;
    setDeleting(id);
    await fetch(`/api/admin/news/${id}`, { method: "DELETE" });
    setNews((prev) => prev.filter((n) => n.id !== id));
    setDeleting(null);
  }

  const filtered = news.filter(
    (n) => n.title.toLowerCase().includes(search.toLowerCase()) || n.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#1a1a1a]">News Articles</h1>
          <p className="mt-1 text-sm text-[#6b7280]">{news.length} articles total</p>
        </div>
        <Link href="/admin/news/new"
          className="flex items-center gap-2 bg-[#b08a5a] hover:bg-[#9a7848] text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors">
          <Plus size={16} /> New Article
        </Link>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9ca3af]" />
        <input
          type="text"
          placeholder="Search articles…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-xs bg-white border border-black/[0.1] rounded-lg pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-[#b08a5a] transition-colors"
        />
      </div>

      <div className="bg-white rounded-xl border border-black/[0.06] overflow-hidden">
        {loading ? (
          <div className="py-20 text-center text-sm text-[#9ca3af]">Loading…</div>
        ) : filtered.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-sm text-[#9ca3af]">No articles found</p>
            <Link href="/admin/news/new" className="mt-2 text-xs text-[#b08a5a] hover:underline inline-block">
              Create your first article
            </Link>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-black/[0.06] bg-[#fafaf9]">
                <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#6b7280]">Article</th>
                <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#6b7280] hidden md:table-cell">Category</th>
                <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#6b7280] hidden md:table-cell">Date</th>
                <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[#6b7280]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.04]">
              {filtered.map((item) => {
                const thumb = Array.isArray(item.images) ? item.images[0] : "";
                return (
                  <tr key={item.id} className="hover:bg-[#fafaf9] transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        {thumb ? (
                          <img src={thumb} alt="" className="w-10 h-8 object-cover rounded shrink-0" />
                        ) : (
                          <div className="w-10 h-8 bg-[#f3f4f6] rounded shrink-0" />
                        )}
                        <span className="font-medium text-[#1a1a1a] line-clamp-1">{item.title}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 hidden md:table-cell">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#b08a5a]/10 text-[#b08a5a]">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-[#6b7280] hidden md:table-cell">{item.date}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/admin/news/${item.id}`}
                          className="p-1.5 rounded-lg text-[#6b7280] hover:text-[#b08a5a] hover:bg-[#b08a5a]/[0.08] transition-colors">
                          <Pencil size={14} />
                        </Link>
                        <button onClick={() => handleDelete(item.id)} disabled={deleting === item.id}
                          className="p-1.5 rounded-lg text-[#6b7280] hover:text-red-500 hover:bg-red-50 transition-colors">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
