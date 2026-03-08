import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  changeType?: "up" | "down" | "neutral";
  icon: LucideIcon;
  iconColor?: string;
  iconBg?: string;
}

export default function StatCard({
  label,
  value,
  change,
  changeType = "neutral",
  icon: Icon,
  iconColor = "#E7000B",
  iconBg = "#FFF1F2",
}: StatCardProps) {
  return (
    <div
      className="bg-white border border-[#e2e8f0] rounded-2xl p-5 card-hover relative overflow-hidden"
      style={{ boxShadow: "0 1px 4px rgba(15,23,42,0.05)" }}
    >
      {/* Subtle top-edge accent that shifts with changeType */}
      <div
        className="absolute top-0 left-5 right-5 h-[2px] rounded-b-full"
        style={{
          background:
            changeType === "up"
              ? "linear-gradient(90deg, transparent, #059669, transparent)"
              : changeType === "down"
              ? "linear-gradient(90deg, transparent, #e11d48, transparent)"
              : "transparent",
          opacity: 0.6,
        }}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          {/* Label */}
          <p className="text-[11px] font-semibold text-[#94a3b8] uppercase tracking-[0.08em] leading-tight">
            {label}
          </p>

          {/* Value */}
          <p className="text-[26px] font-semibold text-[#0f172a] mt-2 leading-none tracking-tight">
            {value}
          </p>

          {/* Change badge */}
          {change && (
            <span
              className={`inline-flex items-center gap-1 mt-2.5 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                changeType === "up"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : changeType === "down"
                  ? "bg-rose-50 text-rose-700 border-rose-200"
                  : "bg-[#f8fafc] text-[#64748b] border-[#e2e8f0]"
              }`}
            >
              {changeType === "up" ? "↑" : changeType === "down" ? "↓" : "–"}{" "}
              {change}
            </span>
          )}
        </div>

        {/* Icon */}
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            backgroundColor: iconBg,
            boxShadow: `0 2px 10px ${iconColor}20`,
          }}
        >
          <Icon size={18} style={{ color: iconColor }} />
        </div>
      </div>
    </div>
  );
}
