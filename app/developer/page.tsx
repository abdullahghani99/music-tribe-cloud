import PageHeader from "@/components/layout/PageHeader";
import StatCard from "@/components/ui/StatCard";
import { Code2, Zap, Globe, Shield, BookOpen, Terminal, Package, Activity, Copy, ExternalLink, CheckCircle } from "lucide-react";

const sdks = [
  { name: "MT Device SDK — JavaScript",  version: "3.2.1", lang: "JS/TS",  status: "Stable",  downloads: "48.2K/mo",  desc: "Full-featured SDK for web and Node.js integrations. Includes telemetry streaming, shadow sync, and OTA trigger APIs." },
  { name: "MT Device SDK — Python",       version: "3.1.0", lang: "Python", status: "Stable",  downloads: "31.4K/mo",  desc: "Data science and automation workflows. Includes pandas-native telemetry export and Jupyter notebook integration." },
  { name: "MT Device SDK — C/C++",        version: "2.8.4", lang: "C/C++", status: "Stable",  downloads: "12.1K/mo",  desc: "Embedded firmware SDK for resource-constrained devices. RTOS-compatible, 48KB footprint." },
  { name: "MT Device SDK — iOS/Android",  version: "1.4.2", lang: "Swift/Kotlin", status: "Beta", downloads: "8.7K/mo", desc: "Mobile companion SDK. Bluetooth device pairing, shadow reads, push notification triggers." },
];

const apiEndpoints = [
  { method: "GET",    path: "/v2/devices",                     desc: "List all registered devices with optional filters",           auth: "API Key",  rateLimit: "1000/min" },
  { method: "GET",    path: "/v2/devices/:id/shadow",          desc: "Retrieve current device shadow (desired + reported state)", auth: "API Key",  rateLimit: "500/min"  },
  { method: "POST",   path: "/v2/devices/:id/shadow/desired",  desc: "Update desired state in device shadow",                       auth: "API Key",  rateLimit: "100/min"  },
  { method: "GET",    path: "/v2/devices/:id/telemetry",       desc: "Stream recent telemetry events (last 7 days)",               auth: "API Key",  rateLimit: "200/min"  },
  { method: "POST",   path: "/v2/firmware/deploy",             desc: "Trigger staged OTA deployment to device group",              auth: "API Key",  rateLimit: "10/min"   },
  { method: "GET",    path: "/v2/fleet/:id/health",            desc: "Fleet aggregate health score and device breakdown",          auth: "API Key",  rateLimit: "500/min"  },
  { method: "POST",   path: "/v2/events/subscribe",            desc: "Register webhook for real-time device event stream",         auth: "OAuth 2.0", rateLimit: "50/min"  },
  { method: "GET",    path: "/v2/schema/telemetry",            desc: "Canonical telemetry schema (vendor-neutral JSON Schema)",    auth: "Public",   rateLimit: "Unlimited" },
];

const schemas = [
  {
    name: "TelemetryEvent",
    version: "v2.4",
    fields: [
      { name: "deviceId",   type: "string", desc: "MT canonical device identifier" },
      { name: "timestamp",  type: "ISO8601", desc: "Event time in UTC" },
      { name: "schema",     type: "string", desc: "Schema version (e.g. telemetry/v2.4)" },
      { name: "metric",     type: "string", desc: "Metric name (cpu_load, temp_celsius, …)" },
      { name: "value",      type: "number", desc: "Numeric metric value" },
      { name: "unit",       type: "string", desc: "SI unit string (%, °C, dBFS, …)" },
      { name: "tags",       type: "object", desc: "Arbitrary key-value context tags" },
    ],
  },
  {
    name: "DeviceShadow",
    version: "v1.2",
    fields: [
      { name: "deviceId",   type: "string", desc: "MT canonical device identifier" },
      { name: "desired",    type: "object", desc: "Target state set by platform or user" },
      { name: "reported",   type: "object", desc: "Last known state reported by device" },
      { name: "delta",      type: "object", desc: "Fields where desired ≠ reported" },
      { name: "version",    type: "integer", desc: "Shadow document version counter" },
      { name: "updatedAt",  type: "ISO8601", desc: "Last shadow update timestamp" },
    ],
  },
];

const testEnvs = [
  { name: "Sandbox",     region: "EU-West-1", devices: 50,    ttl: "72h",   status: "Available", latency: "12ms"  },
  { name: "Load Test",   region: "US-East-1", devices: 10000, ttl: "4h",    status: "Available", latency: "8ms"   },
  { name: "Edge Sim",    region: "AP-East-1", devices: 200,   ttl: "24h",   status: "Available", latency: "42ms"  },
  { name: "Chaos",       region: "EU-West-1", devices: 500,   ttl: "2h",    status: "Scheduled", latency: "—"     },
];

