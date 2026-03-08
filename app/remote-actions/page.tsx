import PageHeader from "@/components/layout/PageHeader";
import StatCard from "@/components/ui/StatCard";
import { Terminal, CheckCircle, Clock, XCircle, Play, Send, RefreshCw, AlertTriangle, Cpu, Zap } from "lucide-react";

const jobs = [
  { id: "JOB-20260307-001", action: "Firmware Update", target: "MIDAS M32 · All APAC", devices: 8420, sent: 8420, completed: 5681, failed: 12, pending: 2727, status: "Running", initiator: "AGT.FIRMWARE", started: "2026-03-07 09:14", eta: "~22 min" },
  { id: "JOB-20260307-002", action: "Config Push", target: "FL-VENUE-001 · Frankfurt Arena", devices: 247, sent: 247, completed: 247, failed: 0, pending: 0, status: "Completed", initiator: "Kyle Ramsey", started: "2026-03-07 08:47", eta: "Done" },
  { id: "JOB-20260306-018", action: "Diagnostic Dump", target: "MT-POLYSYNTH-JP-00284", devices: 1, sent: 1, completed: 0, failed: 0, pending: 1, status: "Pending", initiator: "Marco Ferrari", started: "2026-03-06 22:01", eta: "Awaiting device" },
  { id: "JOB-20260306-012", action: "Remote Reboot", target: "FL-RENTAL-018 · Japan · Alert Devices", devices: 12, sent: 12, completed: 12, failed: 0, pending: 0, status: "Completed", initiator: "AGT.FLEET", started: "2026-03-06 18:30", eta: "Done" },
  { id: "JOB-20260306-009", action: "Certificate Rotation", target: "MT Root CA v2 · EMEA", devices: 142000, sent: 142000, completed: 138742, failed: 1204, pending: 2054, status: "Failed", initiator: "AGT.SECURITY", started: "2026-03-06 14:00", eta: "Requires review" },
  { id: "JOB-20260305-041", action: "Shadow Sync", target: "All Production Devices", devices: 2381847, sent: 2381847, completed: 2381847, failed: 0, pending: 0, status: "Completed", initiator: "System Scheduler", started: "2026-03-05 02:00", eta: "Done" },
];

const quickActions = [
  { id: "reboot", label: "Remote Reboot", icon: RefreshCw, desc: "Force restart selected devices", color: "#F59E0B", bg: "#FEF3C7" },
  { id: "config", label: "Config Push", icon: Send, desc: "Deploy config to device shadow", color: "#2563EB", bg: "#DBEAFE" },
  { id: "diag", label: "Diagnostic Dump", icon: Terminal, desc: "Pull full device diagnostics", color: "#7C3AED", bg: "#F5F3FF" },
  { id: "cert", label: "Certificate Rotate", icon: Zap, desc: "Re-enroll device certificate", color: "#059669", bg: "#D1FAE5" },
  { id: "fw", label: "Firmware Push", icon: Cpu, desc: "Push specific firmware version", color: "#E7000B", bg: "#FFF1F2" },
  { id: "shadow", label: "Shadow Sync", icon: RefreshCw, desc: "Force device shadow reconciliation", color: "#64748b", bg: "#f8fafc" },
];

