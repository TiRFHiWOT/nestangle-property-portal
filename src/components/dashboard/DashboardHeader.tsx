"use client";

import { ChevronDown, Bell, Settings, LogOut, Search, Command, Menu } from "lucide-react";
import { Logo } from "@/components/global/Logo";
import Link from "next/link";
import { useState } from "react";

interface DashboardHeaderProps {
  propertyName: string;
  userName: string;
  userRole: string;
  className?: string;
  onMenuClick?: () => void;
}

export function DashboardHeader({ propertyName, userName, userRole, className = "", onMenuClick }: DashboardHeaderProps) {
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  return (
    <header className={`bg-white/80 backdrop-blur-xl border-b border-slate-200/60 sticky top-0 z-50 h-20 flex items-center ${className}`}>
      <div className="w-full flex items-center justify-between gap-4 md:gap-8 px-6 md:px-10">
        
        {/* Mobile Menu Toggle */}
        <button 
          onClick={onMenuClick}
          className="xl:hidden p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-500 hover:text-primary transition-all active:scale-95 shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Search Command Palette - hidden on mobile */}
        <div className={`relative w-full max-w-md transition-all duration-300 hidden md:block ${isSearchFocused ? "max-w-lg" : "max-w-md"}`}>
          <div className={`
            absolute inset-0 bg-slate-100 rounded-2xl transition-all duration-300
            ${isSearchFocused ? "ring-4 ring-primary/5 bg-white border-primary/20 shadow-lg" : "border-slate-200/40 bg-slate-50"}
          `} />
          <div className="relative flex items-center px-5 py-3 group">
            <Search className={`w-4.5 h-4.5 transition-colors ${isSearchFocused ? "text-primary" : "text-slate-400"}`} />
            <input 
              type="text" 
              placeholder="Search renters, passes, or agents..." 
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              className="bg-transparent border-none focus:outline-none focus:ring-0 w-full px-4 text-[13px] font-bold text-secondary placeholder:text-slate-400 placeholder:font-medium"
            />
            <div className={`flex items-center gap-1.5 px-2 py-1 bg-white border border-slate-200 rounded-lg shadow-sm transition-opacity ${isSearchFocused ? "opacity-0" : "opacity-100"}`}>
               <Command className="w-3 h-3 text-slate-400" />
               <span className="text-[10px] font-black text-slate-400">K</span>
            </div>
          </div>
        </div>

        {/* Global Utilities */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 pr-6 border-r border-slate-200">
             <button className="p-2.5 hover:bg-slate-50 rounded-xl text-slate-400 hover:text-primary transition-all relative group active:scale-90">
                <Bell className="w-5 h-5" />
                <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
             </button>
             <button className="p-2.5 hover:bg-slate-50 rounded-xl text-slate-400 hover:text-primary transition-all active:scale-90">
                <Settings className="w-5 h-5" />
             </button>
          </div>

          <div className="flex items-center gap-4">
             <div className="text-right hidden sm:block">
                <p className="text-[12px] font-black text-secondary tracking-tight">{userName}</p>
                <div className="flex items-center justify-end gap-1.5 mt-0.5">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                   <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest font-mono">Connected</span>
                </div>
             </div>
             <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-secondary hover:border-primary/40 hover:bg-white transition-all active:scale-90 group overflow-hidden shadow-sm">
                <span className="text-[12px] font-black text-primary uppercase">{userName.split(' ')[0][0]}{userName.split(' ')[1]?.[0]}</span>
             </div>
          </div>
        </div>
      </div>
    </header>
  );
}
