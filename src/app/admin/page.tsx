import Link from "next/link";
import { prisma } from "@/lib/db";
import { Newspaper, MapPin, Users, ArrowRight, TrendingUp } from "lucide-react";

async function getStats() {
  try {
    const [newsCount, stationCount, totalFarmers] = await Promise.all([
      prisma.newsItem.count(),
      prisma.station.count(),
      prisma.station.aggregate({ _sum: { farmers: true } }),
    ]);
    return {
      news: newsCount,
      stations: stationCount,
      farmers: totalFarmers._sum.farmers ?? 0,
    };
  } catch {
    return { news: 0, stations: 0, farmers: 0 };
  }
}

export default async function AdminDashboard() {
  const stats = await getStats();

  const cards = [
    { label: "News Articles", value: stats.news, icon: Newspaper, href: "/admin/news", color: "#3b82f6" },
    { label: "Washing Stations", value: stats.stations, icon: MapPin, href: "/admin/stations", color: "#b08a5a" },
    { label: "Partner Farmers", value: stats.farmers.toLocaleString(), icon: Users, href: "/admin/stations", color: "#10b981" },
  ];

  const quickLinks = [
    { label: "Add News Article", href: "/admin/news/new", icon: Newspaper },
    { label: "Edit Homepage", href: "/admin/pages/home", icon: TrendingUp },
    { label: "Edit Stations", href: "/admin/stations", icon: MapPin },
    { label: "Edit About Page", href: "/admin/pages/about", icon: ArrowRight },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#1a1a1a]">Dashboard</h1>
        <p className="mt-1 text-sm text-[#6b7280]">Overview of your website content</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
        {cards.map((card) => (
          <Link key={card.label} href={card.href}
            className="bg-white rounded-xl border border-black/[0.06] p-6 hover:shadow-md transition-shadow group">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6b7280]">{card.label}</p>
                <p className="mt-2 text-3xl font-bold text-[#1a1a1a]">{card.value}</p>
              </div>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${card.color}15` }}>
                <card.icon size={20} style={{ color: card.color }} />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-1 text-xs font-medium text-[#6b7280] group-hover:text-[#b08a5a] transition-colors">
              Manage <ArrowRight size={12} />
            </div>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div className="bg-white rounded-xl border border-black/[0.06] p-6">
        <h2 className="text-sm font-bold text-[#1a1a1a] mb-5">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {quickLinks.map((link) => (
            <Link key={link.label} href={link.href}
              className="flex items-center gap-3 p-4 rounded-lg border border-black/[0.06] hover:border-[#b08a5a]/40 hover:bg-[#b08a5a]/[0.03] transition-all group">
              <link.icon size={16} className="text-[#b08a5a] shrink-0" />
              <span className="text-sm font-medium text-[#374151] group-hover:text-[#1a1a1a]">{link.label}</span>
              <ArrowRight size={13} className="ml-auto text-[#d1d5db] group-hover:text-[#b08a5a] transition-colors" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
