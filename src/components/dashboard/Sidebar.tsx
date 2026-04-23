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
    <aside className="w-[280px] h-screen bg-[#0C0E28] text-white flex flex-col fixed left-0 top-0 z-[60]">
      {/* Brand & Logo */}
      <div className="p-8 pb-10">
        <Link href="/dashboard" className="block">
          <Logo color="white" />
        </Link>
      </div>

      {/* Current Property Card */}
      <div className="px-6 mb-10">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
          <div className="space-y-1">
            <p className="text-[10px] font-extrabold text-slate-400 tracking-[0.2em] uppercase">Current Property</p>
            <h3 className="text-sm font-bold leading-tight">{propertyName}</h3>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`
              flex items-center gap-4 px-5 py-4 rounded-xl text-sm font-bold transition-all group
              ${item.isActive 
                ? "bg-[#312ECB] text-white shadow-lg shadow-indigo-900/20" 
                : "text-slate-400 hover:bg-white/5 hover:text-white"
              }
            `}
          >
            <item.icon className={`w-5 h-5 ${item.isActive ? "text-white" : "text-slate-500 group-hover:text-slate-300"}`} />
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Bottom Profile */}
      <div className="p-6 border-t border-white/5 space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-[#312ECB] flex items-center justify-center text-sm font-bold text-white border-2 border-white/10">
            {userName.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-bold truncate">{userName}</p>
            <p className="text-xs font-medium text-slate-500">{userRole}</p>
          </div>
        </div>
        
        <button className="flex items-center gap-4 px-5 py-3 w-full text-slate-400 hover:text-white text-sm font-bold transition-colors group">
          <LogOut className="w-5 h-5 text-slate-500 group-hover:text-slate-300" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
