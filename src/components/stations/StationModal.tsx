"use client";

import { useEffect } from "react";
import { X, MapPin, ExternalLink } from "lucide-react";
import type { Station } from "@/lib/stations";
import { mapsUrl, mapsEmbedUrl } from "@/lib/stations";
import { IMAGES } from "@/lib/images";

function galleryImages(station: Station): string[] {
  if (station.gallery.length > 0) return station.gallery;
  return [IMAGES.homeMissionSecondary, IMAGES.aboutQuality, IMAGES.processingContent];
}

export function StationModal({
  station,
  onClose,
}: {
  station: Station | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!station) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [station, onClose]);

  if (!station) return null;

  const images = galleryImages(station);
  const detailRows: [string, string][] = [
    ["Certifications", station.certifications.join(", ")],
    ["Farmer Network", `${station.farmers.toLocaleString()} smallholders`],
    ["Processing Methods", station.processingMethods],
    ["Coffee Varieties", station.coffeeVarieties],
    ["Harvest Season", station.harvestSeason],
  ];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/60 backdrop-blur-sm p-4 md:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${station.name} Washing Station details`}
    >
      <div
        className="relative w-full max-w-5xl bg-cream shadow-2xl my-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-10 p-2 text-charcoal/60 hover:text-charcoal transition-colors"
          aria-label="Close"
        >
          <X size={26} />
        </button>

        <div className="p-8 md:p-12">
          <h2 className="font-display text-3xl md:text-4xl text-forest-dark pr-10">
            {station.name} Washing Station
          </h2>
          <p className="mt-2 flex items-center gap-2 text-warmgrey">
            <MapPin size={16} className="text-tan" />
            {station.sector}, {station.district}, {station.province}
          </p>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-black/[0.06] rounded-lg p-6 md:p-8">
              <h3 className="font-display text-xl text-charcoal mb-5">Station Details</h3>
              <dl className="space-y-0">
                {detailRows.map(([label, value], i) => (
                  <div
                    key={label}
                    className={`flex justify-between gap-4 py-3 ${
                      i !== detailRows.length - 1 ? "border-b border-black/[0.06]" : ""
                    }`}
                  >
                    <dt className="font-semibold text-charcoal text-[14px]">{label}:</dt>
                    <dd className="text-warmgrey text-[14px] text-right">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative rounded-lg overflow-hidden border border-black/[0.06] min-h-[260px]">
              <iframe
                title={`Map of ${station.name}`}
                src={mapsEmbedUrl(station)}
                className="absolute inset-0 w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href={mapsUrl(station)}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-white px-3 py-2 text-[12px] font-medium text-blue-600 shadow-md rounded"
              >
                Open in Maps <ExternalLink size={13} />
              </a>
            </div>
          </div>

          <div className="mt-10">
            <h3 className="font-display text-2xl text-forest-dark mb-5">Operations Gallery</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {images.map((src, i) => (
                <div key={i} className="aspect-[4/3] overflow-hidden rounded-lg bg-sand">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`${station.name} - photo ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
