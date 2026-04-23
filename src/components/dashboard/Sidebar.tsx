"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutGrid, 
  Clock, 
  Download, 
  LogOut,
  Building2,
  ChevronDown
} from "lucide-react";
import { Logo } from "@/components/global/Logo";

interface SidebarProps {
  propertyName: string;
  userName: string;
  userRole: string;
}

export function Sidebar({ propertyName, userName, userRole }: SidebarProps) {
  const pathname = usePathname();

  const navItems = [
    {
      label: "Dashboard",
      href: "/dashboard",
      icon: LayoutGrid,
      isActive: pathname === "/dashboard"
    },
    {
      label: "Visit History",
      href: "/dashboard/visit-history",
      icon: Clock,
      isActive: pathname === "/dashboard/visit-history"
    },
    {
      label: "Export Data",
      href: "/dashboard/export",
      icon: Download,
      isActive: pathname === "/dashboard/export"
    }
  ];

  return (
    <aside className="w-[280px] h-screen bg-[#0C0E28] border-r border-slate-800 flex flex-col fixed left-0 top-0 z-[60] overflow-hidden">
      {/* Glassmorphism Background Overlay */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-md pointer-events-none" />
      
      <div className="relative z-10 flex flex-col h-full">
        {/* Brand & Logo */}
        <div className="p-8 pb-10">
          <Link href="/dashboard" className="block">
            <Logo color="white" />
          </Link>
        </div>

        {/* Current Property Card */}
        <div className="px-6 mb-10">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-2 group hover:bg-white/[0.08] transition-all cursor-default">
            <p className="text-[10px] font-extrabold text-slate-500 tracking-[0.2em] uppercase">Current Property</p>
            <div className="flex items-center justify-between">
              <h3 className="text-[13px] font-bold leading-tight text-white/90">{propertyName}</h3>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500 group-hover:text-white transition-colors" />
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex items-center gap-4 px-5 py-3.5 rounded-xl text-[13px] font-bold transition-all relative group
                ${item.isActive 
                  ? "text-white" 
                  : "text-slate-400 hover:text-white"
                }
              `}
            >
              {item.isActive && (
                <div className="absolute left-0 w-1 h-6 bg-[#312ECB] rounded-r-full shadow-[0_0_12px_rgba(49,46,203,0.6)]" />
              )}
              <item.icon className={`w-[18px] h-[18px] ${item.isActive ? "text-[#312ECB]" : "text-slate-500 group-hover:text-slate-300"}`} />
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Bottom Profile */}
        <div className="p-6 border-t border-white/5 space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-full bg-[#312ECB]/20 flex items-center justify-center text-xs font-bold text-[#312ECB] border border-[#312ECB]/30 ring-4 ring-[#312ECB]/5">
              {userName.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-[13px] font-bold text-white/90 truncate">{userName}</p>
              <p className="text-[11px] font-medium text-slate-500">{userRole}</p>
            </div>
          </div>
          
          <button className="flex items-center gap-4 px-5 py-3 w-full text-slate-400 hover:text-white text-[13px] font-bold transition-colors group">
            <LogOut className="w-[18px] h-[18px] text-slate-500 group-hover:text-amber-500 transition-colors" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}
