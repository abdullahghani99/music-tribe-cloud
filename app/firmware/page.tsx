import PageHeader from "@/components/layout/PageHeader";
import StatCard from "@/components/ui/StatCard";
import { RefreshCw, CheckCircle, Clock, AlertTriangle, Upload, Shield, Zap, Server } from "lucide-react";

const firmwareReleases = [
  { version: "4.07", product: "Behringer X32", channel: "Stable", size: "24.8 MB", devices: 284920, rollout: 100, released: "2026-02-15", status: "Live", notes: "DSP stability improvements, MADI routing fix" },
  { version: "3.19", product: "MIDAS M32", channel: "Stable", size: "18.2 MB", devices: 48200, rollout: 67, released: "2026-03-01", status: "Rollout", notes: "Scene recall fix, MIDI SysEx improvements" },
  { version: "1.21", product: "TC Helicon VoiceLive 3", channel: "Beta", size: "12.4 MB", devices: 2840, rollout: 12, released: "2026-03-05", status: "Beta", notes: "New harmony algorithms, harmony tracking improvement" },
  { version: "2.05", product: "Turbosound Milan M15", channel: "Stable", size: "8.1 MB", devices: 18420, rollout: 100, released: "2026-01-28", status: "Live", notes: "Limiter response optimization, thermal management" },
  { version: "1.13", product: "TC Electronic BG250", channel: "RC", size: "6.8 MB", devices: 48200, rollout: 0, released: "2026-03-07", status: "Staged", notes: "Bluetooth connectivity, new amp models" },
];

const otaJobs = [
  { id: "OTA-8821", product: "MIDAS M32", version: "3.18 → 3.19", targets: 48200, completed: 32200, failed: 124, pending: 15876, eta: "14h", strategy: "Staged 10%/day", status: "Running" },
  { id: "OTA-8820", product: "Behringer X32", version: "4.06 → 4.07", targets: 284920, completed: 284920, failed: 0, pending: 0, eta: "Complete", strategy: "Full fleet", status: "Complete" },
  { id: "OTA-8819", product: "TC Electronic BG250", version: "1.12 → 1.13", targets: 48200, completed: 0, failed: 0, pending: 48200, eta: "Scheduled", strategy: "1% canary → 10% → 100%", status: "Staged" },
];

const releaseStatusColor: Record<string, string> = {
  Live: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Rollout: "bg-blue-50 text-blue-700 border-blue-200",
  Beta: "bg-amber-50 text-amber-700 border-amber-200",
  Staged: "bg-purple-50 text-purple-700 border-purple-200",
};

const jobStatusColor: Record<string, string> = {
  Running: "bg-blue-50 text-blue-700 border-blue-200",
  Complete: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Staged: "bg-purple-50 text-purple-700 border-purple-200",
  Failed: "bg-rose-50 text-rose-700 border-rose-200",
};

