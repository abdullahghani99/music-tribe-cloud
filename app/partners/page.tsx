import PageHeader from "@/components/layout/PageHeader";
import StatCard from "@/components/ui/StatCard";
import { Handshake, Globe, TrendingUp, Award, Plus, MapPin, CheckCircle, Clock } from "lucide-react";

const partners = [
  { id: "PT-001", name: "SoundTech EU GmbH", tier: "Platinum", country: "Germany", region: "EMEA", revenue: "€2.4M", orders: 847, status: "Active", joinDate: "2019-03-14", brands: ["Behringer", "MIDAS", "TC Electronic"], contact: "Klaus Müller" },
  { id: "PT-002", name: "ProAudio UK Ltd", tier: "Gold", country: "United Kingdom", region: "EMEA", revenue: "€1.8M", orders: 612, status: "Active", joinDate: "2020-07-22", brands: ["Behringer", "Turbosound"], contact: "Emma Wilson" },
  { id: "PT-003", name: "Studio Masters LLC", tier: "Gold", country: "USA", region: "Americas", revenue: "€1.2M", orders: 421, status: "Active", joinDate: "2021-01-10", brands: ["MIDAS", "TC Helicon"], contact: "David Johnson" },
  { id: "PT-004", name: "Tokyo Sound KK", tier: "Silver", country: "Japan", region: "APAC", revenue: "€890K", orders: 298, status: "Active", joinDate: "2021-09-05", brands: ["Behringer", "Klark Teknik"], contact: "Yuki Tanaka" },
  { id: "PT-005", name: "BeatMakers SRL", tier: "Silver", country: "Italy", region: "EMEA", revenue: "€640K", orders: 218, status: "Review", joinDate: "2022-04-18", brands: ["TC Electronic", "Behringer"], contact: "Marco Ferrari" },
  { id: "PT-006", name: "Audio Plus Pty", tier: "Bronze", country: "Australia", region: "APAC", revenue: "€320K", orders: 124, status: "Active", joinDate: "2023-02-28", brands: ["Behringer"], contact: "Sarah O'Brien" },
];

const tierColor: Record<string, string> = {
  Platinum: "bg-slate-900 text-white border-slate-700",
  Gold: "bg-amber-50 text-amber-800 border-amber-300",
  Silver: "bg-slate-50 text-slate-700 border-slate-300",
  Bronze: "bg-orange-50 text-orange-700 border-orange-200",
};

const statusColor: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Review: "bg-amber-50 text-amber-700 border-amber-200",
  Inactive: "bg-slate-50 text-slate-600 border-slate-200",
};

export default function PartnersPage() {
  return (
    <div>
      <PageHeader title="Partner Portal" subtitle="Distributor network, tier management, and partner analytics">
        <button className="flex items-center gap-2 px-4 py-2 bg-[#E7000B] text-white text-sm font-medium rounded-full hover:bg-[#CF000A] transition-colors">
          <Plus size={14} />
          Onboard Partner
        </button>
      </PageHeader>
      <div className="p-8 space-y-6">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Active Partners" value="142" change="3 new this month" changeType="up" icon={Handshake} />
          <StatCard label="Partner Revenue MTD" value="€8.4M" change="+22% vs last month" changeType="up" icon={TrendingUp} />
          <StatCard label="Global Coverage" value="47 Countries" change="6 regions covered" changeType="neutral" icon={Globe} iconColor="#2563EB" iconBg="#DBEAFE" />
          <StatCard label="Platinum Partners" value="18" change="€2.1M avg revenue" changeType="neutral" icon={Award} iconColor="#E2B714" iconBg="#FEF3C7" />
        </div>

        {/* Region breakdown */}
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#e2e8f0] flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-[#0f172a]">Partner Network</h2>
                <p className="text-xs text-[#64748b] mt-0.5">142 distributors across 47 countries</p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#e2e8f0] bg-[#f8fafc]">
                    {["Partner", "Tier", "Region", "Revenue MTD", "Orders", "Brands", "Status"].map((h) => (
                      <th key={h} className="text-left text-xs font-semibold text-[#64748b] px-4 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {partners.map((p) => (
                    <tr key={p.id} className="border-b border-[#f1f5f9] hover:bg-[#fafafa] cursor-pointer transition-colors">
                      <td className="px-4 py-3">
                        <div>
                          <p className="text-xs font-semibold text-[#0f172a]">{p.name}</p>
                          <p className="text-[10px] text-[#94a3b8] flex items-center gap-1 mt-0.5">
                            <MapPin size={9} /> {p.country}
                          </p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${tierColor[p.tier]}`}>{p.tier}</span>
                      </td>
                      <td className="px-4 py-3 text-xs text-[#64748b]">{p.region}</td>
                      <td className="px-4 py-3 text-xs font-semibold text-[#0f172a]">{p.revenue}</td>
                      <td className="px-4 py-3 text-xs text-[#334155]">{p.orders}</td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {p.brands.slice(0, 2).map((b) => (
                            <span key={b} className="text-[9px] font-medium px-1.5 py-0.5 bg-[#f8fafc] border border-[#e2e8f0] rounded text-[#64748b]">{b}</span>
                          ))}
                          {p.brands.length > 2 && <span className="text-[9px] text-[#94a3b8]">+{p.brands.length - 2}</span>}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${statusColor[p.status]}`}>{p.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Tier Summary */}
          <div className="space-y-4">
            <div className="bg-white border border-[#e2e8f0] rounded-2xl p-6">
              <h2 className="text-base font-semibold text-[#0f172a] mb-4">Tier Distribution</h2>
              <div className="space-y-3">
                {[
                  { tier: "Platinum", count: 18, revenue: "€38.4M", pct: 45 },
                  { tier: "Gold", count: 42, revenue: "€28.2M", pct: 34 },
                  { tier: "Silver", count: 58, revenue: "€12.8M", pct: 15 },
                  { tier: "Bronze", count: 24, revenue: "€5.1M", pct: 6 },
                ].map((t) => (
                  <div key={t.tier}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-[#334155]">{t.tier} ({t.count})</span>
                      <span className="text-[#64748b]">{t.revenue}</span>
                    </div>
                    <div className="bg-[#f8fafc] rounded-full h-2">
                      <div className="h-2 rounded-full bg-[#E7000B]" style={{ width: `${t.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#e2e8f0] rounded-2xl p-6">
              <h2 className="text-sm font-semibold text-[#0f172a] mb-4">Pending Actions</h2>
              <div className="space-y-3">
                {[
                  { label: "Contract renewals due", count: 3, icon: Clock, color: "text-amber-600" },
                  { label: "New applications", count: 7, icon: Handshake, color: "text-blue-600" },
                  { label: "Tier upgrades ready", count: 2, icon: Award, color: "text-emerald-600" },
                ].map((a) => (
                  <div key={a.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <a.icon size={14} className={a.color} />
                      <span className="text-xs text-[#334155]">{a.label}</span>
                    </div>
                    <span className="text-xs font-bold text-[#0f172a]">{a.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
