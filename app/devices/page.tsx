import PageHeader from "@/components/layout/PageHeader";
import StatCard from "@/components/ui/StatCard";
import { Cpu, Wifi, WifiOff, AlertTriangle, RefreshCw, Shield, Globe, Activity, Filter, Plus } from "lucide-react";

const devices = [
  { id: "MT-X32-CN-00284", name: "Behringer X32", type: "Digital Mixer", firmware: "4.06", location: "Studio One, Berlin", owner: "Maya Chen", status: "Online", signal: 98, lastSeen: "Live", autonomy: "L2", twin: true, alerts: 0 },
  { id: "MT-M32-JP-00847", name: "MIDAS M32", type: "Live Console", firmware: "3.18", location: "Akihabara Live House, Tokyo", owner: "Kai Tanaka", status: "Online", signal: 94, lastSeen: "Live", autonomy: "L3", twin: true, alerts: 0 },
  { id: "MT-VL3X-UK-02841", name: "TC Helicon VoiceLive 3", type: "Vocal Processor", firmware: "1.20", location: "Brixton Academy, London", owner: "Emma Wilson", status: "Online", signal: 87, lastSeen: "2m ago", autonomy: "L2", twin: true, alerts: 1 },
  { id: "MT-MILAN15-DE-01204", name: "Turbosound Milan M15", type: "PA Speaker", firmware: "2.04", location: "Backstage Warehouse, Munich", owner: "Klaus Müller", status: "Offline", signal: 0, lastSeen: "14h ago", autonomy: "L1", twin: false, alerts: 2 },
  { id: "MT-BG250-US-04821", name: "TC Electronic BG250", type: "Bass Amp", firmware: "1.12", location: "Brooklyn Studio, NYC", owner: "David Johnson", status: "Online", signal: 91, lastSeen: "Live", autonomy: "L2", twin: true, alerts: 0 },
  { id: "MT-POLYSYNTH-JP-00284", name: "Behringer Poly D", type: "Synthesizer", firmware: "1.04", location: "Sound Lab Osaka", owner: "Yuki Nakamura", status: "Maintenance", signal: 45, lastSeen: "1h ago", autonomy: "L1", twin: true, alerts: 3 },
  { id: "MT-X-AIR18-AU-00921", name: "Behringer X-Air XR18", type: "Digital Mixer", firmware: "1.17", location: "Sydney Opera Bar", owner: "Sarah O'Brien", status: "Online", signal: 96, lastSeen: "Live", autonomy: "L3", twin: true, alerts: 0 },
  { id: "MT-KT-DN370-IT-01847", name: "Klark Teknik KT-DN370", type: "31-Band EQ", firmware: "2.01", location: "Studio Napoli", owner: "Marco Ferrari", status: "Online", signal: 82, lastSeen: "8m ago", autonomy: "L2", twin: false, alerts: 0 },
];

