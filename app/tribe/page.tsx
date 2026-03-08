import PageHeader from "@/components/layout/PageHeader";
import StatCard from "@/components/ui/StatCard";
import { Music, Heart, Users, Star, Zap, MessageCircle, Play, TrendingUp, Plus, Globe } from "lucide-react";

const creators = [
  { id: "CR-001", name: "Maya Chen", handle: "@mayabeats", genre: "Electronic / Ambient", gear: "Behringer X32, Klark Teknik", fans: 284920, streams: "12.4M", revenue: "€8,420", badge: "Verified Creator", country: "🇩🇪", joined: "2023-01-15", activity: "Active" },
  { id: "CR-002", name: "Marcus Webb", handle: "@marcusdrums", genre: "Jazz / Fusion", gear: "MIDAS M32, TC Electronic", fans: 142840, streams: "6.8M", revenue: "€4,180", badge: "Rising Star", country: "🇬🇧", joined: "2023-06-22", activity: "Active" },
  { id: "CR-003", name: "Sofia Montero", handle: "@sofiasound", genre: "Latin Pop / R&B", gear: "TC Helicon VoiceLive, Behringer", fans: 891240, streams: "48.2M", revenue: "€28,400", badge: "Elite Creator", country: "🇪🇸", joined: "2022-09-01", activity: "Active" },
  { id: "CR-004", name: "Kai Nakamura", handle: "@kaisynth", genre: "Ambient / Modular", gear: "Klark Teknik, Behringer Poly D", fans: 48420, streams: "2.1M", revenue: "€1,240", badge: "New Creator", country: "🇯🇵", joined: "2024-02-10", activity: "Active" },
  { id: "CR-005", name: "Amara Okafor", handle: "@amaravoice", genre: "Afrobeats / Gospel", gear: "TC Helicon Go Live, Behringer", fans: 412840, streams: "22.8M", revenue: "€14,280", badge: "Verified Creator", country: "🇳🇬", joined: "2023-03-28", activity: "Active" },
];

const drops = [
  { title: "Resonance EP", creator: "Maya Chen", type: "Music Drop", fans: 12840, status: "Live", date: "Mar 1, 2026", gear: "X32 + Klark Teknik" },
  { title: "Jazz Sessions Vol. 3", creator: "Marcus Webb", type: "Video Series", fans: 8420, status: "Live", date: "Feb 28, 2026", gear: "MIDAS M32" },
  { title: "Sofia's Voice Workshop", creator: "Sofia Montero", type: "Masterclass", fans: 42840, status: "Live", date: "Feb 25, 2026", gear: "TC Helicon VoiceLive" },
  { title: "Modular Journeys", creator: "Kai Nakamura", type: "Live Stream", fans: 2840, status: "Scheduled", date: "Mar 8, 2026", gear: "Behringer Poly D" },
];

const badgeColor: Record<string, string> = {
  "Elite Creator": "bg-[#0f172a] text-white border-[#334155]",
  "Verified Creator": "bg-[#DBEAFE] text-[#1E40AF] border-[#93C5FD]",
  "Rising Star": "bg-[#D1FAE5] text-[#065F46] border-[#6EE7B7]",
  "New Creator": "bg-[#f8fafc] text-[#64748b] border-[#e2e8f0]",
};

const dropStatusColor: Record<string, string> = {
  Live: "bg-[#D1FAE5] text-[#059669] border-[#6EE7B7]",
  Scheduled: "bg-[#DBEAFE] text-[#2563EB] border-[#93C5FD]",
};

