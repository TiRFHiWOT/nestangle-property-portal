import { Filter, MoreHorizontal, User, Calendar, ExternalLink } from "lucide-react";
import { Skeleton } from "@/components/ui/Skeleton";

interface CheckIn {
  id: string;
  time: string;
  name: string;
  locator: string;
  status: "Touring" | "Completed" | "Application" | "Canceled";
  statusColor: string;
  badge?: string;
}

const checkins: CheckIn[] = [
  { id: "1", time: "2:47 PM", name: "Sarah Miller", locator: "Austin Urban Flats", status: "Touring", statusColor: "bg-blue-50 text-blue-700 border-blue-100" },
  { id: "2", time: "1:15 PM", name: "DeShawn Williams", locator: "ATX Locators", status: "Completed", statusColor: "bg-emerald-50 text-emerald-700 border-emerald-100", badge: "2" },
  { id: "3", time: "11:32 AM", name: "Priya Patel", locator: "Smart City Locating", status: "Application", statusColor: "bg-indigo-50 text-indigo-700 border-indigo-100" },
  { id: "4", time: "10:15 AM", name: "Michael Chen", locator: "Central City Realty", status: "Canceled", statusColor: "bg-slate-50 text-slate-600 border-slate-100" },
];

export function CheckInsGrid({ onRowClick, loading }: { onRowClick: (id: string) => void, loading?: boolean }) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_2px_15px_rgba(0,0,0,0.02)] overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-50 flex justify-between items-center">
          <Skeleton className="w-32 h-6" />
          <Skeleton className="w-20 h-8 rounded-lg" />
        </div>
        <div className="p-0">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="px-6 py-4 flex items-center justify-between border-b border-slate-50">
              <div className="flex items-center gap-4">
                <Skeleton className="w-8 h-8 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="w-24 h-4" />
                  <Skeleton className="w-16 h-3" />
                </div>
              </div>
              <div className="flex gap-4">
                <Skeleton className="w-20 h-6 rounded-full" />
                <Skeleton className="w-12 h-6 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_2px_15px_rgba(0,0,0,0.02)] overflow-hidden">
      <div className="px-6 py-5 border-b border-slate-50 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <h2 className="text-base font-bold text-secondary">Today's Check-Ins</h2>
          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            {checkins.length} Total
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 text-[12px] font-bold text-slate-600 hover:bg-slate-50 transition-colors">
            <Filter className="w-3.5 h-3.5" />
            Filter
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-50">
              <th className="px-6 py-3 text-[11px] font-black text-slate-400 tracking-[0.05em] uppercase">Time</th>
              <th className="px-6 py-3 text-[11px] font-black text-slate-400 tracking-[0.05em] uppercase">Renter</th>
              <th className="px-6 py-3 text-[11px] font-black text-slate-400 tracking-[0.05em] uppercase">Locator</th>
              <th className="px-6 py-3 text-[11px] font-black text-slate-400 tracking-[0.05em] uppercase">Status</th>
              <th className="px-6 py-3 text-[11px] font-black text-slate-400 tracking-[0.05em] uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {checkins.map((row) => (
              <tr 
                key={row.id} 
                onClick={() => onRowClick(row.id)}
                className="hover:bg-slate-50/80 transition-all cursor-pointer group active:scale-[0.995]"
              >
                <td className="px-6 py-3.5 whitespace-nowrap">
                   <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-slate-300" />
                      <span className="text-[13px] text-slate-500 font-medium">{row.time}</span>
                   </div>
                </td>
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-[11px] font-bold text-slate-500 border border-white shadow-sm overflow-hidden group-hover:border-primary/20 transition-colors">
                      {row.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[13px] font-bold text-secondary flex items-center gap-1.5">
                        {row.name}
                        {row.badge && (
                          <span className="flex items-center justify-center min-w-4 px-1 h-4 rounded bg-rose-50 text-[9px] font-bold text-rose-600 border border-rose-100">
                            {row.badge}
                          </span>
                        )}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] text-slate-600 font-semibold truncate max-w-[150px]">{row.locator}</span>
                  </div>
                </td>
                <td className="px-6 py-3.5">
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-bold border ${row.statusColor} items-center gap-1.5`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${row.statusColor.split(' ')[1].replace('text-', 'bg-')}`} />
                    {row.status}
                  </span>
                </td>
                <td className="px-6 py-3.5 text-right">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 rounded-lg hover:bg-white border border-transparent hover:border-slate-200 text-slate-400 hover:text-primary transition-all">
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                    <button className="p-1.5 rounded-lg hover:bg-white border border-transparent hover:border-slate-200 text-slate-400 hover:text-primary transition-all">
                      <MoreHorizontal className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {checkins.length === 0 && (
        <div className="py-20 text-center flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center">
            <User className="w-8 h-8 text-slate-200" />
          </div>
          <div className="space-y-1">
            <h3 className="text-[15px] font-bold text-secondary">No visitors yet</h3>
            <p className="text-[13px] text-slate-400">Welcome your first guest by scanning their pass.</p>
          </div>
          <button className="mt-2 px-4 py-2 bg-primary text-white text-[13px] font-bold rounded-xl shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
            Scan First Pass
          </button>
        </div>
      )}
    </div>
  );
}
