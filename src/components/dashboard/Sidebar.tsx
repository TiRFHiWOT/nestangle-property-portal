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
    <aside className="fixed left-6 top-6 bottom-6 w-[280px] bg-[#0C0E28] border border-slate-800 shadow-[0_20px_50px_rgba(0,0,0,0.3)] rounded-[32px] z-[60] overflow-hidden flex flex-col font-outfit">
      {/* Subtle Inner Glow */}
      <div className="absolute inset-0 bg-white/[0.02] pointer-events-none" />
      
      <div className="relative z-10 flex flex-col h-full">
        {/* Brand & Logo */}
        <div className="p-10 pb-8">
          <Link href="/dashboard" className="block active:scale-95 transition-transform">
            <Logo color="white" className="opacity-90" />
          </Link>
        </div>

        {/* Current Property Card - Modular Pane Style */}
        <div className="px-6 mb-8">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-2 group hover:bg-white/[0.08] transition-all cursor-default relative overflow-hidden">
            <p className="text-[10px] font-black text-slate-500 tracking-[0.2em] uppercase">Property Node</p>
            <div className="flex items-center justify-between relative z-10">
              <h3 className="text-[13px] font-bold leading-tight text-white/80">{propertyName}</h3>
              <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10B981] animate-pulse" />
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-1.5 font-outfit">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex items-center gap-4 px-5 py-3.5 rounded-xl text-[13px] font-bold transition-all relative group active:scale-95
                ${item.isActive 
                  ? "text-white bg-white/5 shadow-inner" 
                  : "text-slate-500 hover:text-white"
                }
              `}
            >
              {item.isActive && (
                <>
                  <div className="absolute left-0 w-[3px] h-6 bg-[#312ECB] rounded-r-full shadow-[0_0_15px_#312ECB]" />
                  <div className="absolute inset-0 bg-primary/5 rounded-xl pointer-events-none" />
                </>
              )}
              <item.icon className={`w-[19px] h-[19px] transition-colors ${item.isActive ? "text-[#312ECB]" : "text-slate-600 group-hover:text-slate-300"}`} />
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Bottom Profile */}
        <div className="p-6 border-t border-slate-800/60 space-y-6">
          <div className="flex items-center gap-3">
            <div className="relative group cursor-pointer active:scale-90 transition-transform">
               <div className="w-10 h-10 rounded-2xl bg-white/5 border border-slate-800 flex items-center justify-center text-xs font-bold text-slate-400 group-hover:border-primary/50 group-hover:text-white transition-all overflow-hidden">
                  {userName.split(' ').map(n => n[0]).join('')}
               </div>
               <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-[2px] border-[#0C0E28] rounded-full shadow-[0_0_8px_#10B981]" />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-[13px] font-bold text-white/90 truncate">{userName}</p>
              <p className="text-[11px] font-medium text-slate-600 tracking-tight">{userRole}</p>
            </div>
          </div>
          
          <button className="flex items-center gap-3 px-5 py-3.5 w-full bg-white/[0.03] border border-white/5 rounded-2xl text-slate-400 hover:text-white hover:bg-white/10 text-[13px] font-bold transition-all group active:scale-[0.98]">
            <LogOut className="w-[18px] h-[18px] text-slate-600 group-hover:text-rose-500 transition-colors" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}
