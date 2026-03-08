import PageHeader from "@/components/layout/PageHeader";
import StatCard from "@/components/ui/StatCard";
import { Shield, Lock, Key, AlertTriangle, CheckCircle, XCircle, Clock, Plus, RefreshCw } from "lucide-react";

const certificates = [
  { id: "CERT-X32-00284", device: "Behringer X32", deviceId: "MT-X32-CN-00284", type: "Device Certificate", issued: "2025-09-01", expires: "2027-09-01", status: "Valid", issuer: "MT Root CA v3", days: 544 },
  { id: "CERT-M32-00847", device: "MIDAS M32", deviceId: "MT-M32-JP-00847", type: "Device Certificate", issued: "2025-08-14", expires: "2027-08-14", status: "Valid", issuer: "MT Root CA v3", days: 526 },
  { id: "CERT-VL3X-02841", device: "TC Helicon VoiceLive 3", deviceId: "MT-VL3X-UK-02841", type: "Device Certificate", issued: "2024-03-10", expires: "2026-03-10", status: "Expiring", issuer: "MT Root CA v2", days: 3 },
  { id: "CERT-MILAN-01204", device: "Turbosound Milan M15", deviceId: "MT-MILAN15-DE-01204", type: "Device Certificate", issued: "2023-12-01", expires: "2025-12-01", status: "Expired", issuer: "MT Root CA v2", days: -96 },
  { id: "CERT-BG250-04821", device: "TC Electronic BG250", deviceId: "MT-BG250-US-04821", type: "Device Certificate", issued: "2025-11-20", expires: "2027-11-20", status: "Valid", issuer: "MT Root CA v3", days: 623 },
  { id: "CERT-POLYD-00284", device: "Behringer Poly D", deviceId: "MT-POLYSYNTH-JP-00284", type: "Device Certificate", issued: "2025-01-08", expires: "2027-01-08", status: "Valid", issuer: "MT Root CA v3", days: 307 },
  { id: "CERT-XR18-00921", device: "X-Air XR18", deviceId: "MT-X-AIR18-AU-00921", type: "Device Certificate", issued: "2025-10-02", expires: "2027-10-02", status: "Valid", issuer: "MT Root CA v3", days: 574 },
  { id: "CERT-KT370-01847", device: "Klark Teknik KT-DN370", deviceId: "MT-KT-DN370-IT-01847", type: "Device Certificate", issued: "2024-06-18", expires: "2026-06-18", status: "Expiring", issuer: "MT Root CA v2", days: 103 },
];

const policies = [
  { id: "POL-001", name: "Production Fleet TLS 1.3", scope: "All Production Devices", devices: 2381847, rule: "TLS 1.3 only, AES-256-GCM", status: "Enforced", updated: "2026-01-15" },
  { id: "POL-002", name: "Firmware Signing — Stable Channel", scope: "OTA Firmware Updates", devices: 2400000, rule: "RSA-4096 code signing required", status: "Enforced", updated: "2025-12-01" },
  { id: "POL-003", name: "MQTT Mutual Auth", scope: "IoT Core Connections", devices: 2381847, rule: "Client cert + server cert validation", status: "Enforced", updated: "2026-02-20" },
  { id: "POL-004", name: "Legacy TLS 1.2 Sunset", scope: "Pre-2024 Devices", devices: 47200, rule: "Migrate to TLS 1.3 by 2026-06-01", status: "In Progress", updated: "2026-03-01" },
  { id: "POL-005", name: "Root CA v2 Rotation", scope: "MT Root CA v2 Devices", devices: 284000, rule: "Re-enroll with Root CA v3 by 2026-09-01", status: "Scheduled", updated: "2026-03-07" },
];

