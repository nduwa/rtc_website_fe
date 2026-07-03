"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Plus, Trash2, Save, Loader2 } from "lucide-react";
import Link from "next/link";
import { ImageInput } from "../../_components/ImageInput";

type StationForm = {
  id: string;
  no: number;
  name: string;
  shortName: string;
  created: string;
  certifications: string[];
  certified: boolean;
  district: string;
  province: string;
  sector: string;
  farmers: number;
  processingMethods: string;
  coffeeVarieties: string;
  harvestSeason: string;
  gallery: string[];
  thumbnail: string;
};

export default function StationEditPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const [form, setForm] = useState<StationForm | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [certInput, setCertInput] = useState("");

  useEffect(() => {
    fetch(`/api/admin/stations/${id}`)
      .then((r) => r.json())
      .then((data) => {
        setForm({
          ...data,
          gallery: Array.isArray(data.gallery) && data.gallery.length > 0 ? data.gallery : [""],
          certifications: Array.isArray(data.certifications) ? data.certifications : [],
          thumbnail: data.thumbnail ?? "",
        });
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading || !form) return <div className="py-20 text-center text-sm text-[#9ca3af]">Loading…</div>;

  function set<K extends keyof StationForm>(key: K, value: StationForm[K]) {
    setForm((f) => f ? { ...f, [key]: value } : f);
  }

  function addCert() {
    if (!certInput.trim()) return;
    set("certifications", [...form!.certifications, certInput.trim()]);
    setCertInput("");
  }
  function removeCert(i: number) { set("certifications", form.certifications.filter((_, idx) => idx !== i)); }
  function addGallery() { set("gallery", [...form.gallery, ""]); }
  function updateGallery(i: number, url: string) { set("gallery", form.gallery.map((g, idx) => (idx === i ? url : g))); }
  function removeGallery(i: number) { set("gallery", form.gallery.filter((_, idx) => idx !== i)); }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const payload = { ...form, gallery: form.gallery.filter(Boolean), farmers: Number(form.farmers) };
      const res = await fetch(`/api/admin/stations/${id}`, {
        method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error ?? "Save failed"); return; }
      router.push("/admin/stations");
    } catch {
      setError("Network error");
    } finally {
      setSaving(false);
    }
  }

  const fieldClass = "w-full border border-black/[0.1] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#b08a5a] transition-colors";

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/admin/stations" className="text-[#6b7280] hover:text-[#1a1a1a]"><ArrowLeft size={18} /></Link>
        <div>
          <h1 className="text-2xl font-bold text-[#1a1a1a]">{form.name}</h1>
          <p className="text-sm text-[#6b7280] mt-0.5">Station #{form.no} · {form.id}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic info */}
        <section className="bg-white rounded-xl border border-black/[0.06] p-6 space-y-4">
          <h3 className="text-sm font-bold text-[#1a1a1a] mb-1">Basic Information</h3>
          <div className="grid grid-cols-2 gap-4">
            {([["name", "Station Name"], ["shortName", "Short Name"]] as const).map(([key, label]) => (
              <div key={key}>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-1.5">{label}</label>
                <input type="text" value={form[key]} onChange={(e) => set(key, e.target.value)} className={fieldClass} />
              </div>
            ))}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-1.5">Created Date</label>
              <input type="text" value={form.created} onChange={(e) => set("created", e.target.value)} placeholder="7/19/2017" className={fieldClass} />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-1.5">No. of Partner Farmers</label>
              <input type="number" value={form.farmers} onChange={(e) => set("farmers", Number(e.target.value))} className={fieldClass} />
            </div>
          </div>
          <label className="flex items-center gap-2.5 cursor-pointer mt-2">
            <input type="checkbox" checked={form.certified} onChange={(e) => set("certified", e.target.checked)} className="w-4 h-4 accent-[#b08a5a]" />
            <span className="text-sm text-[#374151]">Certified station</span>
          </label>
        </section>

        {/* Location */}
        <section className="bg-white rounded-xl border border-black/[0.06] p-6 space-y-4">
          <h3 className="text-sm font-bold text-[#1a1a1a] mb-1">Location</h3>
          <div className="grid grid-cols-3 gap-4">
            {([["district", "District"], ["province", "Province"], ["sector", "Sector"]] as const).map(([key, label]) => (
              <div key={key}>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-1.5">{label}</label>
                <input type="text" value={form[key]} onChange={(e) => set(key, e.target.value)} className={fieldClass} />
              </div>
            ))}
          </div>
        </section>

        {/* Coffee details */}
        <section className="bg-white rounded-xl border border-black/[0.06] p-6 space-y-4">
          <h3 className="text-sm font-bold text-[#1a1a1a] mb-1">Coffee Details</h3>
          {([["processingMethods", "Processing Methods"], ["coffeeVarieties", "Coffee Varieties"], ["harvestSeason", "Harvest Season"]] as const).map(([key, label]) => (
            <div key={key}>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-1.5">{label}</label>
              <input type="text" value={form[key]} onChange={(e) => set(key, e.target.value)} className={fieldClass} />
            </div>
          ))}
        </section>

        {/* Certifications */}
        <section className="bg-white rounded-xl border border-black/[0.06] p-6">
          <h3 className="text-sm font-bold text-[#1a1a1a] mb-4">Certifications</h3>
          <div className="flex flex-wrap gap-2 mb-3">
            {form.certifications.map((c, i) => (
              <span key={i} className="inline-flex items-center gap-1.5 bg-[#b08a5a]/10 text-[#b08a5a] text-xs font-medium px-3 py-1 rounded-full">
                {c}
                <button type="button" onClick={() => removeCert(i)} className="hover:text-red-500">×</button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input type="text" value={certInput} onChange={(e) => setCertInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addCert(); } }}
              placeholder="e.g. Rainforest Alliance" className={`flex-1 ${fieldClass}`} />
            <button type="button" onClick={addCert}
              className="px-3 py-2 bg-[#b08a5a]/10 text-[#b08a5a] rounded-lg text-sm hover:bg-[#b08a5a]/20 transition-colors">
              <Plus size={14} />
            </button>
          </div>
        </section>

        {/* Gallery */}
        <section className="bg-white rounded-xl border border-black/[0.06] p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-[#1a1a1a]">Gallery Images</h3>
            <button type="button" onClick={addGallery}
              className="flex items-center gap-1.5 text-xs font-medium text-[#b08a5a] hover:text-[#9a7848]">
              <Plus size={13} /> Add Image
            </button>
          </div>
          <div className="space-y-4">
            {form.gallery.map((img, i) => (
              <div key={i} className="flex gap-3 items-start">
                <div className="flex-1">
                  <ImageInput
                    label={i === 0 ? "Thumbnail / Cover" : `Gallery ${i + 1}`}
                    value={img}
                    onChange={(url) => updateGallery(i, url)}
                  />
                </div>
                {form.gallery.length > 1 && (
                  <button type="button" onClick={() => removeGallery(i)}
                    className="mt-6 p-1.5 text-[#d1d5db] hover:text-red-500 transition-colors shrink-0">
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        {error && <p className="text-sm text-red-500 bg-red-50 border border-red-100 rounded-lg px-4 py-3">{error}</p>}

        <div className="flex gap-3">
          <button type="submit" disabled={saving}
            className="flex items-center gap-2 bg-[#b08a5a] hover:bg-[#9a7848] disabled:opacity-50 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors">
            {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
            {saving ? "Saving…" : "Save Station"}
          </button>
          <Link href="/admin/stations"
            className="px-5 py-2.5 rounded-lg border border-black/[0.1] text-sm font-medium text-[#6b7280] hover:text-[#1a1a1a] transition-colors">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
