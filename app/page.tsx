import PageHeader from "@/components/layout/PageHeader";
import StatCard from "@/components/ui/StatCard";
import {
  Users, ShoppingCart, TrendingUp, Zap, AlertCircle,
  Globe, Music, Package, Star, Activity,
} from "lucide-react";

const recentActivity = [
  { id: 1, type: "order",   msg: "New order #MT-29847 — Behringer X32",                   time: "2m ago",  status: "success" },
  { id: 2, type: "support", msg: "Support case #CS-4821 escalated — TC Helicon",           time: "8m ago",  status: "warning" },
  { id: 3, type: "agent",   msg: "AGT.ORCH completed demand forecast — MIDAS",             time: "15m ago", status: "info"    },
  { id: 4, type: "factory", msg: "Production line B exceeded 98% efficiency",              time: "22m ago", status: "success" },
  { id: 5, type: "partner", msg: "New partner onboarded — SoundTech EU",                   time: "1h ago",  status: "success" },
  { id: 6, type: "alert",   msg: "Firmware OTA deployed to 12,847 devices",                time: "2h ago",  status: "info"    },
];

const brands = [
  { name: "Behringer",    revenue: 24.2, growth: "+12%", units: "18,420",  color: "#E7000B" },
  { name: "MIDAS",        revenue: 8.1,  growth: "+8%",  units: "2,140",   color: "#0f172a" },
  { name: "TC Electronic",revenue: 5.9,  growth: "+15%", units: "4,820",   color: "#2563EB" },
  { name: "Turbosound",   revenue: 4.3,  growth: "+6%",  units: "1,920",   color: "#059669" },
  { name: "TC Helicon",   revenue: 3.8,  growth: "+21%", units: "3,100",   color: "#7C3AED" },
  { name: "Klark Teknik", revenue: 2.4,  growth: "+9%",  units: "980",     color: "#F59E0B" },
];

const agents = [
  { name: "AGT.ORCH", role: "Orchestrator",  tasks: 847,  successRate: 99.2, status: "Active" },
  { name: "AGT.CRM",  role: "Customer",      tasks: 412,  successRate: 98.7, status: "Active" },
  { name: "AGT.DEMA", role: "Demand",        tasks: 203,  successRate: 97.1, status: "Active" },
  { name: "AGT.GOVR", role: "Governance",    tasks: 91,   successRate: 100,  status: "Active" },
  { name: "AGT.FACT", role: "Factory",       tasks: 1204, successRate: 99.8, status: "Active" },
];

const healthLayers = [
  { label: "L1 Infrastructure", value: 99.9 },
  { label: "L2 Data Mesh",      value: 99.4 },
  { label: "L3 Integration",    value: 98.7 },
  { label: "L4 Intelligence",   value: 99.2 },
  { label: "L5 Applications",   value: 99.6 },
  { label: "L6 Experience",     value: 100  },
  { label: "L7 Governance",     value: 100  },
];

const statusColor: Record<string, string> = {
  success: "bg-emerald-500",
  warning: "bg-amber-400",
  info:    "bg-blue-500",
};

