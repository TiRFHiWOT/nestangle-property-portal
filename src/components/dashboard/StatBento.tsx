"use client";

import { Users, Ticket, AlertCircle, ArrowUpRight, ArrowDownRight, Activity } from "lucide-react";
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
      label: "Live Traffic", 
      value: "142", 
      desc: "Visitors active in portal", 
      trend: "up", 
      trendValue: "+12.5%", 
      icon: Activity,
      color: "text-primary bg-primary/5 border-primary/10"
    },
    { 
      label: "Pass Throughput", 
      value: "89", 
      desc: "Verified scans today", 
      trend: "up", 
      trendValue: "+18.2%", 
      icon: Ticket,
      color: "text-emerald-600 bg-emerald-500/5 border-emerald-500/10"
    },
    { 
      label: "Pending Load", 
      value: "24", 
      desc: "Queued for verification", 
      trend: "down", 
      trendValue: "-4.1%", 
      icon: AlertCircle,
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
          className="bg-white p-8 rounded-[32px] border border-slate-200/60 relative overflow-hidden group hover:border-primary/40 hover:shadow-2xl hover:shadow-slate-200/40 transition-all duration-500 cursor-default active:scale-[0.98]"
        >
          {/* Bento Glow Overlay */}
          <div className="absolute inset-0 bg-slate-50/50 pointer-events-none" />
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <div className="relative z-10 flex flex-col gap-6">
            <div className="flex justify-between items-start">
              <div className={`p-4 rounded-2xl ${stat.color} border group-hover:scale-110 transition-transform shadow-sm`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider ${stat.trend === "up" ? "text-emerald-600 bg-emerald-500/5 border border-emerald-500/20" : "text-amber-600 bg-amber-500/5 border border-amber-500/20"}`}>
                {stat.trend === "up" ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                {stat.trendValue}
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-baseline gap-2">
                <p className="text-4xl font-black text-secondary tracking-tighter leading-none italic font-outfit uppercase">{stat.value}</p>
                <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">{stat.label}</p>
              </div>
              <p className="text-[13px] font-bold text-slate-500 group-hover:text-secondary transition-colors">{stat.desc}</p>
            </div>
          </div>
          
          {/* Scan Line Accent */}
          <div className="absolute bottom-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-primary/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
        </div>
      ))}
    </div>
  );
}
