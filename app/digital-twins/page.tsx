import PageHeader from "@/components/layout/PageHeader";
import StatCard from "@/components/ui/StatCard";
import { Layers, Activity, Cpu, RefreshCw, CheckCircle, AlertCircle, Zap } from "lucide-react";

const twins = [
  {
    id: "DT-MT-X32-CN-00284",
    device: "Behringer X32",
    deviceId: "MT-X32-CN-00284",
    owner: "Maya Chen",
    reported: { firmware: "4.06", volume: 72, eq: "Flat", inputGain: [0, 2, -1, 0], phantom: true, sampleRate: 48000, uptime: "142h 18m", temp: 42 },
    desired: { firmware: "4.06", volume: 72, eq: "Flat", inputGain: [0, 2, -1, 0], phantom: true, sampleRate: 48000 },
    sync: "Synced",
    lastSync: "2s ago",
    health: 98,
    alerts: [],
  },
  {
    id: "DT-MT-M32-JP-00847",
    device: "MIDAS M32",
    deviceId: "MT-M32-JP-00847",
    owner: "Kai Tanaka",
    reported: { firmware: "3.18", volume: 84, eq: "Stage B", inputGain: [2, 0, 3, -2], phantom: false, sampleRate: 96000, uptime: "8h 42m", temp: 38 },
    desired: { firmware: "3.19", volume: 84, eq: "Stage B", inputGain: [2, 0, 3, -2], phantom: false, sampleRate: 96000 },
    sync: "Delta",
    lastSync: "14s ago",
    health: 94,
    alerts: ["Firmware delta: 3.18 → 3.19 available"],
  },
  {
    id: "DT-MT-VL3X-UK-02841",
    device: "TC Helicon VoiceLive 3",
    deviceId: "MT-VL3X-UK-02841",
    owner: "Emma Wilson",
    reported: { firmware: "1.20", volume: 65, eq: "Vocal A", inputGain: [1, 0, 0, 1], phantom: true, sampleRate: 44100, uptime: "3h 12m", temp: 35 },
    desired: { firmware: "1.21", volume: 65, eq: "Vocal A", inputGain: [1, 0, 0, 1], phantom: true, sampleRate: 44100 },
    sync: "Pending",
    lastSync: "2m ago",
    health: 87,
    alerts: ["Firmware update pending approval", "Input noise floor elevated"],
  },
];

const syncConfig: Record<string, string> = {
  Synced: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Delta: "bg-amber-50 text-amber-700 border-amber-200",
  Pending: "bg-blue-50 text-blue-700 border-blue-200",
  Conflict: "bg-rose-50 text-rose-700 border-rose-200",
};

export default function DigitalTwinsPage() {
  return (
    <div>
      <PageHeader title="Digital Twins" subtitle="Desired vs Reported state — AWS IoT Device Shadow · Real-time sync" />
      <div className="p-8 space-y-6">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Active Twins" value="2,381,847" change="All online devices" changeType="up" icon={Layers} />
          <StatCard label="Synced Twins" value="2,349,204" change="98.6% in sync" changeType="up" icon={CheckCircle} iconColor="#059669" iconBg="#D1FAE5" />
          <StatCard label="Delta / Pending" value="32,643" change="Awaiting push" changeType="neutral" icon={RefreshCw} iconColor="#F59E0B" iconBg="#FEF3C7" />
          <StatCard label="Shadow Updates/s" value="284K" change="AWS IoT Core" changeType="up" icon={Zap} iconColor="#2563EB" iconBg="#DBEAFE" />
        </div>

        {/* Twin Deep Dive */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#0f172a]">Device Shadow Inspector</h2>
              <p className="text-xs text-[#64748b] mt-0.5">Reported (actual device state) vs Desired (platform intent) — delta = action needed</p>
            </div>
          </div>

          {twins.map((twin) => (
            <div key={twin.id} className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
              <div className="px-6 py-4 border-b border-[#e2e8f0] flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-2.5 h-2.5 rounded-full ${twin.sync === "Synced" ? "bg-emerald-500" : twin.sync === "Delta" ? "bg-amber-400 animate-pulse" : "bg-blue-500 animate-pulse"}`} />
                  <div>
                    <p className="text-sm font-semibold text-[#0f172a]">{twin.device}</p>
                    <p className="text-[10px] font-mono text-[#94a3b8]">{twin.deviceId} · {twin.owner}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-[#64748b]">Last sync: {twin.lastSync}</span>
                  <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border ${syncConfig[twin.sync]}`}>{twin.sync}</span>
                  <div className="flex items-center gap-1.5">
                    <div className="w-16 bg-[#f8fafc] rounded-full h-1.5">
                      <div className="h-1.5 rounded-full bg-emerald-500" style={{ width: `${twin.health}%` }} />
                    </div>
                    <span className="text-xs font-semibold text-emerald-600">{twin.health}%</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 divide-x divide-[#e2e8f0]">
                {/* Reported State */}
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <Activity size={12} className="text-[#64748b]" />
                    <span className="text-xs font-semibold text-[#64748b] uppercase tracking-wide">Reported State (Device)</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(twin.reported).map(([key, val]) => (
                      <div key={key} className="bg-[#f8fafc] rounded-lg p-3 border border-[#e2e8f0]">
                        <p className="text-[10px] text-[#94a3b8] uppercase tracking-wide mb-1">{key}</p>
                        <p className="text-xs font-semibold text-[#0f172a] truncate">
                          {Array.isArray(val) ? `[${val.join(", ")}]` : String(val)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Desired State */}
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <Zap size={12} className="text-[#E7000B]" />
                    <span className="text-xs font-semibold text-[#E7000B] uppercase tracking-wide">Desired State (Platform)</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(twin.desired).map(([key, val]) => {
                      const rep = twin.reported[key as keyof typeof twin.reported];
                      const isDiff = JSON.stringify(rep) !== JSON.stringify(val);
                      return (
                        <div key={key} className={`rounded-lg p-3 border ${isDiff ? "bg-amber-50 border-amber-200" : "bg-[#f8fafc] border-[#e2e8f0]"}`}>
                          <p className={`text-[10px] uppercase tracking-wide mb-1 ${isDiff ? "text-amber-600" : "text-[#94a3b8]"}`}>{key}</p>
                          <p className={`text-xs font-semibold truncate ${isDiff ? "text-amber-800" : "text-[#0f172a]"}`}>
                            {Array.isArray(val) ? `[${val.join(", ")}]` : String(val)}
                          </p>
                          {isDiff && <p className="text-[9px] text-amber-600 mt-0.5">↑ Delta</p>}
                        </div>
                      );
                    })}
                  </div>
                  {twin.alerts.length > 0 && (
                    <div className="mt-3 space-y-1.5">
                      {twin.alerts.map((alert, i) => (
                        <div key={i} className="flex items-start gap-2 bg-[#FFF1F2] border border-[#FECDD3] rounded-lg px-3 py-2">
                          <AlertCircle size={11} className="text-[#E7000B] mt-0.5 flex-shrink-0" />
                          <p className="text-[10px] text-[#E7000B] font-medium">{alert}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
