import PageHeader from "@/components/layout/PageHeader";
import StatCard from "@/components/ui/StatCard";
import { Server, Shield, TrendingUp, AlertTriangle, CheckCircle, Plus } from "lucide-react";

const fleets = [
  { id: "FL-VENUE-001", name: "Frankfurt Arena Tour 2026", type: "Live Venue", devices: 247, online: 247, firmware: "Current", owner: "SoundTech EU GmbH", region: "EMEA", compliance: 100, health: 99, autonomy: "L3", alerts: 0 },
  { id: "FL-STUDIO-042", name: "Abbey Road Studio B", type: "Recording Studio", devices: 84, online: 84, firmware: "Current", owner: "Abbey Road Studios", region: "EMEA", compliance: 100, health: 100, autonomy: "L3", alerts: 0 },
  { id: "FL-VENUE-028", name: "Madison Square Garden Install", type: "Fixed Install", devices: 512, online: 498, firmware: "Mixed", owner: "MSG Live Events", region: "Americas", compliance: 97, health: 97, autonomy: "L2", alerts: 3 },
  { id: "FL-RENTAL-018", name: "Rental Pool — Japan", type: "Rental Fleet", devices: 1847, online: 1802, firmware: "Mixed", owner: "Tokyo Sound KK", region: "APAC", compliance: 94, health: 96, autonomy: "L2", alerts: 12 },
  { id: "FL-BROADCAST-004", name: "BBC Broadcast Infrastructure", type: "Broadcast", devices: 128, online: 128, firmware: "Current", owner: "BBC Studios", region: "EMEA", compliance: 100, health: 100, autonomy: "L4", alerts: 0 },
  { id: "FL-EDTECH-011", name: "SAE Institute Network", type: "Education", devices: 342, online: 318, firmware: "Mixed", owner: "SAE Institute", region: "Global", compliance: 88, health: 93, autonomy: "L1", alerts: 8 },
];

const agents = [
  { id: "AGT.HEALTH", name: "Health Agent", desc: "Continuous device health monitoring, anomaly detection", inputs: "Telemetry stream, temp, CPU, error logs", actions: "Alert, auto-restart, escalate to support", tasks: 284920 },
  { id: "AGT.FIRM", name: "Firmware Agent", desc: "Staged OTA deployment, rollback on failure", inputs: "Firmware registry, device capabilities, fleet policy", actions: "Stage rollout, deploy, rollback", tasks: 48200 },
  { id: "AGT.SUPP", name: "Support Agent", desc: "Device-aware diagnostics, auto case creation", inputs: "Health alerts, device shadow, error history", actions: "Create case, route to tier 2, suggest fix", tasks: 12840 },
  { id: "AGT.COMP", name: "Fleet Compliance Agent", desc: "Enforces fleet policy, firmware compliance, security posture", inputs: "Fleet policy, firmware versions, certificates", actions: "Flag non-compliance, enforce patch SLA", tasks: 8421 },
  { id: "AGT.OPT", name: "Workflow Optimization Agent", desc: "Fleet-level performance optimization, predictive scheduling", inputs: "Usage patterns, telemetry trends, demand forecast", actions: "Recommend config, schedule maintenance", tasks: 2840 },
];

const complianceColor = (pct: number) =>
  pct >= 99 ? "text-emerald-600" : pct >= 95 ? "text-amber-600" : "text-rose-600";

