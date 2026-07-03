"use client";

import { useState, FormEvent } from "react";
import { Save, Loader2, Check, Lock } from "lucide-react";

export default function SettingsPage() {
  const [form, setForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (form.newPassword !== form.confirmPassword) { setError("New passwords do not match"); return; }
    if (form.newPassword.length < 8) { setError("New password must be at least 8 characters"); return; }

    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword: form.currentPassword, newPassword: form.newPassword }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error ?? "Failed to update password"); return; }
      setSaved(true);
      setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setTimeout(() => setSaved(false), 3000);
    } catch {
      setError("Network error");
    } finally {
      setSaving(false);
    }
  }

  const inputClass = "w-full border border-black/[0.1] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#b08a5a] focus:ring-1 focus:ring-[#b08a5a]/20 transition-colors";

  return (
    <div className="max-w-md">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#1a1a1a]">Settings</h1>
        <p className="mt-1 text-sm text-[#6b7280]">Manage your admin account</p>
      </div>

      <div className="bg-white rounded-xl border border-black/[0.06] p-6">
        <div className="flex items-center gap-2 mb-6">
          <Lock size={16} className="text-[#b08a5a]" />
          <h2 className="text-sm font-bold text-[#1a1a1a]">Change Password</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-2">Current Password</label>
            <input type="password" value={form.currentPassword}
              onChange={(e) => setForm((f) => ({ ...f, currentPassword: e.target.value }))}
              required className={inputClass} />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-2">New Password</label>
            <input type="password" value={form.newPassword}
              onChange={(e) => setForm((f) => ({ ...f, newPassword: e.target.value }))}
              required minLength={8} className={inputClass} />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-2">Confirm New Password</label>
            <input type="password" value={form.confirmPassword}
              onChange={(e) => setForm((f) => ({ ...f, confirmPassword: e.target.value }))}
              required className={inputClass} />
          </div>

          {error && <p className="text-sm text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2.5">{error}</p>}
          {saved && <p className="text-sm text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2.5">Password updated successfully!</p>}

          <button type="submit" disabled={saving}
            className={`flex items-center gap-2 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors ${saved ? "bg-emerald-500" : "bg-[#b08a5a] hover:bg-[#9a7848]"} disabled:opacity-50`}>
            {saving ? <Loader2 size={15} className="animate-spin" /> : saved ? <Check size={15} /> : <Save size={15} />}
            {saving ? "Saving…" : saved ? "Saved!" : "Update Password"}
          </button>
        </form>
      </div>
    </div>
  );
}