export default function DashboardPage() {
  return (
    <div>
      <PageHeader title="ME Dashboard" subtitle="Empower Tribe 4.5 — Platform Overview" />
      <div className="p-8 space-y-6">

        {/* ── Platform Status Banner ─────────────────────────────── */}
        <div
          className="rounded-2xl p-5 relative overflow-hidden fade-up"
          style={{
            background: [
              "radial-gradient(ellipse 70% 80% at 0% 50%, rgba(231,0,11,0.09) 0%, transparent 60%)",
              "linear-gradient(160deg, #0c1220 0%, #090d19 100%)",
            ].join(", "),
            boxShadow: "0 4px 24px rgba(9,13,25,0.18)",
          }}
        >
          <div className="flex items-center gap-0 flex-wrap">
            {/* Status pill */}
            <div className="flex items-center gap-2.5 pr-6 mr-6 border-r border-white/10">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-40" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <div>
                <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-[0.14em]">All Systems Nominal</p>
                <p className="text-[10px] text-slate-500 mt-0.5">Empower Tribe 4.5 · 7 Mar 2026</p>
              </div>
            </div>
            {/* Inline mega-stats */}
            {[
              { v: "€48.7M",  l: "Revenue MTD",    c: "#10B981" },
              { v: "2.4M",    l: "Devices Live",    c: "#60a5fa" },
              { v: "35",      l: "Active Agents",   c: "#E7000B" },
              { v: "99.1%",   l: "Fleet Uptime",    c: "#10B981" },
              { v: "18,847",  l: "AI Tasks Today",  c: "#a78bfa" },
            ].map((s) => (
              <div key={s.l} className="px-5 border-r border-white/10 last:border-0 py-0.5">
                <p className="text-lg font-bold leading-none" style={{ color: s.c }}>{s.v}</p>
                <p className="text-[9px] text-slate-500 mt-0.5 uppercase tracking-wide">{s.l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── KPI Row 1 ─────────────────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 fade-up-1">
          <StatCard label="Total Revenue MTD"    value="€48.7M"  change="12.4% vs last month"  changeType="up"      icon={TrendingUp} />
          <StatCard label="Active Creators"      value="284,192" change="8,240 new this week"   changeType="up"      icon={Music}   iconColor="#7C3AED" iconBg="#F5F3FF" />
          <StatCard label="Open Support Cases"   value="1,847"   change="14% resolved today"    changeType="down"    icon={AlertCircle} iconColor="#F59E0B" iconBg="#FEF3C7" />
          <StatCard label="Fleet Devices Online" value="2.4M"    change="99.1% uptime SLA"      changeType="up"      icon={Globe}   iconColor="#059669" iconBg="#D1FAE5" />
        </div>

        {/* ── KPI Row 2 ─────────────────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 fade-up-2">
          <StatCard label="Orders Today"         value="4,821"   change="vs 4,102 yesterday"    changeType="up"      icon={ShoppingCart} />
          <StatCard label="Partner Transactions" value="€3.2M"   change="142 active partners"   changeType="up"      icon={Users}   iconColor="#2563EB" iconBg="#DBEAFE" />
          <StatCard label="Units Produced Today" value="6,204"   change="Factory A+B combined"  changeType="neutral" icon={Package} iconColor="#334155" iconBg="#f1f5f9" />
          <StatCard label="AI Tasks Completed"   value="18,847"  change="35 agents active"      changeType="up"      icon={Zap}     iconColor="#E7000B" iconBg="#FFF1F2" />
        </div>

        {/* ── Brand Performance + Activity Feed ─────────────────── */}
        <div className="grid grid-cols-3 gap-6 fade-up-3">

          {/* Brand Performance */}
          <div className="col-span-2 bg-white border border-[#e2e8f0] rounded-2xl p-6 card-hover" style={{ boxShadow: "0 1px 4px rgba(15,23,42,0.05)" }}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-sm font-semibold text-[#0f172a] tracking-tight">Brand Performance</h2>
                <p className="text-[11px] text-[#94a3b8] mt-0.5 uppercase tracking-wide">Revenue MTD · All Product MEs</p>
              </div>
              <span className="text-[10px] font-semibold bg-[#DBEAFE] text-[#2563EB] border border-[#93C5FD]/60 px-3 py-1 rounded-full">
                10 Brands Active
              </span>
            </div>
            <div className="space-y-4">
              {brands.map((b) => (
                <div key={b.name} className="group">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: b.color }}
                      />
                      <span className="text-xs font-semibold text-[#334155]">{b.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-[#94a3b8]">{b.units} units</span>
                      <span className="text-[10px] font-bold text-emerald-600">{b.growth}</span>
                      <span className="text-sm font-semibold text-[#0f172a] w-16 text-right">
                        €{b.revenue}M
                      </span>
                    </div>
                  </div>
                  <div className="h-2.5 bg-[#f8fafc] rounded-full overflow-hidden border border-[#f1f5f9]">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${(b.revenue / 24.2) * 100}%`,
                        background: `linear-gradient(90deg, ${b.color} 0%, ${b.color}bb 100%)`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Live Activity Feed — timeline style */}
          <div className="bg-white border border-[#e2e8f0] rounded-2xl p-6 card-hover" style={{ boxShadow: "0 1px 4px rgba(15,23,42,0.05)" }}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-sm font-semibold text-[#0f172a] tracking-tight">Live Activity</h2>
              <span className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 uppercase tracking-wide">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                Live
              </span>
            </div>
            {/* Timeline */}
            <div className="relative">
              <div className="absolute left-[4px] top-2 bottom-2 w-px bg-gradient-to-b from-[#e2e8f0] via-[#e2e8f0] to-transparent" />
              <div className="space-y-4">
                {recentActivity.map((item) => (
                  <div key={item.id} className="relative flex items-start gap-3.5 pl-1">
                    <div
                      className={`w-2 h-2 rounded-full mt-1 flex-shrink-0 ring-[3px] ring-white z-10 relative ${statusColor[item.status]}`}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] text-[#334155] leading-relaxed">{item.msg}</p>
                      <p className="text-[9px] text-[#94a3b8] mt-0.5 font-medium uppercase tracking-wide">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── AI Agents + Platform Health ───────────────────────── */}
        <div className="grid grid-cols-3 gap-6 fade-up-4">

          {/* AI Intelligence Command Center */}
          <div
            className="col-span-2 rounded-2xl p-6 relative overflow-hidden"
            style={{
              background: [
                "radial-gradient(ellipse 90% 60% at 100% 0%, rgba(124,58,237,0.06) 0%, transparent 55%)",
                "radial-gradient(ellipse 60% 40% at 0% 100%, rgba(231,0,11,0.06) 0%, transparent 55%)",
                "linear-gradient(160deg, #0c1220 0%, #090d19 100%)",
              ].join(", "),
              boxShadow: "0 4px 24px rgba(9,13,25,0.18)",
            }}
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-sm font-semibold text-white tracking-tight">L4 Intelligence — Agent Status</h2>
                <p className="text-[11px] text-slate-500 mt-0.5">35 agents · 53 subdivisions · AGT.ORCH orchestrator</p>
              </div>
              <span className="text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full uppercase tracking-wide">
                All Nominal
              </span>
            </div>
            <div className="grid grid-cols-5 gap-3">
              {agents.map((a) => (
                <div
                  key={a.name}
                  className="bg-white/[0.04] border border-white/[0.07] rounded-xl p-3 relative overflow-hidden group card-hover"
                  style={{ transition: "background 0.2s ease, border-color 0.2s ease, transform 0.22s ease, box-shadow 0.22s ease" }}
                >
                  {/* Top accent */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#E7000B]/60 to-[#E7000B]/10 rounded-t-xl" />
                  <div className="flex items-center justify-between mb-2">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="live-dot absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                    </span>
                    <span className="text-[9px] font-bold text-emerald-500">{a.successRate}%</span>
                  </div>
                  <p className="text-[11px] font-bold text-white">{a.name}</p>
                  <p className="text-[9px] text-slate-500 mt-0.5">{a.role}</p>
                  {/* Mini task bar */}
                  <div className="mt-2.5 h-0.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#E7000B]/70 to-[#E7000B]/30"
                      style={{ width: `${Math.min((a.tasks / 1204) * 100, 100)}%` }}
                    />
                  </div>
                  <p className="text-[9px] text-slate-600 mt-1">{a.tasks.toLocaleString()} tasks</p>
                </div>
              ))}
            </div>
          </div>

          {/* Platform Health */}
          <div
            className="rounded-2xl p-6 relative overflow-hidden"
            style={{
              background: [
                "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(16,185,129,0.06) 0%, transparent 60%)",
                "linear-gradient(160deg, #0c1220 0%, #090d19 100%)",
              ].join(", "),
              boxShadow: "0 4px 24px rgba(9,13,25,0.18)",
            }}
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-sm font-semibold text-white tracking-tight">Platform Health</h2>
              <Activity size={14} className="text-slate-600" />
            </div>
            <div className="space-y-3.5">
              {healthLayers.map((item) => {
                const isWarn = item.value < 99;
                const barColor = isWarn ? "#d97706" : "#10B981";
                return (
                  <div key={item.label}>
                    <div className="flex justify-between items-baseline mb-1.5">
                      <span className="text-[10px] text-slate-400 font-medium">{item.label}</span>
                      <span
                        className="text-[11px] font-bold tabular-nums"
                        style={{ color: barColor }}
                      >
                        {item.value}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-white/[0.07] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${item.value}%`,
                          background: isWarn
                            ? "linear-gradient(90deg, #d97706 0%, #fbbf24 100%)"
                            : "linear-gradient(90deg, #059669 0%, #34d399 100%)",
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            {/* Footer summary */}
            <div className="mt-5 pt-4 border-t border-white/[0.07] flex items-center justify-between">
              <span className="text-[9px] text-slate-500 uppercase tracking-widest">Avg Uptime</span>
              <span className="text-sm font-bold text-emerald-400">99.5%</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