export default function TribePlatformPage() {
  return (
    <div>
      <PageHeader title="Tribe Platform" subtitle="Creator-to-Fan ecosystem — Empower creators, connect fans, grow together">
        <button className="flex items-center gap-2 px-4 py-2 bg-[#E7000B] text-white text-sm font-medium rounded-full hover:bg-[#CF000A] transition-colors">
          <Plus size={14} />
          Invite Creator
        </button>
      </PageHeader>
      <div className="p-8 space-y-6">

        {/* Welcome Banner - Human-centric tone */}
        <div className="bg-gradient-to-r from-[#0f172a] to-[#1e293b] rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#E7000B]/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-3">
              <Heart size={16} className="text-[#E7000B]" />
              <span className="text-xs font-semibold text-[#E7000B] uppercase tracking-wider">Creator-to-Fan 4.5</span>
            </div>
            <h2 className="text-2xl font-semibold mb-2">We empower creators to build, connect, and grow.</h2>
            <p className="text-slate-400 text-sm max-w-2xl leading-relaxed">
              The Tribe Platform connects 284,192 creators directly to their fans — with Empower Tribe gear at the center. 
              Every stream, every drop, every session. Together.
            </p>
            <div className="flex items-center gap-6 mt-6">
              <div>
                <p className="text-2xl font-bold">284K</p>
                <p className="text-xs text-slate-400 mt-0.5">Active Creators</p>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <p className="text-2xl font-bold">4.8M</p>
                <p className="text-xs text-slate-400 mt-0.5">Connected Fans</p>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <p className="text-2xl font-bold">89M</p>
                <p className="text-xs text-slate-400 mt-0.5">Streams This Month</p>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <p className="text-2xl font-bold">€84K</p>
                <p className="text-xs text-slate-400 mt-0.5">Creator Revenue Today</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Active Creators" value="284,192" change="+8,240 this week" changeType="up" icon={Music} />
          <StatCard label="Total Fans" value="4.8M" change="18% growth MoM" changeType="up" icon={Heart} iconColor="#E7000B" iconBg="#FFF1F2" />
          <StatCard label="Streams Today" value="2.9M" change="↑ 22% vs yesterday" changeType="up" icon={Play} iconColor="#7C3AED" iconBg="#F5F3FF" />
          <StatCard label="Creator Revenue MTD" value="€2.1M" change="Avg €7.40 per creator" changeType="up" icon={TrendingUp} iconColor="#059669" iconBg="#D1FAE5" />
        </div>

        {/* Creators Table */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#e2e8f0] flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#0f172a]">Top Creators</h2>
              <p className="text-xs text-[#64748b] mt-0.5">Real artists. Real gear. Real impact. ✨</p>
            </div>
            <button className="flex items-center gap-2 px-3 py-1.5 text-xs text-[#E7000B] border border-[#FECDD3] bg-[#FFF1F2] rounded-full font-medium hover:bg-[#FECDD3] transition-colors">
              <Globe size={12} /> View All Creators
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e2e8f0] bg-[#f8fafc]">
                  {["Creator", "Genre", "Gear", "Fans", "Streams", "Revenue", "Badge", "Activity"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-[#64748b] px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {creators.map((c) => (
                  <tr key={c.id} className="border-b border-[#f1f5f9] hover:bg-[#fafafa] cursor-pointer transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-[#E7000B] to-[#7C3AED] rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                          {c.name.split(" ").map(n => n[0]).join("")}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[#0f172a]">{c.country} {c.name}</p>
                          <p className="text-[10px] text-[#94a3b8]">{c.handle}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{c.genre}</td>
                    <td className="px-4 py-3 text-xs text-[#334155]">{c.gear}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-[#0f172a]">{(c.fans / 1000).toFixed(0)}K</td>
                    <td className="px-4 py-3 text-xs font-medium text-[#E7000B]">{c.streams}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-[#059669]">{c.revenue}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${badgeColor[c.badge]}`}>{c.badge}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-1.5 text-[10px] text-emerald-600 font-medium">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                        Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live Drops */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#e2e8f0]">
            <h2 className="text-base font-semibold text-[#0f172a]">Live Drops & Content</h2>
            <p className="text-xs text-[#64748b] mt-0.5">What our creators are sharing with their fans right now 💚</p>
          </div>
          <div className="grid grid-cols-2 gap-px bg-[#e2e8f0]">
            {drops.map((d) => (
              <div key={d.title} className="bg-white p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#FFF1F2] rounded-lg flex items-center justify-center">
                      <Play size={14} className="text-[#E7000B]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#0f172a]">{d.title}</p>
                      <p className="text-xs text-[#64748b]">{d.creator}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${dropStatusColor[d.status]}`}>{d.status}</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-[#64748b]">
                  <span className="flex items-center gap-1"><Heart size={10} className="text-[#E7000B]" /> {(d.fans / 1000).toFixed(1)}K fans</span>
                  <span>{d.type}</span>
                  <span>{d.date}</span>
                </div>
                <div className="mt-3 px-3 py-2 bg-[#f8fafc] rounded-lg border border-[#e2e8f0]">
                  <p className="text-[10px] text-[#64748b]">🎛️ Gear: <span className="font-medium text-[#334155]">{d.gear}</span></p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
