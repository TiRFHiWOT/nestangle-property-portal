"use client";

import { Users, Ticket, AlertCircle, ArrowUpRight, ArrowDownRight, Activity, ShieldAlert } from "lucide-react";
import { Skeleton } from "@/components/ui/Skeleton";

interface StatItem {
  label: string;
  value: string;
  desc: string;
  trend: "up" | "down" | "neutral";
  trendValue: string;
  icon: any;
  color: string;
}

export function StatBento({ loading }: { loading?: boolean }) {
  const stats: StatItem[] = [
    { 
      label: "TODAY'S VISITORS", 
      value: "3", 
      desc: "Nestangle renters checked in", 
      trend: "up", 
      trendValue: "+12.5%", 
      icon: Users,
      color: "text-primary bg-primary/5 border-primary/10"
    },
    { 
      label: "UNIQUE LOCATORS", 
      value: "3", 
      desc: "Different locators represented", 
      trend: "up", 
      trendValue: "+18.2%", 
      icon: Activity,
      color: "text-emerald-600 bg-emerald-500/5 border-emerald-500/10"
    },
    { 
      label: "DUPLICATE ATTEMPTS", 
      value: "0", 
      desc: "No attribution conflicts today", 
      trend: "down", 
      trendValue: "-4.1%", 
      icon: ShieldAlert,
      color: "text-amber-600 bg-amber-500/5 border-amber-500/10"
    },
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-slate-50 p-8 rounded-[32px] border border-slate-200/60 flex flex-col gap-6">
            <Skeleton className="w-12 h-12 rounded-2xl bg-slate-200/50" />
            <div className="space-y-3">
              <Skeleton className="w-24 h-10 bg-slate-200/50" />
              <Skeleton className="w-32 h-4 bg-slate-200/50" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {stats.map((stat, i) => (
        <div 
          key={i} 
          className="bg-white p-8 rounded-[32px] border border-slate-200/60 relative overflow-hidden group cursor-default"
        >
          {/* Bento Glow Overlay */}
          <div className="absolute inset-0 bg-slate-50/50 pointer-events-none" />
          
          <div className="relative z-10 flex flex-col gap-6">
            <div className="flex justify-between items-start">
              <div className={`p-4 rounded-2xl ${stat.color} border shadow-sm`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider ${stat.trend === "up" ? "text-emerald-600 bg-emerald-500/5 border border-emerald-500/20" : "text-amber-600 bg-amber-500/5 border border-amber-500/20"}`}>
                {stat.trend === "up" ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                {stat.trendValue}
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-baseline gap-2">
                <p className="text-4xl font-black text-secondary tracking-tighter leading-none font-outfit uppercase">{stat.value}</p>
                <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">{stat.label}</p>
              </div>
              <p className="text-[13px] font-bold text-slate-500">{stat.desc}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
