"use client";

import { Plus, Trash2, GripVertical } from "lucide-react";
import { ImageInput } from "./ImageInput";

type FieldDef = {
  key: string;
  label: string;
  type: "text" | "textarea" | "image" | "url";
  placeholder?: string;
};

type Props = {
  label: string;
  items: Record<string, string>[];
  onChange: (items: Record<string, string>[]) => void;
  itemFields: FieldDef[];
};

export function ArrayEditor({ label, items, onChange, itemFields }: Props) {
  function addItem() {
    const blank: Record<string, string> = {};
    itemFields.forEach((f) => { blank[f.key] = ""; });
    onChange([...items, blank]);
  }

  function removeItem(idx: number) {
    onChange(items.filter((_, i) => i !== idx));
  }

  function updateItem(idx: number, key: string, value: string) {
    const updated = items.map((item, i) => (i === idx ? { ...item, [key]: value } : item));
    onChange(updated);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#6b7280]">{label}</label>
        <button
          type="button"
          onClick={addItem}
          className="flex items-center gap-1.5 text-xs font-medium text-[#b08a5a] hover:text-[#9a7848] transition-colors"
        >
          <Plus size={13} /> Add Item
        </button>
      </div>

      <div className="space-y-3">
        {items.map((item, idx) => (
          <div key={idx} className="bg-[#fafaf9] border border-black/[0.08] rounded-xl p-4 group relative">
            <div className="flex items-start gap-3">
              <GripVertical size={14} className="text-[#d1d5db] mt-1 shrink-0" />
              <div className="flex-1 space-y-3">
                {itemFields.map((field) => (
                  <div key={field.key}>
                    <label className="block text-[11px] font-semibold text-[#9ca3af] mb-1 uppercase tracking-wider">
                      {field.label}
                    </label>
                    {field.type === "image" ? (
                      <ImageInput
                        value={item[field.key] ?? ""}
                        onChange={(val) => updateItem(idx, field.key, val)}
                      />
                    ) : field.type === "textarea" ? (
                      <textarea
                        value={item[field.key] ?? ""}
                        onChange={(e) => updateItem(idx, field.key, e.target.value)}
                        placeholder={field.placeholder}
                        rows={2}
                        className="w-full border border-black/[0.1] rounded-lg px-3 py-2 text-sm text-[#1a1a1a] resize-none focus:outline-none focus:border-[#b08a5a] focus:ring-1 focus:ring-[#b08a5a]/20 transition-colors"
                      />
                    ) : (
                      <input
                        type={field.type === "url" ? "url" : "text"}
                        value={item[field.key] ?? ""}
                        onChange={(e) => updateItem(idx, field.key, e.target.value)}
                        placeholder={field.placeholder}
                        className="w-full border border-black/[0.1] rounded-lg px-3 py-2 text-sm text-[#1a1a1a] focus:outline-none focus:border-[#b08a5a] focus:ring-1 focus:ring-[#b08a5a]/20 transition-colors"
                      />
                    )}
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => removeItem(idx)}
                className="shrink-0 mt-0.5 text-[#d1d5db] hover:text-red-500 transition-colors"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}

        {items.length === 0 && (
          <div className="border-2 border-dashed border-black/[0.06] rounded-xl py-8 text-center">
            <p className="text-sm text-[#9ca3af]">No items yet</p>
            <button type="button" onClick={addItem}
              className="mt-2 text-xs text-[#b08a5a] hover:underline">
              Add the first item
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
