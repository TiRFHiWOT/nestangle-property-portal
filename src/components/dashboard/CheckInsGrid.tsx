"use client";

import { Activity, MoreHorizontal, User, Calendar, ExternalLink, Hash, Clock, ArrowRight, ChevronRight } from "lucide-react";
import { Skeleton } from "@/components/ui/Skeleton";

interface CheckIn {
  id: string;
  time: string;
  passId: string;
  name: string;
  locator: string;
  status: "Touring" | "Completed" | "Application" | "Canceled";
  statusColor: string;
  journey: number[];
}

const checkins: CheckIn[] = [
  { id: "1", time: "14:47:02", passId: "NP-88392X", name: "Sarah Miller", locator: "Austin Urban Flats", status: "Touring", statusColor: "text-blue-600 bg-blue-50 border-blue-100", journey: [10, 30, 25, 45, 60, 55, 80] },
  { id: "2", time: "13:15:44", passId: "NP-12231Z", name: "DeShawn Williams", locator: "ATX Locators", status: "Completed", statusColor: "text-emerald-600 bg-emerald-50 border-emerald-100", journey: [20, 40, 35, 70, 75, 90, 100] },
  { id: "3", time: "11:32:19", passId: "NP-09483M", name: "Priya Patel", locator: "Smart City Locating", status: "Application", statusColor: "text-indigo-600 bg-indigo-50 border-indigo-100", journey: [5, 10, 15, 30, 45, 40, 50] },
  { id: "4", time: "10:15:33", passId: "NP-ERROR_C", name: "Michael Chen", locator: "Central City Realty", status: "Canceled", statusColor: "text-slate-500 bg-slate-50 border-slate-200", journey: [10, 20, 15, 25, 10, 5, 0] },
];

export function CheckInsGrid({ onRowClick, loading }: { onRowClick: (id: string) => void, loading?: boolean }) {
  if (loading) {
    return (
      <div className="bg-white rounded-[32px] border border-slate-200/60 overflow-hidden shadow-sm">
        <div className="px-8 py-6 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
          <Skeleton className="w-48 h-6 bg-slate-200/60" />
          <Skeleton className="w-24 h-8 rounded-xl bg-slate-200/60" />
        </div>
        <div className="p-6 space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="w-full h-16 rounded-2xl bg-slate-200/60" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[32px] border border-slate-200/60 overflow-hidden relative group/grid shadow-sm transition-all hover:shadow-2xl hover:shadow-slate-200/40">
      
      <div className="px-8 py-6 border-b border-slate-100 bg-slate-50 flex justify-between items-center relative z-10">
        <div className="flex items-center gap-3">
           <div className="p-2 bg-primary/5 rounded-lg border border-primary/10 text-primary">
              <Activity className="w-4 h-4" />
           </div>
           <div>
              <h3 className="text-[15px] font-black text-secondary uppercase tracking-tight italic font-outfit">Verification Stream</h3>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter font-mono">Status: ACTIVE · Buffer: 0ms</p>
           </div>
        </div>
        <button className="px-5 py-2.5 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-[11px] font-black text-slate-400 hover:text-secondary uppercase tracking-widest transition-all active:scale-95 shadow-sm">
           Full System Audit
        </button>
      </div>

      <div className="p-6 space-y-3 relative z-10">
        {checkins.map((row) => (
          <div 
            key={row.id}
            onClick={() => onRowClick(row.id)}
            className="group flex items-center justify-between p-4 bg-slate-50 border border-transparent rounded-2xl hover:bg-white hover:border-primary/20 hover:shadow-lg hover:shadow-slate-200/60 transition-all cursor-pointer active:scale-[0.99] relative overflow-hidden"
          >
             <div className="flex items-center gap-6 flex-1">
                {/* Monospace Timestamp */}
                <div className="flex items-center gap-3 w-28 shrink-0">
                  <Clock className="w-3.5 h-3.5 text-slate-300" />
                  <span className="text-[11px] font-mono font-bold text-slate-400 group-hover:text-primary transition-colors">{row.time}</span>
                </div>

                {/* Name & ID */}
                <div className="w-48 shrink-0">
                  <p className="text-[14px] font-black text-secondary group-hover:text-primary transition-colors uppercase italic font-outfit">{row.name}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-tighter">{row.passId}</span>
                  </div>
                </div>

                {/* Mini Journey Sparkline */}
                <div className="hidden md:flex items-center gap-4 flex-1 max-w-[200px]">
                   <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.1em] shrink-0">T-Path</span>
                   <div className="w-full h-8 overflow-hidden rounded-lg bg-white border border-slate-200 flex items-end px-1 gap-0.5 pb-1 shadow-inner">
                      {row.journey.map((val, idx) => (
                        <div 
                          key={idx} 
                          className="flex-1 bg-primary transition-all rounded-t-[1px] opacity-20 group-hover:opacity-60" 
                          style={{ height: `${val}%` }} 
                        />
                      ))}
                   </div>
                </div>
             </div>

             <div className="flex items-center gap-6">
                {/* Locator - Tech Styling */}
                <div className="hidden xl:block text-right">
                   <p className="text-[11px] font-black text-secondary uppercase tracking-wider">{row.locator}</p>
                   <p className="text-[9px] font-bold text-slate-400 mt-0.5">Nestangle Node Partner</p>
                </div>

                {/* Status Badge */}
                <div className={`px-4 py-2 rounded-xl border text-[10px] font-black uppercase tracking-wider shadow-sm ${row.statusColor}`}>
                  {row.status}
                </div>

                <div className="p-2 text-slate-300 group-hover:text-primary transition-all">
                  <ChevronRight className="w-5 h-5" />
                </div>
             </div>

             {/* Row Inner Glow Accent */}
             <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </div>
        ))}
      </div>

      <div className="px-8 py-6 bg-slate-50 border-t border-slate-100 flex justify-center">
         <button className="flex items-center gap-3 text-[11px] font-black text-slate-400 hover:text-secondary uppercase tracking-[0.2em] transition-all group">
            Load Historical Verification Records <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
         </button>
      </div>
    </div>
  );
}
