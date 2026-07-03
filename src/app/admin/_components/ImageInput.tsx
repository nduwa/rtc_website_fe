"use client";

import { useState, useRef } from "react";
import { Upload, Link2, X, ImageIcon, Loader2 } from "lucide-react";

type Props = {
  value: string;
  onChange: (url: string) => void;
  label?: string;
};

export function ImageInput({ value, onChange, label }: Props) {
  const [tab, setTab] = useState<"url" | "upload">("url");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Upload failed");
      onChange(data.url);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div>
      {label && <label className="block text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-2">{label}</label>}

      {/* Tab switcher */}
      <div className="flex rounded-lg border border-black/[0.08] overflow-hidden mb-3 w-fit">
        {(["url", "upload"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors ${
              tab === t ? "bg-[#b08a5a] text-white" : "bg-white text-[#6b7280] hover:text-[#1a1a1a]"
            }`}
          >
            {t === "url" ? <Link2 size={12} /> : <Upload size={12} />}
            {t === "url" ? "Paste URL" : "Upload File"}
          </button>
        ))}
      </div>

      {tab === "url" ? (
        <input
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://example.com/image.jpg"
          className="w-full border border-black/[0.1] rounded-lg px-3 py-2.5 text-sm text-[#1a1a1a] focus:outline-none focus:border-[#b08a5a] focus:ring-1 focus:ring-[#b08a5a]/20 transition-colors"
        />
      ) : (
        <div
          onClick={() => fileRef.current?.click()}
          className="border-2 border-dashed border-black/[0.1] rounded-lg px-4 py-5 text-center cursor-pointer hover:border-[#b08a5a]/50 transition-colors"
        >
          <input ref={fileRef} type="file" accept="image/*,application/pdf" className="hidden" onChange={handleFileChange} />
          {uploading ? (
            <div className="flex flex-col items-center gap-2">
              <Loader2 size={20} className="text-[#b08a5a] animate-spin" />
              <span className="text-xs text-[#6b7280]">Uploading…</span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <Upload size={20} className="text-[#9ca3af]" />
              <span className="text-xs text-[#6b7280]">Click to upload · JPG, PNG, WebP, PDF · max 10 MB</span>
            </div>
          )}
        </div>
      )}

      {uploadError && (
        <p className="mt-1.5 text-xs text-red-500">{uploadError}</p>
      )}

      {/* Preview */}
      {value && (
        <div className="mt-3 relative group w-40">
          <img
            src={value}
            alt="Preview"
            className="w-40 h-28 object-cover rounded-lg border border-black/[0.08]"
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
          />
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <X size={10} className="text-white" />
          </button>
        </div>
      )}

      {!value && (
        <div className="mt-2 flex items-center gap-1.5 text-[11px] text-[#9ca3af]">
          <ImageIcon size={11} /> No image set
        </div>
      )}
    </div>
  );
}