const methodColor: Record<string, string> = {
  GET:  "bg-blue-50 text-blue-700 border-blue-200",
  POST: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const statusCfg: Record<string, string> = {
  Stable:    "bg-emerald-50 text-emerald-700 border-emerald-200",
  Beta:      "bg-amber-50 text-amber-700 border-amber-200",
  Available: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Scheduled: "bg-[#f8fafc] text-[#64748b] border-[#e2e8f0]",
};

export default function DeveloperPage() {
  return (
    <div>
      <PageHeader title="Developer Hub" subtitle="SDKs, telemetry APIs, canonical schemas, and test environments — Section 7 Platform Experience">
        <button className="flex items-center gap-2 px-4 py-2 bg-[#E7000B] text-white text-sm font-medium rounded-full hover:bg-[#CF000A] transition-colors">
          <Zap size={14} />
          Get API Key
        </button>
      </PageHeader>
      <div className="p-8 space-y-6">

        {/* API Banner */}
        <div
          className="rounded-2xl p-6 relative overflow-hidden fade-up"
          style={{
            background: [
              "radial-gradient(ellipse 60% 70% at 0% 50%, rgba(37,99,235,0.1) 0%, transparent 55%)",
              "radial-gradient(ellipse 50% 60% at 100% 50%, rgba(231,0,11,0.06) 0%, transparent 55%)",
              "linear-gradient(160deg, #0c1220 0%, #090d19 100%)",
            ].join(", "),
            boxShadow: "0 4px 24px rgba(9,13,25,0.18)",
          }}
        >
          <div className="relative grid grid-cols-5 gap-6 items-center">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-2">
                <Code2 size={14} className="text-blue-400" />
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">MT Platform API v2 · REST + WebSocket</span>
              </div>
              <h2 className="text-lg font-semibold text-white mb-1">One API for 2.4M devices</h2>
              <p className="text-sm text-slate-400">Vendor-neutral canonical schemas. AWS IoT Core under the hood, abstracted away. Build once, run on any device type in the Music Tribe ecosystem.</p>
            </div>
            {[
              { label: "API Endpoints",    value: "48",     sub: "REST + WS"            },
              { label: "SDK Languages",    value: "4",      sub: "JS · Python · C · iOS" },
              { label: "Requests Today",   value: "2.1M",   sub: "99.98% success"        },
              { label: "Schema Version",   value: "v2.4",   sub: "Backward compatible"   },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-xl font-bold text-white">{s.value}</p>
                <p className="text-xs text-slate-400 mt-0.5">{s.label}</p>
                <p className="text-[10px] text-slate-600 mt-0.5">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 fade-up-1">
          <StatCard label="Total API Calls MTD"  value="64.2M"  change="+18% vs last month"  changeType="up"  icon={Activity} />
          <StatCard label="Active API Keys"      value="1,284"  change="284 new this month"  changeType="up"  icon={Shield}  iconColor="#2563EB" iconBg="#DBEAFE" />
          <StatCard label="SDK Downloads MTD"    value="100K"   change="Across 4 languages"  changeType="up"  icon={Package} iconColor="#7C3AED" iconBg="#F5F3FF" />
          <StatCard label="Test Environments"    value="4"      change="3 available now"     changeType="neutral" icon={Terminal} iconColor="#059669" iconBg="#D1FAE5" />
        </div>

        {/* SDK Cards */}
        <div className="grid grid-cols-2 gap-4 fade-up-2">
          {sdks.map((sdk) => (
            <div
              key={sdk.name}
              className="bg-white border border-[#e2e8f0] rounded-2xl p-5 card-hover relative overflow-hidden"
              style={{ boxShadow: "0 1px 4px rgba(15,23,42,0.05)" }}
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#2563EB]/60 to-transparent" />
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-sm font-semibold text-[#0f172a]">{sdk.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] font-mono text-[#64748b]">v{sdk.version}</span>
                    <span className="text-[10px] text-[#94a3b8]">·</span>
                    <span className="text-[10px] font-medium text-[#64748b]">{sdk.lang}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${statusCfg[sdk.status]}`}>{sdk.status}</span>
                </div>
              </div>
              <p className="text-xs text-[#64748b] leading-relaxed mb-4">{sdk.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-[#94a3b8]">{sdk.downloads} downloads</span>
                <div className="flex gap-2">
                  <button className="flex items-center gap-1 text-[10px] font-semibold text-[#64748b] hover:text-[#E7000B] transition-colors">
                    <BookOpen size={11} /> Docs
                  </button>
                  <button className="flex items-center gap-1 text-[10px] font-semibold text-[#64748b] hover:text-[#E7000B] transition-colors">
                    <ExternalLink size={11} /> GitHub
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* API Reference */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden fade-up-3">
          <div className="px-6 py-4 border-b border-[#e2e8f0] flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#0f172a]">API Reference</h2>
              <p className="text-xs text-[#64748b] mt-0.5">REST endpoints — base URL: <code className="font-mono text-[#E7000B]">https://api.musictribe.cloud</code></p>
            </div>
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#64748b] border border-[#e2e8f0] rounded-lg hover:bg-[#f8fafc]">
              <ExternalLink size={12} /> OpenAPI Spec
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e2e8f0] bg-[#f8fafc]">
                  {["Method", "Endpoint", "Description", "Auth", "Rate Limit"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-[#64748b] px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {apiEndpoints.map((ep) => (
                  <tr key={ep.path} className="border-b border-[#f1f5f9] hover:bg-[#fafafa] cursor-pointer transition-colors">
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${methodColor[ep.method]}`}>{ep.method}</span>
                    </td>
                    <td className="px-4 py-3">
                      <code className="text-[11px] font-mono text-[#E7000B] font-semibold">{ep.path}</code>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#64748b] max-w-xs">{ep.desc}</td>
                    <td className="px-4 py-3 text-[10px] font-medium text-[#334155]">{ep.auth}</td>
                    <td className="px-4 py-3 text-[10px] font-mono text-[#64748b]">{ep.rateLimit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Canonical Schemas + Test Environments */}
        <div className="grid grid-cols-2 gap-6 fade-up-4">

          {/* Canonical Schemas */}
          <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#e2e8f0]">
              <h2 className="text-sm font-semibold text-[#0f172a]">Canonical Schemas</h2>
              <p className="text-xs text-[#64748b] mt-0.5">Vendor-neutral · JSON Schema · Backward compatible</p>
            </div>
            <div className="p-5 space-y-5">
              {schemas.map((schema) => (
                <div key={schema.name}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <code className="text-xs font-bold font-mono text-[#0f172a]">{schema.name}</code>
                      <span className="text-[10px] font-semibold bg-[#DBEAFE] text-[#2563EB] border border-[#93C5FD]/60 px-2 py-0.5 rounded-full">{schema.version}</span>
                    </div>
                    <button className="flex items-center gap-1 text-[10px] text-[#94a3b8] hover:text-[#E7000B] transition-colors">
                      <Copy size={10} /> Copy
                    </button>
                  </div>
                  <div className="bg-[#f8fafc] border border-[#f1f5f9] rounded-xl overflow-hidden">
                    {schema.fields.map((f, i) => (
                      <div key={f.name} className={`flex items-center gap-3 px-4 py-2 text-[11px] ${i < schema.fields.length - 1 ? "border-b border-[#f1f5f9]" : ""}`}>
                        <code className="font-bold font-mono text-[#E7000B] w-28 flex-shrink-0">{f.name}</code>
                        <span className="font-mono text-[#2563EB] w-16 flex-shrink-0">{f.type}</span>
                        <span className="text-[#64748b]">{f.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Test Environments */}
          <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#e2e8f0] flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-[#0f172a]">Test Environments</h2>
                <p className="text-xs text-[#64748b] mt-0.5">Isolated device simulators — no production impact</p>
              </div>
              <button className="flex items-center gap-2 px-3 py-1.5 bg-[#E7000B] text-white text-xs font-medium rounded-full hover:bg-[#CF000A] transition-colors">
                <Terminal size={11} /> Spawn Env
              </button>
            </div>
            <div className="p-5 space-y-3">
              {testEnvs.map((env) => (
                <div key={env.name} className="flex items-center gap-4 p-4 bg-[#f8fafc] border border-[#f1f5f9] rounded-xl card-hover">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-xs font-semibold text-[#0f172a]">{env.name}</p>
                      <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full border ${statusCfg[env.status]}`}>{env.status}</span>
                    </div>
                    <p className="text-[10px] text-[#64748b]">{env.region} · {env.devices.toLocaleString()} simulated devices · TTL {env.ttl}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-[#0f172a]">{env.latency}</p>
                    <p className="text-[9px] text-[#94a3b8]">avg latency</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick start snippet */}
            <div className="mx-5 mb-5 bg-[#0c1220] rounded-xl p-4 border border-white/[0.06]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[9px] font-bold text-[#3d4f65] uppercase tracking-widest">Quick Start</span>
                <button className="flex items-center gap-1 text-[9px] text-[#3d4f65] hover:text-white transition-colors">
                  <Copy size={10} /> Copy
                </button>
              </div>
              <pre className="text-[10px] font-mono text-emerald-400 leading-relaxed overflow-x-auto">{`import { MTDeviceClient } from '@musictribe/sdk';

const client = new MTDeviceClient({
  apiKey: process.env.MT_API_KEY,
  env: 'sandbox',
});

const devices = await client.devices.list({
  fleet: 'FL-VENUE-001',
  status: 'online',
});`}</pre>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
