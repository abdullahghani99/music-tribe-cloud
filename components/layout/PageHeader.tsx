import { Bell, Search } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export default function PageHeader({ title, subtitle, children }: PageHeaderProps) {
  return (
    <div
      className="px-8 py-5 flex items-center justify-between sticky top-0 z-10"
      style={{
        background: "rgba(255,255,255,0.72)",
        backdropFilter: "blur(12px) saturate(1.6)",
        WebkitBackdropFilter: "blur(12px) saturate(1.6)",
        borderBottom: "1px solid rgba(226,232,240,0.7)",
        boxShadow: "0 1px 0 rgba(231,0,11,0.04), 0 4px 16px rgba(15,23,42,0.04)",
      }}
    >
      <div>
        <h1 className="text-xl font-semibold text-[#0f172a] tracking-tight">{title}</h1>
        {subtitle && (
          <p className="text-sm text-[#64748b] mt-0.5 leading-snug">{subtitle}</p>
        )}
      </div>
      <div className="flex items-center gap-3">
        {children}
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-9 pr-4 py-2 text-sm border border-[#e2e8f0] rounded-lg bg-white/60 text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#E7000B]/20 focus:border-[#E7000B] w-52 transition-all"
          />
        </div>
        <button className="relative p-2 text-[#64748b] hover:text-[#0f172a] hover:bg-[#f8fafc] rounded-lg border border-[#e2e8f0] transition-colors">
          <Bell size={15} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#E7000B] rounded-full shadow-[0_0_6px_rgba(231,0,11,0.5)]" />
        </button>
      </div>
    </div>
  );
}