export default function FirmwarePage() {
  return (
    <div>
      <PageHeader title="Firmware Lifecycle" subtitle="OTA updates, staged rollout, rollback — AWS IoT Jobs · S3 artifact storage">
        <button className="flex items-center gap-2 px-4 py-2 bg-[#E7000B] text-white text-sm font-medium rounded-full hover:bg-[#CF000A] transition-colors">
          <Upload size={14} />
          Deploy Update
        </button>
      </PageHeader>
      <div className="p-8 space-y-6">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Devices Up To Date" value="94.2%" change="2,249K current" changeType="up" icon={CheckCircle} iconColor="#059669" iconBg="#D1FAE5" />
          <StatCard label="Active OTA Jobs" value="2" change="1 staged · 1 running" changeType="neutral" icon={RefreshCw} />
          <StatCard label="Pending Updates" value="137,244" change="Across 6 products" changeType="neutral" icon={Clock} iconColor="#F59E0B" iconBg="#FEF3C7" />
          <StatCard label="OTA Success Rate" value="99.73%" change="0 rollbacks this month" changeType="up" icon={Shield} iconColor="#2563EB" iconBg="#DBEAFE" />
        </div>

        {/* Active OTA Jobs */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#e2e8f0]">
            <h2 className="text-base font-semibold text-[#0f172a]">Active OTA Jobs</h2>
            <p className="text-xs text-[#64748b] mt-0.5">Firmware Agent (AGT.FIRM) · Staged rollout · Automatic rollback on &gt;2% failure rate</p>
          </div>
          <div className="p-6 space-y-4">
            {otaJobs.map((job) => (
              <div key={job.id} className="border border-[#e2e8f0] rounded-xl p-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono font-bold text-[#E7000B]">{job.id}</span>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${jobStatusColor[job.status]}`}>{job.status}</span>
                    </div>
                    <p className="text-sm font-semibold text-[#0f172a]">{job.product} — {job.version}</p>
                    <p className="text-xs text-[#64748b] mt-0.5">Strategy: {job.strategy}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#64748b]">ETA: <span className="font-semibold text-[#0f172a]">{job.eta}</span></p>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-3 mb-3">
                  {[
                    { label: "Target", val: job.targets.toLocaleString(), color: "text-[#0f172a]" },
                    { label: "Completed", val: job.completed.toLocaleString(), color: "text-emerald-600" },
                    { label: "Pending", val: job.pending.toLocaleString(), color: "text-[#64748b]" },
                    { label: "Failed", val: job.failed.toLocaleString(), color: job.failed > 0 ? "text-rose-600" : "text-[#94a3b8]" },
                  ].map((s) => (
                    <div key={s.label} className="bg-[#f8fafc] rounded-lg p-3 text-center border border-[#e2e8f0]">
                      <p className={`text-sm font-bold ${s.color}`}>{s.val}</p>
                      <p className="text-[10px] text-[#94a3b8]">{s.label}</p>
                    </div>
                  ))}
                </div>
                {job.targets > 0 && (
                  <div>
                    <div className="flex justify-between text-[10px] text-[#94a3b8] mb-1">
                      <span>Progress</span>
                      <span>{Math.round((job.completed / job.targets) * 100)}%</span>
                    </div>
                    <div className="bg-[#f8fafc] rounded-full h-2">
                      <div
                        className="h-2 rounded-full bg-emerald-500 transition-all"
                        style={{ width: `${(job.completed / job.targets) * 100}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Firmware Releases */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#e2e8f0]">
            <h2 className="text-base font-semibold text-[#0f172a]">Firmware Release Registry</h2>
            <p className="text-xs text-[#64748b] mt-0.5">S3-backed artifact store · Signed with AWS KMS · SHA-256 verified</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e2e8f0] bg-[#f8fafc]">
                  {["Version", "Product", "Channel", "Size", "Target Devices", "Rollout", "Released", "Status", "Notes"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-[#64748b] px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {firmwareReleases.map((r) => (
                  <tr key={`${r.product}-${r.version}`} className="border-b border-[#f1f5f9] hover:bg-[#fafafa]">
                    <td className="px-4 py-3 text-xs font-mono font-bold text-[#0f172a]">{r.version}</td>
                    <td className="px-4 py-3 text-xs font-medium text-[#334155]">{r.product}</td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{r.channel}</td>
                    <td className="px-4 py-3 text-xs font-mono text-[#64748b]">{r.size}</td>
                    <td className="px-4 py-3 text-xs text-[#334155]">{r.devices.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-[#f8fafc] rounded-full h-1.5">
                          <div className="h-1.5 rounded-full bg-emerald-500" style={{ width: `${r.rollout}%` }} />
                        </div>
                        <span className="text-xs font-medium text-[#334155]">{r.rollout}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs font-mono text-[#64748b]">{r.released}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${releaseStatusColor[r.status]}`}>{r.status}</span>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#64748b] max-w-48 truncate">{r.notes}</td>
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
