"use client";

import { useState, useEffect, FormEvent } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Loader2, Check } from "lucide-react";
import { CONTENT_SCHEMA } from "@/lib/content-schema";
import { ImageInput } from "../../_components/ImageInput";
import { ArrayEditor } from "../../_components/ArrayEditor";

export default function PageEditorPage() {
  const { slug } = useParams<{ slug: string }>();
  const schema = CONTENT_SCHEMA.find((p) => p.slug === slug);

  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/admin/content?page=${slug}`)
      .then((r) => r.json())
      .then((rows: Array<{ key: string; value: string }>) => {
        const map: Record<string, string> = {};
        rows.forEach((r) => { map[r.key] = r.value; });
        setValues(map);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  function setValue(key: string, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);
    setSaved(false);

    try {
      // Find schema info for each key
      const allFields = schema?.sections.flatMap((s) => s.fields) ?? [];

      const updates = Object.entries(values).map(([key, value]) => {
        const fieldDef = allFields.find((f) => f.key === key);
        return fetch("/api/admin/content", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            key,
            value,
            type: fieldDef?.type === "image" ? "image" : fieldDef?.type === "json-array" ? "json" : "text",
            label: fieldDef?.label ?? key,
            page: slug,
            section: "general",
          }),
        });
      });

      const results = await Promise.all(updates);
      const failed = results.filter((r) => !r.ok);
      if (failed.length > 0) { setError("Some fields failed to save. Please try again."); return; }

      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (!schema) {
    return (
      <div className="py-20 text-center">
        <p className="text-[#9ca3af]">Page not found in schema</p>
        <Link href="/admin/pages" className="mt-2 text-sm text-[#b08a5a] hover:underline">← Back to pages</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/admin/pages" className="text-[#6b7280] hover:text-[#1a1a1a]"><ArrowLeft size={18} /></Link>
        <div>
          <h1 className="text-2xl font-bold text-[#1a1a1a]">{schema.label} Page</h1>
          <p className="text-sm text-[#6b7280] mt-0.5">{schema.sections.length} sections</p>
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center text-sm text-[#9ca3af]">Loading content…</div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {schema.sections.map((section) => (
            <section key={section.title} className="bg-white rounded-xl border border-black/[0.06] p-6 space-y-5">
              <h3 className="text-sm font-bold text-[#1a1a1a] border-b border-black/[0.06] pb-3">{section.title}</h3>

              {section.fields.map((field) => {
                const val = values[field.key] ?? "";

                if (field.type === "image") {
                  return (
                    <ImageInput
                      key={field.key}
                      label={field.label}
                      value={val}
                      onChange={(url) => setValue(field.key, url)}
                    />
                  );
                }

                if (field.type === "json-array") {
                  let items: Record<string, string>[] = [];
                  try { items = val ? JSON.parse(val) : []; } catch { items = []; }
                  return (
                    <ArrayEditor
                      key={field.key}
                      label={field.label}
                      items={items}
                      itemFields={field.itemFields ?? []}
                      onChange={(updated) => setValue(field.key, JSON.stringify(updated))}
                    />
                  );
                }

                return (
                  <div key={field.key}>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-2">
                      {field.label}
                    </label>
                    {field.type === "textarea" ? (
                      <textarea
                        value={val}
                        onChange={(e) => setValue(field.key, e.target.value)}
                        placeholder={field.placeholder}
                        rows={3}
                        className="w-full border border-black/[0.1] rounded-lg px-3 py-2.5 text-sm resize-none focus:outline-none focus:border-[#b08a5a] focus:ring-1 focus:ring-[#b08a5a]/20 transition-colors"
                      />
                    ) : (
                      <input
                        type={field.type === "url" ? "url" : "text"}
                        value={val}
                        onChange={(e) => setValue(field.key, e.target.value)}
                        placeholder={field.placeholder}
                        className="w-full border border-black/[0.1] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#b08a5a] focus:ring-1 focus:ring-[#b08a5a]/20 transition-colors"
                      />
                    )}
                  </div>
                );
              })}
            </section>
          ))}

          {error && <p className="text-sm text-red-500 bg-red-50 border border-red-100 rounded-lg px-4 py-3">{error}</p>}

          <div className="flex items-center gap-3 sticky bottom-6">
            <button type="submit" disabled={saving}
              className={`flex items-center gap-2 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors shadow-lg ${
                saved ? "bg-emerald-500 hover:bg-emerald-600" : "bg-[#b08a5a] hover:bg-[#9a7848]"
              } disabled:opacity-50`}>
              {saving ? <Loader2 size={15} className="animate-spin" /> : saved ? <Check size={15} /> : <Save size={15} />}
              {saving ? "Saving…" : saved ? "Saved!" : "Save All Changes"}
            </button>
            <Link href="/admin/pages"
              className="px-5 py-2.5 rounded-lg border border-black/[0.1] bg-white text-sm font-medium text-[#6b7280] hover:text-[#1a1a1a] transition-colors">
              Cancel
            </Link>
          </div>
        </form>
      )}
    </div>
  );
}
