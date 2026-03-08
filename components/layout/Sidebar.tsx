"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Users, ShoppingCart, Handshake,
  Factory, TrendingUp, Music, Brain, Settings,
  Cpu, Layers, RefreshCw, Activity, Server, Shield, Code2, Terminal,
} from "lucide-react";

const platformNav = [
  { href: "/",             icon: LayoutDashboard, label: "ME Dashboard",    badge: null    },
  { href: "/crm",          icon: Users,           label: "CRM & Support",   badge: "12"    },
  { href: "/ecommerce",    icon: ShoppingCart,    label: "E-Commerce",      badge: null    },
  { href: "/partners",     icon: Handshake,       label: "Partner Portal",  badge: "3"     },
  { href: "/factory",      icon: Factory,         label: "Factory MES",     badge: null    },
  { href: "/supply-chain", icon: TrendingUp,      label: "Demand & SCM",    badge: null    },
  { href: "/tribe",        icon: Music,           label: "Tribe Platform",  badge: "New"   },
  { href: "/ai-hub",       icon: Brain,           label: "AI Intelligence", badge: "35"    },
];

const iotNav = [
  { href: "/devices",        icon: Cpu,      label: "Device Registry",  badge: "2.4M" },
  { href: "/digital-twins",  icon: Layers,   label: "Digital Twins",    badge: null   },
  { href: "/firmware",       icon: RefreshCw,label: "Firmware & OTA",   badge: "2"    },
  { href: "/telemetry",      icon: Activity, label: "Telemetry",        badge: null   },
  { href: "/fleet",          icon: Server,   label: "Fleet Management", badge: "23"   },
  { href: "/iot-security",   icon: Shield,   label: "IoT Security",     badge: "47K"  },
  { href: "/remote-actions", icon: Terminal, label: "Remote Actions",   badge: null   },
  { href: "/developer",      icon: Code2,    label: "Developer Hub",    badge: null   },
];

function SectionLabel({ children, first }: { children: string; first?: boolean }) {
  return (
    <div className={`flex items-center gap-2 px-3 pb-1.5 ${first ? "pt-2" : "pt-5"}`}>
      <span className="w-2 h-px bg-[#E7000B]/40 flex-shrink-0" />
      <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#94a3b8]">
        {children}
      </span>
      <span className="flex-1 h-px bg-[#e2e8f0]" />
    </div>
  );
}

function NavItem({
  href, icon: Icon, label, badge, pathname,
}: {
  href: string; icon: React.ElementType; label: string; badge: string | null; pathname: string;
}) {
  const active = pathname === href;
  return (
    <Link
      href={href}
      className={`
        relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
        transition-all duration-200 group
        ${active
          ? "sidebar-nav-active text-[#E7000B]"
          : "text-[#64748b] hover:text-[#0f172a] hover:bg-[#f1f5f9]"
        }
      `}
    >
      {/* Left-edge accent on active */}
      {active && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-[18px] bg-[#E7000B] rounded-r-full" />
      )}
      <Icon
        size={15}
        className={`flex-shrink-0 transition-colors duration-200 ${
          active ? "text-[#E7000B]" : "text-[#94a3b8] group-hover:text-[#E7000B]"
        }`}
      />
      <span className="flex-1 leading-none">{label}</span>
      {badge && (
        <span className={`
          text-[9px] font-bold px-1.5 py-0.5 rounded-full tabular-nums
          ${badge === "New"
            ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
            : active
              ? "bg-[#FFF1F2] text-[#E7000B] border border-[#FECDD3]"
              : "bg-[#f1f5f9] text-[#64748b] border border-[#e2e8f0]"
          }
        `}>
          {badge}
        </span>
      )}
    </Link>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside
      className="w-64 flex flex-col h-screen flex-shrink-0 bg-white border-r border-[#e2e8f0]"
      style={{ boxShadow: "2px 0 12px rgba(15,23,42,0.04)" }}
    >
      {/* Logo */}
      <div className="px-5 pt-5 pb-4 border-b border-[#e2e8f0]">
        <div className="mt-logo" style={{ width: 130, height: 32 }} />
        <div className="flex items-center gap-2.5 mt-2.5">
          <span className="text-[9px] font-semibold text-[#94a3b8] tracking-[0.12em] uppercase">
            Cloud Platform 4.5
          </span>
          <span className="flex items-center gap-1.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="live-dot absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
            </span>
            <span className="text-[9px] font-bold text-emerald-600 tracking-wider">LIVE</span>
          </span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-2 overflow-y-auto sidebar-scroll">
        <SectionLabel first>Business Platform</SectionLabel>
        {platformNav.map((item) => (
          <NavItem key={item.href} {...item} pathname={pathname} />
        ))}

        <SectionLabel>IoT & Devices</SectionLabel>
        {iotNav.map((item) => (
          <NavItem key={item.href} {...item} pathname={pathname} />
        ))}
      </nav>

      {/* Gradient fade + footer */}
      <div className="relative">
        <div className="absolute -top-8 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent pointer-events-none" />
        <div className="px-3 pb-4 pt-1 border-t border-[#e2e8f0] space-y-0.5">
          <Link
            href="/settings"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#64748b] hover:text-[#0f172a] hover:bg-[#f1f5f9] transition-all group"
          >
            <Settings size={15} className="settings-gear group-hover:text-[#E7000B] flex-shrink-0 text-[#94a3b8]" />
            <span>Settings</span>
          </Link>
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg">
            <div className="relative flex-shrink-0">
              <div className="w-7 h-7 bg-gradient-to-br from-[#E7000B] to-[#950007] rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-[0_0_14px_rgba(231,0,11,0.2)]">
                ME
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-emerald-500 rounded-full border-[1.5px] border-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[#0f172a] text-xs font-medium truncate">Platform Admin</div>
              <div className="text-[#94a3b8] text-[10px] truncate">admin@musictribe.com</div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
