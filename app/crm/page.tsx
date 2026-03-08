import PageHeader from "@/components/layout/PageHeader";
import StatCard from "@/components/ui/StatCard";
import { MessageSquare, Clock, CheckCircle, AlertCircle, User, Phone, Mail, Shield, Star, TrendingUp, Filter, Plus } from "lucide-react";

const cases = [
  { id: "CS-4821", customer: "James Rivera", product: "TC Helicon VoiceLive 3", issue: "Firmware update failed — device unresponsive", priority: "High", status: "Escalated", channel: "Discord", time: "8m ago", brand: "TC Helicon" },
  { id: "CS-4820", customer: "Sarah Chen", product: "Behringer X32 Producer", issue: "Phantom power not working on channels 9-16", priority: "Medium", status: "In Progress", channel: "Email", time: "23m ago", brand: "Behringer" },
  { id: "CS-4819", customer: "Marcus Webb", product: "MIDAS M32", issue: "Scene recall corrupting snapshot", priority: "High", status: "Awaiting Parts", channel: "Phone", time: "1h ago", brand: "MIDAS" },
  { id: "CS-4818", customer: "Priya Nair", product: "Turbosound Milan M15", issue: "Intermittent crackling at high SPL", priority: "Low", status: "Resolved", channel: "Email", time: "2h ago", brand: "Turbosound" },
  { id: "CS-4817", customer: "Tom Bradley", product: "Klark Teknik KT-DN370", issue: "Warranty claim — unit DOA on arrival", priority: "Medium", status: "Warranty Approved", channel: "Portal", time: "3h ago", brand: "Klark Teknik" },
  { id: "CS-4816", customer: "Alicia Monroe", product: "TC Electronic BG250", issue: "Bass amp hum at 60Hz", priority: "Low", status: "Pending Customer", channel: "Telegram", time: "4h ago", brand: "TC Electronic" },
];

const channels = [
  { name: "Discord", count: 248, color: "#5865F2", icon: "💬" },
  { name: "Email", count: 612, color: "#2563EB", icon: "✉️" },
  { name: "Telegram", count: 143, color: "#0088cc", icon: "📱" },
  { name: "Phone", count: 89, color: "#059669", icon: "📞" },
  { name: "Portal", count: 341, color: "#E7000B", icon: "🌐" },
];

const priorityColor: Record<string, string> = {
  High: "bg-rose-50 text-rose-700 border-rose-200",
  Medium: "bg-amber-50 text-amber-700 border-amber-200",
  Low: "bg-slate-50 text-slate-600 border-slate-200",
};

const statusColor: Record<string, string> = {
  Escalated: "bg-rose-50 text-rose-700 border-rose-200",
  "In Progress": "bg-blue-50 text-blue-700 border-blue-200",
  "Awaiting Parts": "bg-amber-50 text-amber-700 border-amber-200",
  Resolved: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Warranty Approved": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Pending Customer": "bg-slate-50 text-slate-600 border-slate-200",
};

export default function CRMPage() {
  return (
    <div>
      <PageHeader title="CRM & Support" subtitle="Customer relationships, cases, and service channels">
        <button className="flex items-center gap-2 px-4 py-2 bg-[#E7000B] text-white text-sm font-medium rounded-full hover:bg-[#CF000A] transition-colors">
          <Plus size={14} />
          New Case
        </button>
      </PageHeader>
      <div className="p-8 space-y-6">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Open Cases" value="1,847" change="↑ 12% this week" changeType="down" icon={AlertCircle} />
          <StatCard label="Avg Resolution Time" value="4.2h" change="↓ 0.8h improvement" changeType="up" icon={Clock} iconColor="#F59E0B" iconBg="#FEF3C7" />
          <StatCard label="CSAT Score" value="4.7/5" change="↑ from 4.4 last month" changeType="up" icon={Star} iconColor="#7C3AED" iconBg="#F5F3FF" />
          <StatCard label="Resolved Today" value="284" change="91% first-contact" changeType="up" icon={CheckCircle} iconColor="#059669" iconBg="#D1FAE5" />
        </div>

        {/* Channels */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl p-6">
          <h2 className="text-base font-semibold text-[#0f172a] mb-4">Support Channels</h2>
          <div className="grid grid-cols-5 gap-4">
            {channels.map((ch) => (
              <div key={ch.name} className="text-center p-4 bg-[#f8fafc] rounded-xl border border-[#e2e8f0]">
                <div className="text-2xl mb-2">{ch.icon}</div>
                <p className="text-sm font-semibold text-[#0f172a]">{ch.name}</p>
                <p className="text-xl font-bold mt-1" style={{ color: ch.color }}>{ch.count}</p>
                <p className="text-[10px] text-[#94a3b8]">open cases</p>
              </div>
            ))}
          </div>
        </div>

        {/* Cases Table */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#e2e8f0] flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#0f172a]">Active Cases</h2>
              <p className="text-xs text-[#64748b] mt-0.5">Real-time case management — AGT.CRM assisted</p>
            </div>
            <button className="flex items-center gap-2 px-3 py-1.5 text-xs text-[#64748b] border border-[#e2e8f0] rounded-lg hover:bg-[#f8fafc]">
              <Filter size={12} />
              Filter
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e2e8f0] bg-[#f8fafc]">
                  {["Case ID", "Customer", "Product", "Issue", "Priority", "Status", "Channel", "Time"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-[#64748b] px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cases.map((c, i) => (
                  <tr key={c.id} className={`border-b border-[#f1f5f9] hover:bg-[#fafafa] cursor-pointer transition-colors ${i === 0 ? "bg-rose-50/30" : ""}`}>
                    <td className="px-4 py-3 text-xs font-mono font-semibold text-[#E7000B]">{c.id}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-[#E7000B] rounded-full flex items-center justify-center text-[9px] text-white font-bold">
                          {c.customer.split(" ").map(n => n[0]).join("")}
                        </div>
                        <span className="text-xs font-medium text-[#0f172a]">{c.customer}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{c.product}</td>
                    <td className="px-4 py-3 text-xs text-[#334155] max-w-48 truncate">{c.issue}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${priorityColor[c.priority]}`}>{c.priority}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${statusColor[c.status]}`}>{c.status}</span>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#64748b]">{c.channel}</td>
                    <td className="px-4 py-3 text-[10px] text-[#94a3b8]">{c.time}</td>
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
