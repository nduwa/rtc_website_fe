"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Pencil, Search } from "lucide-react";

type Station = {
  id: string;
  no: number;
  name: string;
  district: string;
  province: string;
  farmers: number;
  certified: boolean;
};

export default function AdminStationsPage() {
  const [stations, setStations] = useState<Station[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/admin/stations")
      .then((r) => r.json())
      .then(setStations)
      .finally(() => setLoading(false));
  }, []);

  const filtered = stations.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.district.toLowerCase().includes(search.toLowerCase()) ||
      s.province.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#1a1a1a]">Washing Stations</h1>
          <p className="mt-1 text-sm text-[#6b7280]">{stations.length} stations total</p>
        </div>
      </div>

      <div className="relative mb-5">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9ca3af]" />
        <input
          type="text"
          placeholder="Search by name or district…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-xs bg-white border border-black/[0.1] rounded-lg pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-[#b08a5a] transition-colors"
        />
      </div>

      <div className="bg-white rounded-xl border border-black/[0.06] overflow-hidden">
        {loading ? (
          <div className="py-20 text-center text-sm text-[#9ca3af]">Loading…</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-black/[0.06] bg-[#fafaf9]">
                <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#6b7280]">#</th>
                <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#6b7280]">Station</th>
                <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#6b7280] hidden md:table-cell">District</th>
                <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#6b7280] hidden lg:table-cell">Province</th>
                <th className="text-right px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#6b7280] hidden md:table-cell">Farmers</th>
                <th className="text-center px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#6b7280] hidden lg:table-cell">Certified</th>
                <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[#6b7280]">Edit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.04]">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-[#fafaf9] transition-colors">
                  <td className="px-5 py-3.5 text-[#9ca3af] font-mono text-xs">{s.no}</td>
                  <td className="px-5 py-3.5 font-medium text-[#1a1a1a]">{s.name}</td>
                  <td className="px-5 py-3.5 text-[#6b7280] hidden md:table-cell">{s.district}</td>
                  <td className="px-5 py-3.5 text-[#6b7280] hidden lg:table-cell">{s.province}</td>
                  <td className="px-5 py-3.5 text-right text-[#1a1a1a] font-semibold hidden md:table-cell">{s.farmers.toLocaleString()}</td>
                  <td className="px-5 py-3.5 text-center hidden lg:table-cell">
                    <span className={`inline-block w-2 h-2 rounded-full ${s.certified ? "bg-emerald-400" : "bg-[#d1d5db]"}`} />
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <Link href={`/admin/stations/${s.id}`}
                      className="p-1.5 rounded-lg text-[#6b7280] hover:text-[#b08a5a] hover:bg-[#b08a5a]/[0.08] transition-colors inline-flex">
                      <Pencil size={14} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
