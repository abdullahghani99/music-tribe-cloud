import PageHeader from "@/components/layout/PageHeader";
import {
  User, Bell, Shield, Key, Globe, Palette, Database, Webhook,
  Monitor, Mail, Smartphone, ChevronRight, CheckCircle, AlertTriangle,
} from "lucide-react";

const sections = [
  {
    id: "account",
    label: "Account",
    icon: User,
    items: [
      { label: "Full Name",        value: "Platform Admin",          type: "text"   },
      { label: "Email Address",    value: "admin@musictribe.com",    type: "email"  },
      { label: "Role",             value: "Super Admin",             type: "badge"  },
      { label: "Timezone",         value: "Asia/Dubai (UTC+4)",      type: "select" },
      { label: "Language",         value: "English (US)",            type: "select" },
    ],
  },
  {
    id: "security",
    label: "Security",
    icon: Shield,
    items: [
      { label: "Password",              value: "Last changed 14 days ago",  type: "action" },
      { label: "Two-Factor Auth",       value: "Enabled — Authenticator",   type: "toggle-on" },
      { label: "Active Sessions",       value: "3 devices",                 type: "action" },
      { label: "Login History",         value: "View last 30 days",         type: "action" },
    ],
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: Bell,
    items: [
      { label: "Device Alerts",         value: "Email + Push",  type: "select" },
      { label: "Firmware Updates",      value: "Email",         type: "select" },
      { label: "CRM Escalations",       value: "Push only",     type: "select" },
      { label: "AI Agent Reports",      value: "Email",         type: "select" },
      { label: "System Announcements",  value: "All channels",  type: "select" },
    ],
  },
  {
    id: "api",
    label: "API Keys",
    icon: Key,
    items: [
      { label: "Production Key",  value: "mtk_prod_••••••••••••3f8a",  type: "secret" },
      { label: "Staging Key",     value: "mtk_stg_••••••••••••9c2d",   type: "secret" },
      { label: "Read-Only Key",   value: "mtk_ro_••••••••••••1b77",    type: "secret" },
    ],
  },
  {
    id: "integrations",
    label: "Integrations",
    icon: Webhook,
    items: [
      { label: "Salesforce CRM",     value: "Connected",    type: "status-ok"  },
      { label: "Microsoft 365",      value: "Connected",    type: "status-ok"  },
      { label: "SAP ERP",            value: "Connected",    type: "status-ok"  },
      { label: "Slack",              value: "Not connected", type: "status-off" },
      { label: "PagerDuty",          value: "Not connected", type: "status-off" },
    ],
  },
  {
    id: "data",
    label: "Data & Privacy",
    icon: Database,
    items: [
      { label: "Data Retention",    value: "365 days",         type: "select" },
      { label: "Export My Data",    value: "Download archive", type: "action" },
      { label: "Audit Log Access",  value: "Enabled",          type: "toggle-on" },
      { label: "Analytics Sharing", value: "Disabled",         type: "toggle-off" },
    ],
  },
];

const channels = [
  { icon: Mail,        label: "Email",   addr: "admin@musictribe.com", status: "Verified"     },
  { icon: Smartphone,  label: "Mobile",  addr: "+971 50 ••• ••47",     status: "Verified"     },
  { icon: Monitor,     label: "Desktop", addr: "Browser push",         status: "Not enabled"  },
];

function FieldValue({ type, value }: { type: string; value: string }) {
  if (type === "badge") {
    return (
      <span className="text-xs font-semibold bg-[#FFF1F2] text-[#E7000B] border border-[#FECDD3] px-2.5 py-0.5 rounded-full">
        {value}
      </span>
    );
  }
  if (type === "secret") {
    return (
      <span className="font-mono text-sm text-[#334155] bg-[#f8fafc] border border-[#e2e8f0] px-3 py-1 rounded-lg">
        {value}
      </span>
    );
  }
  if (type === "toggle-on") {
    return (
      <div className="flex items-center gap-2">
        <span className="text-sm text-[#334155]">{value}</span>
        <div className="w-9 h-5 bg-[#E7000B] rounded-full relative flex-shrink-0">
          <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm" />
        </div>
      </div>
    );
  }
  if (type === "toggle-off") {
    return (
      <div className="flex items-center gap-2">
        <span className="text-sm text-[#334155]">{value}</span>
        <div className="w-9 h-5 bg-[#cbd5e1] rounded-full relative flex-shrink-0">
          <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm" />
        </div>
      </div>
    );
  }
  if (type === "status-ok") {
    return (
      <span className="flex items-center gap-1.5 text-sm text-[#059669]">
        <CheckCircle size={13} />
        {value}
      </span>
    );
  }
  if (type === "status-off") {
    return (
      <span className="flex items-center gap-1.5 text-sm text-[#94a3b8]">
        <AlertTriangle size={13} />
        {value}
      </span>
    );
  }
  if (type === "action") {
    return (
      <button className="flex items-center gap-1 text-sm text-[#2563EB] hover:text-[#1d4ed8] font-medium transition-colors">
        {value}
        <ChevronRight size={13} />
      </button>
    );
  }
  // text, email, select
  return <span className="text-sm text-[#334155]">{value}</span>;
}

