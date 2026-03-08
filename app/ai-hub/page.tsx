import PageHeader from "@/components/layout/PageHeader";
import StatCard from "@/components/ui/StatCard";
import { Brain, Zap, Activity, Shield, CheckCircle, AlertCircle, BarChart3, Settings, Play, Pause } from "lucide-react";

const agents = [
  { id: "AGT.ORCH", name: "Orchestrator Agent", description: "Master coordinator — routes tasks to all specialist agents", layer: "L4", status: "Active", tasks: 847, successRate: 99.2, latency: "12ms", model: "Claude Sonnet 4.6", category: "Core" },
  { id: "AGT.CRM", name: "Customer Relations Agent", description: "Handles support triage, warranty assessment, and empathetic responses", layer: "L5", status: "Active", tasks: 412, successRate: 98.7, latency: "284ms", model: "Claude Sonnet 4.6", category: "Customer" },
  { id: "AGT.DEMA", name: "Demand Forecasting Agent", description: "AI-powered demand planning, inventory optimization, and supply signals", layer: "L4", status: "Active", tasks: 203, successRate: 97.1, latency: "1.2s", model: "Claude Opus 4.6", category: "Operations" },
  { id: "AGT.GOVR", name: "Governance Agent", description: "Policy-as-Code enforcement, compliance monitoring, ESR tracking", layer: "L7", status: "Active", tasks: 91, successRate: 100, latency: "48ms", model: "Claude Haiku 4.5", category: "Governance" },
  { id: "AGT.FACT", name: "Factory Intelligence Agent", description: "Production line monitoring, quality control, predictive maintenance", layer: "L4", status: "Active", tasks: 1204, successRate: 99.8, latency: "84ms", model: "Claude Sonnet 4.6", category: "Operations" },
  { id: "AGT.COMPLY", name: "Compliance Agent", description: "Regulatory compliance across 47 countries, TP pricing, transfer pricing", layer: "L7", status: "Active", tasks: 148, successRate: 100, latency: "220ms", model: "Claude Opus 4.6", category: "Governance" },
  { id: "AGT.MARK", name: "Marketing Intelligence Agent", description: "Campaign optimization, creator analytics, fan engagement scoring", layer: "L5", status: "Active", tasks: 284, successRate: 96.4, latency: "840ms", model: "Claude Sonnet 4.6", category: "Customer" },
  { id: "AGT.SCM", name: "Supply Chain Agent", description: "Supplier intelligence, logistics optimization, risk assessment", layer: "L3", status: "Active", tasks: 184, successRate: 98.2, latency: "420ms", model: "Claude Sonnet 4.6", category: "Operations" },
  { id: "AGT.PRICE", name: "Dynamic Pricing Agent", description: "Real-time price optimization across channels and regions", layer: "L5", status: "Active", tasks: 4821, successRate: 99.6, latency: "42ms", model: "Claude Haiku 4.5", category: "Operations" },
  { id: "AGT.QC", name: "Quality Control Agent", description: "Computer vision QC, defect detection, ISO compliance", layer: "L4", status: "Active", tasks: 8421, successRate: 99.9, latency: "180ms", model: "Claude Sonnet 4.6", category: "Operations" },
  { id: "AGT.TRIBE", name: "Tribe Platform Agent", description: "Creator-fan matching, content recommendations, community health", layer: "L5", status: "Active", tasks: 12840, successRate: 97.8, latency: "340ms", model: "Claude Sonnet 4.6", category: "Customer" },
  { id: "AGT.SEC", name: "Security Agent", description: "Threat detection, zero-trust enforcement, anomaly monitoring", layer: "L1", status: "Active", tasks: 284920, successRate: 100, latency: "8ms", model: "Claude Haiku 4.5", category: "Core" },
];

const recentTasks = [
  { agent: "AGT.CRM", task: "Warranty assessment — Behringer X32 #CS-4821", result: "Approved — in warranty. Dispatching replacement.", time: "2m ago", status: "Success" },
  { agent: "AGT.DEMA", task: "Q2 demand forecast — MIDAS product family", result: "Demand up 18%. Recommending 2,400 unit build order.", time: "8m ago", status: "Success" },
  { agent: "AGT.FACT", task: "Line C maintenance alert — Jiangmen facility", result: "Predictive model flagged bearing wear. Scheduled 4h maintenance.", time: "15m ago", status: "Success" },
  { agent: "AGT.GOVR", task: "Transfer pricing review — EU entities Q1 2026", result: "All 23 intercompany transactions compliant.", time: "1h ago", status: "Success" },
  { agent: "AGT.PRICE", task: "Dynamic pricing — Turbosound Milan M15 UK market", result: "Price adjusted €849 → €899 based on competitor delta.", time: "2h ago", status: "Success" },
];