const jobStatusConfig: Record<string, { badge: string; dot: string }> = {
  Running:   { dot: "bg-blue-500 animate-pulse",   badge: "bg-blue-50 text-blue-700 border-blue-200" },
  Completed: { dot: "bg-emerald-500",               badge: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  Failed:    { dot: "bg-rose-500",                  badge: "bg-rose-50 text-rose-700 border-rose-200" },
  Pending:   { dot: "bg-amber-400 animate-pulse",   badge: "bg-amber-50 text-amber-700 border-amber-200" },
};

function ProgressBar({ value, total, color = "#E7000B" }: { value: number; total: number; color?: string }) {
  const pct = total > 0 ? Math.round((value / total) * 100) : 0;
  return (
    <div className="flex items-center gap-2">
      <div className="w-24 bg-[#f1f5f9] rounded-full h-1.5">
        <div className="h-1.5 rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
      <span className="text-[10px] font-semibold text-[#64748b]">{pct}%</span>
    </div>
  );
}

export default function RemoteActionsPage() {
  return (
    <div>
      <PageHeader title="Remote Actions" subtitle="Send commands, push configs, and manage operations across the entire connected fleet">
        <button className="flex items-center gap-2 px-4 py-2 bg-[#E7000B] text-white text-sm font-medium rounded-full hover:bg-[#CF000A] transition-colors">
          <Play size={14} />
          New Job
        </button>
      </PageHeader>
      <div className="p-8 space-y-6">

        {/* Header Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Jobs Today" value="24" change="+6 from yesterday" changeType="up" icon={Terminal} />
          <StatCard label="Running Now" value="1" change="8,420 devices targeted" changeType="neutral" icon={Play} iconColor="#2563EB" iconBg="#DBEAFE" />
          <StatCard label="Completed (7d)" value="147" change="99.4% success rate" changeType="up" icon={CheckCircle} iconColor="#059669" iconBg="#D1FAE5" />
          <StatCard label="Pending Review" value="2" change="Awaiting approval" changeType="down" icon={AlertTriangle} iconColor="#F59E0B" iconBg="#FEF3C7" />
        </div>

        {/* Quick Action Cards */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl p-6">
          <h2 className="text-base font-semibold text-[#0f172a] mb-4">Quick Actions</h2>
          <div className="grid grid-cols-3 lg:grid-cols-6 gap-3">
            {quickActions.map((a) => (
              <button
                key={a.id}
                className="flex flex-col items-center gap-2 p-4 rounded-xl border border-[#e2e8f0] hover:border-[#E7000B]/40 hover:shadow-sm transition-all group text-center"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors" style={{ backgroundColor: a.bg }}>
                  <a.icon size={18} style={{ color: a.color }} />
                </div>
                <span className="text-xs font-semibold text-[#0f172a] leading-tight">{a.label}</span>
                <span className="text-[10px] text-[#94a3b8] leading-tight">{a.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Job Queue */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#e2e8f0] flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#0f172a]">Job Queue</h2>
              <p className="text-xs text-[#64748b] mt-0.5">All remote operations — agent-initiated and manual</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e2e8f0] bg-[#f8fafc]">
                  {["Job ID", "Action", "Target", "Devices", "Progress", "Failed", "Initiated By", "Started", "ETA", "Status"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-[#64748b] px-4 py-3 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {jobs.map((j) => (
                  <tr key={j.id} className="border-b border-[#f1f5f9] hover:bg-[#fafafa] cursor-pointer transition-colors">
                    <td className="px-4 py-3 text-[10px] font-mono text-[#E7000B] font-semibold whitespace-nowrap">{j.id}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-[#0f172a] whitespace-nowrap">{j.action}</td>
                    <td className="px-4 py-3 text-xs text-[#64748b] max-w-[180px] truncate">{j.target}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-[#334155]">{j.devices.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <div className="space-y-1">
                        <ProgressBar value={j.completed} total={j.devices} color="#059669" />
                        <div className="text-[10px] text-[#64748b]">{j.completed.toLocaleString()} / {j.devices.toLocaleString()}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {j.failed > 0 ? (
                        <span className="text-xs font-bold text-rose-600">{j.failed.toLocaleString()}</span>
                      ) : (
                        <span className="text-xs text-emerald-600 font-semibold">0</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#64748b] whitespace-nowrap">{j.initiator}</td>
                    <td className="px-4 py-3 text-[10px] font-mono text-[#64748b] whitespace-nowrap">{j.started}</td>
                    <td className="px-4 py-3 text-[10px] text-[#64748b] whitespace-nowrap">{j.eta}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-2 h-2 rounded-full ${jobStatusConfig[j.status].dot}`} />
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${jobStatusConfig[j.status].badge}`}>{j.status}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Audit Log */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl p-6">
          <h2 className="text-base font-semibold text-[#0f172a] mb-4">Audit Log</h2>
          <div className="space-y-2">
            {[
              { time: "09:14:32", event: "JOB-20260307-001 started — Firmware Update to 8,420 MIDAS M32 devices in APAC", actor: "AGT.FIRMWARE", level: "info" },
              { time: "09:12:01", event: "Job approval granted by Kyle Ramsey for JOB-20260307-001", actor: "Kyle Ramsey", level: "info" },
              { time: "08:47:18", event: "JOB-20260307-002 completed — Config Push to FL-VENUE-001 (247/247 devices)", actor: "Kyle Ramsey", level: "success" },
              { time: "06:30:00", event: "JOB-20260306-012 completed — Remote Reboot on 12 alert devices in Rental Fleet Japan", actor: "AGT.FLEET", level: "success" },
              { time: "2026-03-06 18:47", event: "JOB-20260306-009 marked FAILED — 1,204 cert rotation failures require manual review", actor: "AGT.SECURITY", level: "error" },
            ].map((log, i) => (
              <div key={i} className="flex items-start gap-3 py-2.5 border-b border-[#f1f5f9] last:border-0">
                <span className="text-[10px] font-mono text-[#94a3b8] mt-0.5 whitespace-nowrap w-20 flex-shrink-0">{log.time}</span>
                <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${log.level === "error" ? "bg-rose-500" : log.level === "success" ? "bg-emerald-500" : "bg-blue-400"}`} />
                <span className="text-xs text-[#334155] flex-1">{log.event}</span>
                <span className="text-[10px] font-medium text-[#94a3b8] whitespace-nowrap">{log.actor}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