const certStatusConfig: Record<string, { dot: string; badge: string }> = {
  Valid:    { dot: "bg-emerald-500", badge: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  Expiring: { dot: "bg-amber-400 animate-pulse", badge: "bg-amber-50 text-amber-700 border-amber-200" },
  Expired:  { dot: "bg-rose-500", badge: "bg-rose-50 text-rose-700 border-rose-200" },
};

const policyStatusConfig: Record<string, string> = {
  Enforced:    "bg-emerald-50 text-emerald-700 border-emerald-200",
  "In Progress": "bg-blue-50 text-blue-700 border-blue-200",
  Scheduled:   "bg-amber-50 text-amber-700 border-amber-200",
};

export default function IoTSecurityPage() {
  return (
    <div>
      <PageHeader title="IoT Security" subtitle="Device certificate lifecycle, auth policies, and security posture across 2.4M devices">
        <button className="flex items-center gap-2 px-4 py-2 bg-[#E7000B] text-white text-sm font-medium rounded-full hover:bg-[#CF000A] transition-colors">
          <Plus size={14} />
          Issue Certificate
        </button>
      </PageHeader>
      <div className="p-8 space-y-6">

        {/* Security Posture Banner */}
        <div className="bg-[#0f172a] rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 to-blue-900/20" />
          <div className="relative grid grid-cols-5 gap-6 items-center">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-2">
                <Shield size={14} className="text-emerald-400" />
                <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">Security Posture · AWS IoT Core</span>
              </div>
              <h2 className="text-lg font-semibold text-white mb-1">Zero-trust device identity</h2>
              <p className="text-sm text-slate-400">Every Music Tribe device authenticates with a unique X.509 certificate. Mutual TLS, code-signed firmware, and policy-enforced access across the entire connected fleet.</p>
            </div>
            {[
              { label: "Certificates Valid", value: "2.38M", sub: "99.1% fleet covered" },
              { label: "Expiring in 30d", value: "47,200", sub: "Action required" },
              { label: "Expired", value: "1,847", sub: "Re-enroll required" },
              { label: "Security Score", value: "98.4 / 100", sub: "Industry 4.5 ready" },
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
          <StatCard label="Total Certs Issued" value="2.43M" change="+12K this month" changeType="up" icon={Key} />
          <StatCard label="Valid Certs" value="2,381,847" change="99.1% fleet healthy" changeType="up" icon={CheckCircle} iconColor="#059669" iconBg="#D1FAE5" />
          <StatCard label="Expiring Soon" value="47,200" change="Within 30 days" changeType="down" icon={Clock} iconColor="#F59E0B" iconBg="#FEF3C7" />
          <StatCard label="Security Policies" value="5 Active" change="All enforced" changeType="up" icon={Shield} iconColor="#2563EB" iconBg="#DBEAFE" />
        </div>

        {/* Certificate Table */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#e2e8f0] flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#0f172a]">Device Certificates</h2>
              <p className="text-xs text-[#64748b] mt-0.5">X.509 certificate registry — AWS IoT Core CA hierarchy</p>
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#64748b] border border-[#e2e8f0] rounded-lg hover:bg-[#f8fafc]">
                <RefreshCw size={12} /> Rotate All Expiring
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e2e8f0] bg-[#f8fafc]">
                  {["Cert ID", "Device", "Device ID", "Type", "Issued", "Expires", "Days Left", "Issuer", "Status"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-[#64748b] px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {certificates.map((c) => (
                  <tr key={c.id} className="border-b border-[#f1f5f9] hover:bg-[#fafafa] cursor-pointer transition-colors">
                    <td className="px-4 py-3 text-[10px] font-mono text-[#E7000B] font-semibold">{c.id}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-[#0f172a]">{c.device}</td>
                    <td className="px-4 py-3 text-[10px] font-mono text-[#64748b]">{c.deviceId}</td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{c.type}</td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{c.issued}</td>
                    <td className="px-4 py-3 text-xs text-[#334155]">{c.expires}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-bold ${c.days < 0 ? "text-rose-600" : c.days < 30 ? "text-amber-600" : "text-emerald-600"}`}>
                        {c.days < 0 ? `${Math.abs(c.days)}d ago` : `${c.days}d`}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[10px] text-[#64748b] font-mono">{c.issuer}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-2 h-2 rounded-full ${certStatusConfig[c.status].dot}`} />
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${certStatusConfig[c.status].badge}`}>{c.status}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Security Policies */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#e2e8f0]">
            <h2 className="text-base font-semibold text-[#0f172a]">Security Policies</h2>
            <p className="text-xs text-[#64748b] mt-0.5">Fleet-wide auth, encryption, and compliance rules</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e2e8f0] bg-[#f8fafc]">
                  {["Policy ID", "Name", "Scope", "Devices Affected", "Rule", "Updated", "Status"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-[#64748b] px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {policies.map((p) => (
                  <tr key={p.id} className="border-b border-[#f1f5f9] hover:bg-[#fafafa] cursor-pointer transition-colors">
                    <td className="px-4 py-3 text-[10px] font-mono text-[#E7000B] font-semibold">{p.id}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-[#0f172a]">{p.name}</td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{p.scope}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-[#334155]">{p.devices.toLocaleString()}</td>
                    <td className="px-4 py-3 text-[10px] text-[#64748b] font-mono">{p.rule}</td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{p.updated}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${policyStatusConfig[p.status]}`}>{p.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* CA Hierarchy */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { name: "MT Root CA v3", type: "Root CA", devices: "2,097,847", algo: "RSA-4096", expires: "2035-01-01", status: "Active", color: "#059669", bg: "#D1FAE5" },
            { name: "MT Root CA v2", type: "Root CA (Legacy)", devices: "284,000", algo: "RSA-2048", expires: "2028-06-01", status: "Retiring", color: "#F59E0B", bg: "#FEF3C7" },
            { name: "MT Intermediate CA", type: "Intermediate CA", devices: "All", algo: "RSA-4096", expires: "2030-01-01", status: "Active", color: "#2563EB", bg: "#DBEAFE" },
          ].map((ca) => (
            <div key={ca.name} className="bg-white border border-[#e2e8f0] rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: ca.bg }}>
                  <Lock size={16} style={{ color: ca.color }} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0f172a]">{ca.name}</p>
                  <p className="text-[10px] text-[#64748b]">{ca.type}</p>
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-[#64748b]">Algorithm</span>
                  <span className="font-mono font-semibold text-[#334155]">{ca.algo}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#64748b]">Devices</span>
                  <span className="font-semibold text-[#334155]">{ca.devices}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#64748b]">Expires</span>
                  <span className="font-semibold text-[#334155]">{ca.expires}</span>
                </div>
                <div className="flex justify-between text-xs items-center pt-1">
                  <span className="text-[#64748b]">Status</span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border" style={{ color: ca.color, backgroundColor: ca.bg, borderColor: ca.color + "40" }}>{ca.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
