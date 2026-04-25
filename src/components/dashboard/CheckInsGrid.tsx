"use client";

import { Activity, Clock, ChevronRight, ListFilter, ArrowRight } from "lucide-react";
import { Skeleton } from "@/components/ui/Skeleton";

interface CheckIn {
  id: string;
  time: string;
  name: string;
  locator: string;
  status: "Touring" | "Completed" | "Application" | "Canceled";
  statusColor: string;
}

const checkins: CheckIn[] = [
  { id: "1", time: "2:47 PM", name: "Sarah Miller", locator: "Austin Urban Flats", status: "Touring", statusColor: "text-blue-600 bg-blue-50 border-blue-100" },
  { id: "2", time: "1:15 PM", name: "DeShawn Williams", locator: "ATX Locators", status: "Completed", statusColor: "text-emerald-600 bg-emerald-50 border-emerald-100" },
  { id: "3", time: "11:32 AM", name: "Priya Patel", locator: "Smart City Locating", status: "Application", statusColor: "text-indigo-600 bg-indigo-50 border-indigo-100" },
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
    <div className="bg-white rounded-[32px] border border-slate-200/60 overflow-hidden relative shadow-sm h-full">
      
      <div className="px-8 py-6 border-b border-slate-100 bg-slate-50 flex justify-between items-center relative z-10">
        <div className="flex items-center gap-3">
           <div className="p-2 bg-primary/5 rounded-lg border border-primary/10 text-primary">
              <Activity className="w-4 h-4" />
           </div>
           <div>
              <h3 className="text-[15px] font-black text-secondary uppercase tracking-tight font-outfit">Today's Check-ins</h3>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter font-mono">Real-time Verification Log</p>
           </div>
        </div>
        <button className="p-2 text-slate-400 hover:text-secondary transition-colors">
            <ListFilter className="w-5 h-5" />
        </button>
      </div>

      <div className="overflow-x-auto no-scrollbar">
        <div className="min-w-[700px]">
          {/* Table Header */}
          <div className="px-10 pt-8 pb-4 flex items-center justify-between border-b border-slate-50">
             <div className="flex items-center gap-6 flex-1">
                <div className="w-32 shrink-0 text-[10px] font-black text-slate-400 uppercase tracking-widest">TIME</div>
                <div className="flex-1 text-[10px] font-black text-slate-400 uppercase tracking-widest">RENTER NAME</div>
             </div>
             <div className="flex items-center gap-6">
                <div className="hidden xl:block w-48 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">LOCATOR</div>
                <div className="w-32 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">STATUS</div>
                <div className="w-24 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">ACTION</div>
             </div>
          </div>

          {/* Table Rows */}
          <div className="p-6 pt-2 space-y-3 relative z-10">
            {checkins.map((row) => (
              <div 
                key={row.id}
                onClick={() => onRowClick(row.id)}
                className="flex items-center justify-between p-4 bg-slate-50 border border-transparent rounded-2xl cursor-pointer relative overflow-hidden"
              >
                 <div className="flex items-center gap-6 flex-1">
                    <div className="w-32 shrink-0 text-[14px] font-bold text-secondary font-inter">{row.time}</div>
                    <div className="flex-1 text-[14px] font-black text-secondary uppercase font-outfit">{row.name}</div>
                 </div>

                 <div className="flex items-center gap-6">
                    <div className="hidden xl:block text-right w-48">
                       <p className="text-[11px] font-black text-secondary uppercase tracking-wider">{row.locator}</p>
                    </div>

                    <div className="w-32 flex justify-center">
                      <div className={`px-4 py-2 rounded-xl border text-[10px] font-black uppercase tracking-wider shadow-sm ${row.statusColor}`}>
                        {row.status}
                      </div>
                    </div>

                    <div className="p-2 text-primary text-[13px] font-bold w-24 flex justify-end gap-1">
                       View <ChevronRight className="w-4 h-4" />
                    </div>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-8 py-6 bg-slate-50 border-t border-slate-100 flex justify-center mt-auto">
         <button className="flex items-center gap-3 text-[11px] font-black text-slate-400 hover:text-secondary uppercase tracking-[0.2em] transition-all">
            Load Historical Verification Records <ArrowRight className="w-4 h-4" />
         </button>
      </div>
    </div>
  );
}
