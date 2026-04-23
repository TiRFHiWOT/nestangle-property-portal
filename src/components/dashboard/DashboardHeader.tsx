import { ChevronDown, Bell, Settings, LogOut } from "lucide-react";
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
      <div className="max-w-[1400px] mx-auto px-6 h-[68px] flex items-center justify-between">
        <div className="flex items-center h-full gap-4">
          <div className="flex items-center gap-2 cursor-pointer group h-full">
            <span className="text-[14px] font-bold text-secondary whitespace-nowrap">{propertyName}</span>
            <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-primary transition-colors" />
          </div>
        </div>


        <div className="flex items-center gap-6 h-full">
          <div className="flex items-center gap-5 text-[13px] font-bold">
            <div className="flex items-center gap-1.5 whitespace-nowrap">
               <span className="text-secondary">{userName}</span>
               <span className="text-slate-300 font-medium">—</span>
               <span className="text-slate-400">{userRole}</span>
            </div>
            <button className="text-[#312ECB] hover:opacity-80 transition-opacity whitespace-nowrap">Sign Out</button>
          </div>
          <div className="flex items-center gap-3 border-l border-slate-100 pl-6 h-8">
            <button className="text-slate-400 hover:text-primary transition-colors p-1.5 hover:bg-slate-50 rounded-lg"><Bell className="w-5 h-5" /></button>
            <button className="text-slate-400 hover:text-primary transition-colors p-1.5 hover:bg-slate-50 rounded-lg"><Settings className="w-5 h-5" /></button>
            <div className="w-9 h-9 rounded-full bg-[#E0E7FF] flex items-center justify-center text-primary font-bold text-[13px] border-2 border-white shadow-sm cursor-pointer hover:scale-105 transition-transform">
              {userName.split(' ').map(n => n[0]).join('')}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
