"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Play, FileText } from "lucide-react";
import { NEWS, NEWS_CATEGORIES, type NewsCategory } from "@/lib/news";
import { Reveal } from "@/components/Reveal";

export function NewsFeed() {
  const [filter, setFilter] = useState<"All" | NewsCategory>("All");
  const items = filter === "All" ? NEWS : NEWS.filter((n) => n.category === filter);

  return (
    <>
      {/* Filter tabs */}
      <div className="flex flex-wrap items-center gap-2.5">
        {NEWS_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 text-[12px] font-medium rounded-full border transition-colors ${
              filter === cat
                ? "bg-tan text-white border-tan"
                : "border-black/15 text-warmgrey hover:border-tan hover:text-tan"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((n, i) => (
          <Reveal key={n.id} delay={(i % 3) * 80}>
            <article className="card overflow-hidden h-full flex flex-col">
              <div className="relative h-52 overflow-hidden group">
                <img src={n.image} alt={n.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                {n.isVideo && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center">
                      <Play size={22} className="text-charcoal ml-1" />
                    </div>
                  </div>
                )}
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-tan">
                  {n.category === "Media" ? <Play size={12} /> : <FileText size={12} />}
                  {n.category} <span className="text-warmgrey/50">· {n.date}</span>
                </div>
                <h3 className="font-display text-xl text-charcoal mt-3">{n.title}</h3>
                <p className="body-text mt-2 text-[14px] flex-1">{n.excerpt}</p>
                <span className="inline-flex items-center gap-2 mt-4 text-[13px] font-semibold text-charcoal group-hover:text-tan transition-colors">
                  {n.isVideo ? "Watch Video" : "Read Story"} <ArrowRight size={15} />
                </span>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-12 text-center">
        <button className="btn-ghost">Load More Stories</button>
      </div>
    </>
  );
}
