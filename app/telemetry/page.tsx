import PageHeader from "@/components/layout/PageHeader";
import StatCard from "@/components/ui/StatCard";
import { Activity, Zap, Database, AlertCircle, Server } from "lucide-react";

const metrics = [
  { device: "MT-X32-CN-00284", name: "Behringer X32", events: [42, 38, 45, 51, 48, 44, 52, 49, 47, 53, 48, 46], temp: 42, cpu: 68, mem: 71, uptime: "142h 18m", errors: 0 },
  { device: "MT-M32-JP-00847", name: "MIDAS M32", events: [18, 22, 19, 24, 21, 23, 28, 26, 31, 27, 24, 29], temp: 38, cpu: 54, mem: 62, uptime: "8h 42m", errors: 0 },
  { device: "MT-VL3X-UK-02841", name: "TC Helicon VoiceLive 3", events: [8, 11, 9, 14, 12, 8, 16, 11, 9, 13, 10, 12], temp: 35, cpu: 41, mem: 48, uptime: "3h 12m", errors: 2 },
];

const streamEvents = [
  { time: "14:28:04.821", device: "MT-X32-CN-00284", type: "telemetry", payload: '{ "temp": 42, "cpu": 68, "fader_pos": [72, 84, 0], "phantom": true }', latency: "8ms" },
  { time: "14:28:04.743", device: "MT-M32-JP-00847", type: "telemetry", payload: '{ "temp": 38, "cpu": 54, "scene": "Stage B", "sampleRate": 96000 }', latency: "12ms" },
  { time: "14:28:03.901", device: "MT-VL3X-UK-02841", type: "alert", payload: '{ "event": "noise_floor_elevated", "level": -82, "threshold": -90 }', latency: "24ms" },
  { time: "14:28:02.442", device: "MT-X32-CN-00284", type: "health", payload: '{ "agent": "AGT.HEALTH", "score": 98, "checks": { "dsp": "pass", "fans": "pass" } }', latency: "6ms" },
  { time: "14:28:01.118", device: "MT-M32-JP-00847", type: "firmware", payload: '{ "agent": "AGT.FIRM", "action": "update_available", "from": "3.18", "to": "3.19" }', latency: "18ms" },
  { time: "14:28:00.284", device: "MT-VL3X-UK-02841", type: "telemetry", payload: '{ "temp": 35, "cpu": 41, "input_gain": [1, 0, 0, 1], "harmony_mode": "auto" }', latency: "31ms" },
];

const eventTypeColor: Record<string, string> = {
  telemetry: "bg-blue-50 text-blue-700 border-blue-200",
  alert: "bg-rose-50 text-[#E7000B] border-[#FECDD3]",
  health: "bg-emerald-50 text-emerald-700 border-emerald-200",
  firmware: "bg-purple-50 text-purple-700 border-purple-200",
};

export default function TelemetryPage() {
  return (
    <div>
      <PageHeader title="Telemetry Fabric" subtitle="Real-time device metrics, events, and streaming — Amazon Kinesis · 847K events/sec" />
      <div className="p-8 space-y-6">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Events/Second" value="847K" change="Peak: 1.2M" changeType="up" icon={Zap} />
          <StatCard label="Kinesis Shards" value="284" change="Auto-scaling enabled" changeType="neutral" icon={Server} iconColor="#2563EB" iconBg="#DBEAFE" />
          <StatCard label="Data Ingested Today" value="2.8 TB" change="DynamoDB + S3 Lake" changeType="up" icon={Database} iconColor="#7C3AED" iconBg="#F5F3FF" />
          <StatCard label="Anomalies Detected" value="147" change="AGT.HEALTH flagged" changeType="neutral" icon={AlertCircle} iconColor="#F59E0B" iconBg="#FEF3C7" />
        </div>

        {/* Device Telemetry Cards */}
        <div className="grid grid-cols-3 gap-4">
          {metrics.map((m) => {
            const maxEvents = Math.max(...m.events);
            return (
              <div key={m.device} className="bg-white border border-[#e2e8f0] rounded-2xl p-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm font-semibold text-[#0f172a]">{m.name}</p>
                    <p className="text-[10px] font-mono text-[#94a3b8] mt-0.5">{m.device}</p>
                  </div>
                  {m.errors > 0 && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border bg-rose-50 text-rose-700 border-rose-200">{m.errors} errors</span>
                  )}
                </div>

                {/* Sparkline */}
                <div className="mb-4">
                  <p className="text-[10px] text-[#94a3b8] mb-1">Events/min (last 12 min)</p>
                  <div className="flex items-end gap-0.5 h-8">
                    {m.events.map((val, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-sm bg-[#E7000B]/20 hover:bg-[#E7000B]/40 transition-colors"
                        style={{ height: `${(val / maxEvents) * 100}%` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 text-center">
                  {[
                    { label: "Temp", val: `${m.temp}°C`, color: m.temp > 60 ? "text-[#E7000B]" : "text-emerald-600" },
                    { label: "CPU", val: `${m.cpu}%`, color: m.cpu > 80 ? "text-[#E7000B]" : "text-blue-600" },
                    { label: "Memory", val: `${m.mem}%`, color: m.mem > 85 ? "text-[#E7000B]" : "text-purple-600" },
                  ].map((g) => (
                    <div key={g.label} className="bg-[#f8fafc] rounded-lg p-2 border border-[#e2e8f0]">
                      <p className={`text-sm font-bold ${g.color}`}>{g.val}</p>
                      <p className="text-[10px] text-[#94a3b8]">{g.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-3 pt-3 border-t border-[#e2e8f0]">
                  <p className="text-[10px] text-[#94a3b8]">Uptime: <span className="font-medium text-[#334155]">{m.uptime}</span></p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Stream */}
        <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-white">Live Telemetry Stream</h2>
              <p className="text-xs text-slate-400 mt-0.5">Amazon Kinesis Data Streams · Sub-100ms latency · All events persisted to S3 data lake</p>
            </div>
            <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              Live
            </span>
          </div>
          <div className="divide-y divide-white/5">
            {streamEvents.map((e, i) => (
              <div key={i} className="px-6 py-3 flex items-start gap-4 hover:bg-white/5 transition-colors font-mono">
                <span className="text-[10px] text-slate-500 w-28 flex-shrink-0 pt-0.5">{e.time}</span>
                <span className="text-[10px] text-[#E7000B] w-40 flex-shrink-0 pt-0.5 truncate">{e.device}</span>
                <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border flex-shrink-0 ${eventTypeColor[e.type]}`}>{e.type}</span>
                <span className="text-[10px] text-slate-400 flex-1 min-w-0 truncate">{e.payload}</span>
                <span className="text-[10px] text-slate-600 flex-shrink-0">{e.latency}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