export default function FleetPage() {
  return (
    <div>
      <PageHeader title="Enterprise Fleet" subtitle="Fleet intelligence, compliance, and predictive maintenance — Autonomy L2–L4">
        <button className="flex items-center gap-2 px-4 py-2 bg-[#E7000B] text-white text-sm font-medium rounded-full hover:bg-[#CF000A] transition-colors">
          <Plus size={14} />
          Create Fleet
        </button>
      </PageHeader>
      <div className="p-8 space-y-6">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Managed Fleets" value="847" change="Enterprise + Education" changeType="up" icon={Server} />
          <StatCard label="Fleet Uptime SLA" value="99.4%" change="Target: 99.5%" changeType="up" icon={TrendingUp} iconColor="#059669" iconBg="#D1FAE5" />
          <StatCard label="Compliance Rate" value="96.8%" change="AGT.COMP enforced" changeType="up" icon={Shield} iconColor="#2563EB" iconBg="#DBEAFE" />
          <StatCard label="Fleet Alerts" value="23" change="AGT.HEALTH flagged" changeType="neutral" icon={AlertTriangle} iconColor="#F59E0B" iconBg="#FEF3C7" />
        </div>

        {/* Fleet Table */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#e2e8f0]">
            <h2 className="text-base font-semibold text-[#0f172a]">Fleet Registry</h2>
            <p className="text-xs text-[#64748b] mt-0.5">Enterprise, venue, studio, broadcast, and education fleets — AGT.COMP monitored</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e2e8f0] bg-[#f8fafc]">
                  {["Fleet ID", "Name", "Type", "Devices", "Online", "Firmware", "Compliance", "Health", "Autonomy", "Alerts"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-[#64748b] px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {fleets.map((f) => (
                  <tr key={f.id} className="border-b border-[#f1f5f9] hover:bg-[#fafafa] cursor-pointer transition-colors">
                    <td className="px-4 py-3 text-[10px] font-mono font-semibold text-[#E7000B]">{f.id}</td>
                    <td className="px-4 py-3">
                      <p className="text-xs font-semibold text-[#0f172a]">{f.name}</p>
                      <p className="text-[10px] text-[#94a3b8]">{f.owner}</p>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{f.type}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-[#0f172a]">{f.devices.toLocaleString()}</td>
                    <td className="px-4 py-3 text-xs text-emerald-600 font-medium">{f.online.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${f.firmware === "Current" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-amber-50 text-amber-700 border-amber-200"}`}>{f.firmware}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-bold ${complianceColor(f.compliance)}`}>{f.compliance}%</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-bold ${complianceColor(f.health)}`}>{f.health}%</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-[#DBEAFE] text-[#1E40AF] border-[#93C5FD]">{f.autonomy}</span>
                    </td>
                    <td className="px-4 py-3">
                      {f.alerts > 0 ? (
                        <span className="text-[10px] font-bold text-rose-600 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-full">{f.alerts}</span>
                      ) : (
                        <CheckCircle size={14} className="text-emerald-500" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* IoT Agent Stack */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#e2e8f0]">
            <h2 className="text-base font-semibold text-[#0f172a]">IoT Agent Stack — 5 Specialized Agents</h2>
            <p className="text-xs text-[#64748b] mt-0.5">Ordered by autonomy layer · All auditable · Human override on every action</p>
          </div>
          <div className="divide-y divide-[#f1f5f9]">
            {agents.map((a, i) => (
              <div key={a.id} className="px-6 py-4 flex items-start gap-5">
                <div className="w-7 h-7 rounded-full bg-[#E7000B] flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5">{i + 1}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono font-bold text-[#E7000B]">{a.id}</span>
                    <span className="text-sm font-semibold text-[#0f172a]">{a.name}</span>
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full border bg-emerald-50 text-emerald-700 border-emerald-200 ml-auto">
                      Active · {a.tasks.toLocaleString()} tasks
                    </span>
                  </div>
                  <p className="text-xs text-[#64748b] mb-2">{a.desc}</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-2.5">
                      <p className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wide mb-1">Inputs</p>
                      <p className="text-[10px] text-[#334155]">{a.inputs}</p>
                    </div>
                    <div className="bg-[#FFF1F2] border border-[#FECDD3] rounded-lg p-2.5">
                      <p className="text-[10px] font-semibold text-[#E7000B] uppercase tracking-wide mb-1">Actions</p>
                      <p className="text-[10px] text-[#334155]">{a.actions}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
