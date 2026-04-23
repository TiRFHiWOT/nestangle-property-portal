import { ChevronDown, Bell, Settings, LogOut, Search } from "lucide-react";
import { Logo } from "@/components/global/Logo";
import Link from "next/link";

interface DashboardHeaderProps {
  propertyName: string;
  userName: string;
  userRole: string;
  className?: string;
}

export function DashboardHeader({ propertyName, userName, userRole, className = "" }: DashboardHeaderProps) {
  return (
    <header className={`bg-white border-b border-slate-100 sticky top-0 z-50 ${className}`}>
      <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8 h-full">
          <div className="flex items-center gap-2 cursor-pointer group">
            <span className="text-[14px] font-bold text-secondary whitespace-nowrap">{propertyName}</span>
            <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-primary transition-colors" />
          </div>

          {/* Command Palette Style Search */}
          <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-slate-50 border border-slate-100 rounded-lg w-[320px] group focus-within:border-primary/30 transition-all">
            <Search className="w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search renters, passes..." 
              className="bg-transparent border-none outline-none text-[13px] font-medium text-slate-600 placeholder:text-slate-400 w-full"
            />
            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[10px] font-bold text-slate-400">
              <span className="text-[12px]">⌘</span>K
            </div>
          </div>
        </div>


        <div className="flex items-center gap-6 h-full">
          <div className="flex items-center gap-5 text-[13px] font-bold">
            <div className="flex items-center gap-1.5 whitespace-nowrap">
               <span className="text-secondary">{userName}</span>
               <span className="text-slate-300 font-medium">—</span>
               <span className="text-slate-400">{userRole}</span>
            </div>
          </div>
          <div className="flex items-center gap-3 border-l border-slate-100 pl-6 h-8">
            <button className="text-slate-400 hover:text-primary transition-colors p-1.5 hover:bg-slate-50 rounded-lg relative">
              <Bell className="w-5 h-5" />
              <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
            </button>
            <button className="text-slate-400 hover:text-primary transition-colors p-1.5 hover:bg-slate-50 rounded-lg"><Settings className="w-5 h-5" /></button>
            <div className="w-9 h-9 rounded-full bg-[#F0F3FF] flex items-center justify-center text-primary font-bold text-[13px] border border-primary/10 shadow-sm cursor-pointer hover:scale-105 transition-transform">
              {userName.split(' ').map(n => n[0]).join('')}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
