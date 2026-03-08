import PageHeader from "@/components/layout/PageHeader";
import StatCard from "@/components/ui/StatCard";
import { Factory, Zap, AlertTriangle, CheckCircle, TrendingUp, Settings, Activity } from "lucide-react";

const lines = [
  { id: "LINE-A", name: "Production Line A", location: "Zhongshan, China", product: "Mixers & Consoles", status: "Running", efficiency: 98.4, output: 2847, target: 3000, defects: 0.4, workers: 148, shift: "Day" },
  { id: "LINE-B", name: "Production Line B", location: "Zhongshan, China", product: "PA & Speakers", status: "Running", efficiency: 96.1, output: 1924, target: 2000, defects: 0.8, workers: 124, shift: "Day" },
  { id: "LINE-C", name: "Production Line C", location: "Jiangmen, China", product: "Instruments & Amps", status: "Maintenance", efficiency: 0, output: 0, target: 1500, defects: 0, workers: 96, shift: "Night" },
  { id: "LINE-D", name: "Production Line D", location: "Zhongshan, China", product: "Controllers & FX", status: "Running", efficiency: 99.2, output: 3847, target: 4000, defects: 0.2, workers: 212, shift: "Day" },
  { id: "LINE-E", name: "Production Line E", location: "Jiangmen, China", product: "Audio Interfaces", status: "Running", efficiency: 94.8, output: 1584, target: 1600, defects: 1.1, workers: 88, shift: "Night" },
];

const qualityEvents = [
  { id: "QC-8821", line: "LINE-B", issue: "Solder joint inspection fail — batch B2847", severity: "Medium", status: "Contained", time: "14m ago" },
  { id: "QC-8820", line: "LINE-E", issue: "Audio interface noise floor above spec", severity: "High", status: "Investigating", time: "1h ago" },
  { id: "QC-8819", line: "LINE-A", issue: "ESD sensitivity test passed — all clear", severity: "Low", status: "Resolved", time: "2h ago" },
];

const statusColor: Record<string, string> = {
  Running: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Maintenance: "bg-amber-50 text-amber-700 border-amber-200",
  Stopped: "bg-rose-50 text-rose-700 border-rose-200",
};

const severityColor: Record<string, string> = {
  High: "bg-rose-50 text-rose-700 border-rose-200",
  Medium: "bg-amber-50 text-amber-700 border-amber-200",
  Low: "bg-slate-50 text-slate-600 border-slate-200",
};

const qcStatusColor: Record<string, string> = {
  Contained: "bg-amber-50 text-amber-700 border-amber-200",
  Investigating: "bg-rose-50 text-rose-700 border-rose-200",
  Resolved: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export default function FactoryPage() {
  return (
    <div>
      <PageHeader title="Factory MES" subtitle="Manufacturing Execution System — Empower Tribe Production Intelligence" />
      <div className="p-8 space-y-6">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Units Produced Today" value="10,202" change="4 of 5 lines active" changeType="up" icon={Factory} />
          <StatCard label="Overall Efficiency" value="97.1%" change="↑ 1.3% vs last week" changeType="up" icon={TrendingUp} iconColor="#059669" iconBg="#D1FAE5" />
          <StatCard label="Defect Rate" value="0.6%" change="Target: < 1.0%" changeType="up" icon={CheckCircle} iconColor="#059669" iconBg="#D1FAE5" />
          <StatCard label="Active Workers" value="668" change="5 facilities online" changeType="neutral" icon={Activity} iconColor="#64748b" iconBg="#f1f5f9" />
        </div>

        {/* Production Lines */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#e2e8f0]">
            <h2 className="text-base font-semibold text-[#0f172a]">Production Lines — Real-Time Status</h2>
            <p className="text-xs text-[#64748b] mt-0.5">AGT.FACT monitoring all lines · 5-second refresh</p>
          </div>
          <div className="p-6 space-y-4">
            {lines.map((line) => (
              <div key={line.id} className="border border-[#e2e8f0] rounded-xl p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${line.status === "Running" ? "bg-emerald-500 animate-pulse" : line.status === "Maintenance" ? "bg-amber-400" : "bg-rose-500"}`} />
                    <div>
                      <p className="text-sm font-semibold text-[#0f172a]">{line.name}</p>
                      <p className="text-xs text-[#64748b]">{line.location} · {line.product}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-[#64748b]">Shift: {line.shift}</span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${statusColor[line.status]}`}>{line.status}</span>
                  </div>
                </div>
                {line.status === "Running" && (
                  <div className="grid grid-cols-4 gap-4">
                    <div>
                      <p className="text-[10px] text-[#94a3b8] mb-1">Efficiency</p>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-[#f8fafc] rounded-full h-2">
                          <div className="h-2 rounded-full bg-emerald-500" style={{ width: `${line.efficiency}%` }} />
                        </div>
                        <span className="text-xs font-semibold text-emerald-600">{line.efficiency}%</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#94a3b8] mb-1">Output vs Target</p>
                      <p className="text-xs font-semibold text-[#0f172a]">{line.output.toLocaleString()} / {line.target.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#94a3b8] mb-1">Defect Rate</p>
                      <p className={`text-xs font-semibold ${line.defects > 0.8 ? "text-amber-600" : "text-emerald-600"}`}>{line.defects}%</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#94a3b8] mb-1">Workers Active</p>
                      <p className="text-xs font-semibold text-[#0f172a]">{line.workers}</p>
                    </div>
                  </div>
                )}
                {line.status === "Maintenance" && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                    <p className="text-xs text-amber-700 font-medium">🔧 Scheduled maintenance in progress — ETA 2h 30m · AGT.FACT monitoring restoration</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* QC Events */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#e2e8f0]">
            <h2 className="text-base font-semibold text-[#0f172a]">Quality Control Events</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e2e8f0] bg-[#f8fafc]">
                  {["Event ID", "Line", "Issue", "Severity", "Status", "Time"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-[#64748b] px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {qualityEvents.map((e) => (
                  <tr key={e.id} className="border-b border-[#f1f5f9] hover:bg-[#fafafa]">
                    <td className="px-4 py-3 text-xs font-mono font-semibold text-[#E7000B]">{e.id}</td>
                    <td className="px-4 py-3 text-xs font-medium text-[#334155]">{e.line}</td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{e.issue}</td>
                    <td className="px-4 py-3"><span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${severityColor[e.severity]}`}>{e.severity}</span></td>
                    <td className="px-4 py-3"><span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${qcStatusColor[e.status]}`}>{e.status}</span></td>
                    <td className="px-4 py-3 text-[10px] text-[#94a3b8]">{e.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