export default function SettingsPage() {
  return (
    <div className="flex-1 flex flex-col min-h-screen bg-gradient-to-br from-[#f8fafc] via-white to-[rgba(254,226,226,0.3)]">
      <PageHeader title="Settings" subtitle="Manage your account, security, and platform preferences" />

      <main className="flex-1 p-6 max-w-4xl space-y-6">

        {/* Notification channels */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl p-6">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-8 h-8 rounded-lg bg-[#FFF1F2] flex items-center justify-center">
              <Globe size={15} className="text-[#E7000B]" />
            </div>
            <div>
              <div className="text-sm font-semibold text-[#0f172a]">Contact Channels</div>
              <div className="text-xs text-[#94a3b8]">Where notifications and alerts are delivered</div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {channels.map((ch) => (
              <div
                key={ch.label}
                className="flex items-start gap-3 p-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc]"
              >
                <div className="w-7 h-7 rounded-lg bg-white border border-[#e2e8f0] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <ch.icon size={13} className="text-[#64748b]" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#0f172a]">{ch.label}</div>
                  <div className="text-xs text-[#64748b] mt-0.5">{ch.addr}</div>
                  <div className={`text-[10px] font-medium mt-1 ${ch.status === "Verified" ? "text-[#059669]" : "text-[#94a3b8]"}`}>
                    {ch.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Settings sections */}
        {sections.map((section) => (
          <div key={section.id} className="bg-white border border-[#e2e8f0] rounded-2xl p-6">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-lg bg-[#FFF1F2] flex items-center justify-center">
                <section.icon size={15} className="text-[#E7000B]" />
              </div>
              <div className="text-sm font-semibold text-[#0f172a]">{section.label}</div>
            </div>
            <div className="space-y-0">
              {section.items.map((item, i) => (
                <div
                  key={item.label}
                  className={`flex items-center justify-between py-3 ${
                    i < section.items.length - 1 ? "border-b border-[#f1f5f9]" : ""
                  }`}
                >
                  <span className="text-sm text-[#64748b]">{item.label}</span>
                  <FieldValue type={item.type} value={item.value} />
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Appearance */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl p-6">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-8 h-8 rounded-lg bg-[#FFF1F2] flex items-center justify-center">
              <Palette size={15} className="text-[#E7000B]" />
            </div>
            <div className="text-sm font-semibold text-[#0f172a]">Appearance</div>
          </div>
          <div className="flex items-center gap-3">
            {["Light", "Dark", "System"].map((mode) => (
              <button
                key={mode}
                className={`flex-1 py-3 rounded-xl text-sm font-medium border transition-all ${
                  mode === "Light"
                    ? "bg-[#FFF1F2] border-[#FECDD3] text-[#E7000B]"
                    : "bg-[#f8fafc] border-[#e2e8f0] text-[#64748b] hover:border-[#cbd5e1]"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {/* Save */}
        <div className="flex justify-end gap-3 pb-6">
          <button className="bg-white border border-[#cbd5e1] text-[#334155] rounded-lg px-5 py-2.5 text-sm font-medium hover:bg-[#f8fafc] transition-colors">
            Reset to Defaults
          </button>
          <button className="bg-[#E7000B] text-white rounded-full px-6 py-2.5 text-sm font-medium hover:bg-[#CF000A] transition-colors">
            Save Changes
          </button>
        </div>

      </main>
    </div>
  );
}