const categoryColor: Record<string, string> = {
  Core: "bg-[#0f172a] text-white border-[#334155]",
  Customer: "bg-[#DBEAFE] text-[#1E40AF] border-[#93C5FD]",
  Operations: "bg-[#D1FAE5] text-[#065F46] border-[#6EE7B7]",
  Governance: "bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]",
};

export default function AIHubPage() {
  return (
    <div>
      <PageHeader title="AI Intelligence Hub" subtitle="L4 Intelligence layer — 35 agents · 53 subdivisions · AGT.ORCH orchestrated" />
      <div className="p-8 space-y-6">

        {/* Intelligence Overview Banner */}
        <div className="bg-[#0f172a] rounded-2xl p-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#E7000B]/5 to-[#7C3AED]/10" />
          <div className="relative grid grid-cols-5 gap-6">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-3">
                <Brain size={16} className="text-[#E7000B]" />
                <span className="text-xs font-semibold text-[#E7000B] uppercase tracking-wider">Empower Tribe 4.5 · AI Native</span>
              </div>
              <h2 className="text-xl font-semibold text-white mb-2">We don't just use AI. We're built on it.</h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                35 specialized agents working across all 7 platform layers — 
                from factory floors to fan experiences. All orchestrated by AGT.ORCH. 
                All auditable. All accountable to our people.
              </p>
            </div>
            {[
              { label: "Total Agent Tasks Today", value: "318,475", color: "text-white" },
              { label: "Avg Success Rate", value: "99.1%", color: "text-emerald-400" },
              { label: "Avg Response Latency", value: "184ms", color: "text-blue-400" },
              { label: "Active Agent Models", value: "3 Claude tiers", color: "text-purple-400" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col justify-center">
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Active Agents" value="35" change="All operational" changeType="up" icon={Brain} />
          <StatCard label="Tasks Completed" value="318K" change="Today across all agents" changeType="up" icon={Zap} iconColor="#7C3AED" iconBg="#F5F3FF" />
          <StatCard label="Overall Success Rate" value="99.1%" change="Industry 4.5 standard" changeType="up" icon={CheckCircle} iconColor="#059669" iconBg="#D1FAE5" />
          <StatCard label="Governance Checks" value="100%" change="AGT.GOVR + AGT.COMPLY" changeType="up" icon={Shield} iconColor="#F59E0B" iconBg="#FEF3C7" />
        </div>

        {/* Agent Grid */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#e2e8f0]">
            <h2 className="text-base font-semibold text-[#0f172a]">Agent Registry — L4 Intelligence Layer</h2>
            <p className="text-xs text-[#64748b] mt-0.5">All agents monitored by AGT.ORCH · Claude API powered · Fully auditable</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e2e8f0] bg-[#f8fafc]">
                  {["Agent ID", "Name", "Description", "Layer", "Category", "Tasks", "Success Rate", "Latency", "Model", "Status"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-[#64748b] px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {agents.map((a) => (
                  <tr key={a.id} className="border-b border-[#f1f5f9] hover:bg-[#fafafa] transition-colors">
                    <td className="px-4 py-3 text-xs font-mono font-bold text-[#E7000B]">{a.id}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-[#0f172a] whitespace-nowrap">{a.name}</td>
                    <td className="px-4 py-3 text-xs text-[#64748b] max-w-56">{a.description}</td>
                    <td className="px-4 py-3">
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-[#f8fafc] border border-[#e2e8f0] rounded text-[#334155]">{a.layer}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${categoryColor[a.category]}`}>{a.category}</span>
                    </td>
                    <td className="px-4 py-3 text-xs font-medium text-[#334155]">{a.tasks.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-semibold ${a.successRate >= 99 ? "text-emerald-600" : a.successRate >= 97 ? "text-amber-600" : "text-rose-600"}`}>
                        {a.successRate}%
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#64748b] font-mono">{a.latency}</td>
                    <td className="px-4 py-3 text-[10px] text-[#64748b]">{a.model}</td>
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-600">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                        Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Tasks */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#e2e8f0]">
            <h2 className="text-base font-semibold text-[#0f172a]">Recent Agent Tasks</h2>
            <p className="text-xs text-[#64748b] mt-0.5">Full audit trail · Every decision logged · Human-in-loop for high-stakes actions</p>
          </div>
          <div className="divide-y divide-[#f1f5f9]">
            {recentTasks.map((t, i) => (
              <div key={i} className="px-6 py-4 flex items-start gap-4 hover:bg-[#fafafa] transition-colors">
                <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-mono font-bold text-[#E7000B] bg-[#FFF1F2] border border-[#FECDD3] px-2 py-0.5 rounded">{t.agent}</span>
                    <span className="text-xs font-medium text-[#0f172a]">{t.task}</span>
                  </div>
                  <p className="text-xs text-[#64748b] leading-relaxed">{t.result}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border bg-emerald-50 text-emerald-700 border-emerald-200">{t.status}</span>
                  <p className="text-[10px] text-[#94a3b8] mt-1">{t.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
