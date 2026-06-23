"use client";

import { useState } from "react";
import { MapPin, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { STATIONS, type Station } from "@/lib/stations";
import { IMAGES } from "@/lib/images";
import { StationModal } from "./StationModal";

const INITIAL_COUNT = 9;

function cardThumb(s: Station): string {
  if (s.thumbnail) return s.thumbnail;
  if (s.gallery.length > 0) return s.gallery[0];
  // deterministic placeholder rotation
  const pool = [IMAGES.homeMissionPrimary, IMAGES.homeMissionSecondary, IMAGES.aboutQuality, IMAGES.processingContent];
  return pool[s.no % pool.length];
}

function certClass(cert: string): string {
  if (cert.includes("Rainforest")) return "text-emerald-700";
  if (cert.includes("Verified")) return "text-tan-dark";
  if (cert.includes("Provisional")) return "text-amber-600";
  return "text-warmgrey";
}

export function StationsGrid() {
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState<Station | null>(null);

  const visible = expanded ? STATIONS : STATIONS.slice(0, INITIAL_COUNT);

  return (
    <>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((s) => (
          <button
            key={s.id}
            onClick={() => setActive(s)}
            className="card group text-left flex flex-col overflow-hidden hover:shadow-md transition-shadow"
          >
            {/* Thumbnail */}
            <div className="relative h-44 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cardThumb(s)}
                alt={s.name}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 right-3 bg-forest-dark/90 text-cream text-[11px] font-medium px-2.5 py-1 rounded">
                {s.farmers.toLocaleString()} Farmers
              </span>
            </div>
            {/* Body */}
            <div className="p-5 flex-1 flex flex-col">
              <h3 className="font-display text-xl text-charcoal">{s.name}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-[13px] text-warmgrey">
                <MapPin size={13} className="text-tan" />
                {s.sector}, {s.district}
              </p>
              <div className="mt-3">
                <span className={`text-[12px] font-medium ${certClass(s.certifications[0])}`}>
                  {s.certifications.join(", ")}
                </span>
              </div>
              <div className="mt-4 pt-4 border-t border-black/[0.06] flex items-center justify-between text-[13px] font-semibold text-charcoal group-hover:text-tan transition-colors">
                View Station Details
                <ArrowRight size={15} />
              </div>
            </div>
          </button>
        ))}
      </div>

      {STATIONS.length > INITIAL_COUNT && (
        <div className="mt-10 text-center">
          <button
            onClick={() => setExpanded(!expanded)}
            className="btn-ghost"
          >
            {expanded ? (
              <>Show Less Stations <ChevronUp size={16} /></>
            ) : (
              <>Show All {STATIONS.length} Stations <ChevronDown size={16} /></>
            )}
          </button>
        </div>
      )}

      <StationModal station={active} onClose={() => setActive(null)} />
    </>
  );
}
