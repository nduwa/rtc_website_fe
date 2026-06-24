"use client";

import { useState } from "react";
import { ArrowRight, Play, FileText, ChevronLeft, ChevronRight } from "lucide-react";
import { NEWS, NEWS_CATEGORIES, type NewsCategory } from "@/lib/news";
import { Reveal } from "@/components/Reveal";

/* ------------------------------------------------------------------ */
/* Image carousel for a single news card                               */
/* ------------------------------------------------------------------ */
function ImageCarousel({ images, title }: { images: string[]; title: string }) {
  const [current, setCurrent] = useState(0);
  const total = images.length;

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrent((c) => (c - 1 + total) % total);
  };
  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrent((c) => (c + 1) % total);
  };

  return (
    <div className="relative h-52 overflow-hidden group/carousel bg-black">
      {/* Slides */}
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`${title} — photo ${i + 1}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            i === current ? "opacity-100" : "opacity-0 pointer-events-none"
          } group-hover/carousel:scale-105 transition-transform duration-500`}
          style={{ transform: i === current ? undefined : "none" }}
        />
      ))}

      {/* Navigation — only shown when there are multiple images */}
      {total > 1 && (
        <>
          {/* Prev button */}
          <button
            onClick={prev}
            aria-label="Previous photo"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-opacity hover:bg-black/75"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Next button */}
          <button
            onClick={next}
            aria-label="Next photo"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-opacity hover:bg-black/75"
          >
            <ChevronRight size={18} />
          </button>

          {/* Dot indicators */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setCurrent(i); }}
                aria-label={`Go to photo ${i + 1}`}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  i === current ? "bg-white scale-125" : "bg-white/50"
                }`}
              />
            ))}
          </div>

          {/* Photo counter badge */}
          <div className="absolute top-2 right-2 z-10 bg-black/50 text-white text-[10px] font-medium px-2 py-0.5 rounded-full">
            {current + 1} / {total}
          </div>
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main feed                                                            */
/* ------------------------------------------------------------------ */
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
              {/* Carousel image area */}
              <ImageCarousel images={n.images} title={n.title} />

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