const statusConfig: Record<string, { dot: string; badge: string }> = {
  Online: { dot: "bg-emerald-500 animate-pulse", badge: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  Offline: { dot: "bg-slate-300", badge: "bg-slate-50 text-slate-600 border-slate-200" },
  Maintenance: { dot: "bg-amber-400 animate-pulse", badge: "bg-amber-50 text-amber-700 border-amber-200" },
};

const autonomyConfig: Record<string, string> = {
  "L1": "bg-slate-100 text-slate-600 border-slate-200",
  "L2": "bg-blue-50 text-blue-700 border-blue-200",
  "L3": "bg-purple-50 text-purple-700 border-purple-200",
  "L4": "bg-[#FFF1F2] text-[#E7000B] border-[#FECDD3]",
  "L5": "bg-[#0f172a] text-white border-[#334155]",
};

export default function DevicesPage() {
  return (
    <div>
      <PageHeader title="Device Registry" subtitle="2.4M connected Music Tribe devices — global registry powered by AWS IoT Core">
        <button className="flex items-center gap-2 px-4 py-2 bg-[#E7000B] text-white text-sm font-medium rounded-full hover:bg-[#CF000A] transition-colors">
          <Plus size={14} />
          Register Device
        </button>
      </PageHeader>
      <div className="p-8 space-y-6">

        {/* AWS IoT Banner */}
        <div className="bg-[#0f172a] rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#E7000B]/5 to-blue-900/20" />
          <div className="relative grid grid-cols-5 gap-6 items-center">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-2">
                <Wifi size={14} className="text-[#E7000B]" />
                <span className="text-xs font-semibold text-[#E7000B] uppercase tracking-wider">AWS IoT Core · Industry 4.5</span>
              </div>
              <h2 className="text-lg font-semibold text-white mb-1">Every device. One platform.</h2>
              <p className="text-sm text-slate-400">From factory floor to artist studio — all Music Tribe connected products unified under a single device intelligence layer. Autonomous. Auditable. Always learning.</p>
            </div>
            {[
              { label: "Devices Online", value: "2,381,847", sub: "99.1% fleet uptime" },
              { label: "Telemetry Events/s", value: "847K", sub: "Kinesis ingestion" },
              { label: "Countries Active", value: "94", sub: "Global coverage" },
              { label: "Autonomy Level", value: "L2 → L3", sub: "In migration" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-xl font-bold text-white">{s.value}</p>
                <p className="text-xs text-slate-400 mt-0.5">{s.label}</p>
                <p className="text-[10px] text-slate-600 mt-0.5">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Total Connected" value="2.4M" change="+47K this week" changeType="up" icon={Cpu} />
          <StatCard label="Online Now" value="2,381,847" change="99.1% uptime SLA" changeType="up" icon={Wifi} iconColor="#059669" iconBg="#D1FAE5" />
          <StatCard label="Offline / Alert" value="22,153" change="Needs attention" changeType="down" icon={AlertTriangle} iconColor="#F59E0B" iconBg="#FEF3C7" />
          <StatCard label="Firmware Current" value="94.2%" change="137K need update" changeType="neutral" icon={RefreshCw} iconColor="#2563EB" iconBg="#DBEAFE" />
        </div>

        {/* Device Table */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#e2e8f0] flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#0f172a]">Connected Devices</h2>
              <p className="text-xs text-[#64748b] mt-0.5">Real-time registry — AWS IoT Core device shadow sync</p>
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#64748b] border border-[#e2e8f0] rounded-lg hover:bg-[#f8fafc]">
                <Filter size={12} /> Filter
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#64748b] border border-[#e2e8f0] rounded-lg hover:bg-[#f8fafc]">
                <Globe size={12} /> All Regions
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e2e8f0] bg-[#f8fafc]">
                  {["Device ID", "Product", "Type", "Firmware", "Location", "Owner", "Signal", "Autonomy", "Digital Twin", "Status"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-[#64748b] px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {devices.map((d) => (
                  <tr key={d.id} className="border-b border-[#f1f5f9] hover:bg-[#fafafa] cursor-pointer transition-colors">
                    <td className="px-4 py-3 text-[10px] font-mono text-[#E7000B] font-semibold">{d.id}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-[#0f172a]">{d.name}</td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{d.type}</td>
                    <td className="px-4 py-3 text-xs font-mono text-[#334155]">v{d.firmware}</td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{d.location}</td>
                    <td className="px-4 py-3 text-xs text-[#334155]">{d.owner}</td>
                    <td className="px-4 py-3">
                      {d.status === "Online" ? (
                        <div className="flex items-center gap-1.5">
                          <div className="w-12 bg-[#f8fafc] rounded-full h-1.5">
                            <div className="h-1.5 rounded-full bg-emerald-500" style={{ width: `${d.signal}%` }} />
                          </div>
                          <span className="text-[10px] text-emerald-600 font-medium">{d.signal}%</span>
                        </div>
                      ) : <span className="text-[10px] text-[#94a3b8]">—</span>}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${autonomyConfig[d.autonomy]}`}>{d.autonomy}</span>
                    </td>
                    <td className="px-4 py-3">
                      {d.twin ? (
                        <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />Active
                        </span>
                      ) : <span className="text-[10px] text-[#94a3b8]">None</span>}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-2 h-2 rounded-full ${statusConfig[d.status].dot}`} />
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${statusConfig[d.status].badge}`}>{d.status}</span>
                        {d.alerts > 0 && <span className="text-[10px] font-bold text-rose-600 bg-rose-50 border border-rose-200 px-1.5 py-0.5 rounded-full">{d.alerts}</span>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Autonomy Levels */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl p-6">
          <h2 className="text-base font-semibold text-[#0f172a] mb-5">Autonomy Roadmap — 5 Levels</h2>
          <div className="grid grid-cols-5 gap-4">
            {[
              { level: "L1", title: "Connected Monitoring", desc: "Device reports telemetry. Human makes all decisions.", devices: "1.2M", color: "#64748b", bg: "#f8fafc" },
              { level: "L2", title: "Recommended Actions", desc: "Health Agent suggests actions. Human approves.", devices: "980K", color: "#2563EB", bg: "#DBEAFE" },
              { level: "L3", title: "Assisted Automation", desc: "Firmware Agent auto-updates. Compliance Agent enforces.", devices: "184K", color: "#7C3AED", bg: "#F5F3FF" },
              { level: "L4", title: "Predictive Ecosystem", desc: "Predictive maintenance. Fleet self-optimizes.", devices: "18K", color: "#F59E0B", bg: "#FEF3C7" },
              { level: "L5", title: "Fully Autonomous", desc: "No human input required. Self-healing platform.", devices: "Target 2028", color: "#E7000B", bg: "#FFF1F2" },
            ].map((l, i) => (
              <div key={l.level} className="rounded-xl p-4 border" style={{ backgroundColor: l.bg, borderColor: l.color + "30" }}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold" style={{ color: l.color }}>{l.level}</span>
                  {i < 3 && <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">Active</span>}
                </div>
                <p className="text-xs font-semibold text-[#0f172a] mb-1">{l.title}</p>
                <p className="text-[10px] text-[#64748b] leading-relaxed mb-2">{l.desc}</p>
                <p className="text-xs font-bold" style={{ color: l.color }}>{l.devices}</p>
                <p className="text-[10px] text-[#94a3b8]">devices</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
