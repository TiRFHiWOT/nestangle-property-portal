"use client";

import { Search, ChevronDown, Download, Filter, Calendar } from "lucide-react";

export default function VisitHistoryPage() {
  const data = [
    {
      date: "Apr 17",
      time: "2:47 PM",
      renterName: "Sarah Miller",
      locator: "Jane Doe",
      brokerage: "Austin Premier Realty",
      passId: "NP-RX9R209Z",
      status: "TOURING",
      statusColor: "bg-emerald-50 text-emerald-600 border-emerald-100",
      notes: "--"
    },
    {
      date: "Apr 17",
      time: "1:15 PM",
      renterName: "DeShawn Williams",
      locator: "Marcus Thompson",
      brokerage: "Nest Realty Group",
      passId: "NP-TK4M20M",
      status: "TOURING",
      statusColor: "bg-emerald-50 text-emerald-600 border-emerald-100",
      notes: "2ND SCAN",
      notesColor: "bg-amber-50 text-amber-600 border-amber-100"
    },
    {
      date: "Apr 17",
      time: "11:32 AM",
      renterName: "Priya Patel",
      locator: "Jordan Hayes",
      brokerage: "ATX Locators Co",
      passId: "NP-ZR9N5LP",
      status: "APPLICATION",
      statusColor: "bg-indigo-50 text-indigo-600 border-indigo-100",
      notes: "--"
    },
    {
      date: "Apr 16",
      time: "4:05 PM",
      renterName: "Tyler Washington",
      locator: "Jane Doe",
      brokerage: "Austin Premier Realty",
      passId: "--",
      status: "LEASE SIGNED",
      statusColor: "bg-fuchsia-50 text-fuchsia-600 border-fuchsia-100",
      notes: "--"
    },
    {
      date: "Apr 16",
      time: "2:18 PM",
      renterName: "Alisha Johnson",
      locator: "Carlos Mendez",
      brokerage: "--",
      passId: "--",
      status: "TOURED",
      statusColor: "bg-slate-50 text-slate-500 border-slate-100",
      notes: "--"
    },
    {
      date: "Apr 15",
      time: "10:45 AM",
      renterName: "James O'Brien",
      locator: "--",
      brokerage: "--",
      passId: "--",
      status: "LEASE SIGNED",
      statusColor: "bg-fuchsia-50 text-fuchsia-600 border-fuchsia-100",
      notes: "--"
    }
  ];

  return (
    <div className="w-full max-w-[1440px] mx-auto px-8 py-10 space-y-8">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-[32px] font-bold text-secondary tracking-tight">Visit History</h1>
        <p className="text-slate-400 text-sm font-medium">Log of all locator and client visits to the property.</p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold text-slate-600 cursor-pointer hover:bg-slate-100 transition-colors">
            <Calendar className="w-4 h-4 text-slate-400" />
            <span>Mar 1 – Apr 17, 2026</span>
          </div>

          <div className="flex items-center gap-2 px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold text-slate-600 cursor-pointer hover:bg-slate-100 transition-colors">
            <span>All Locators</span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>

          <div className="flex items-center gap-2 px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold text-slate-600 cursor-pointer hover:bg-slate-100 transition-colors">
            <span>All Statuses</span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative group min-w-[280px]">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-primary transition-colors" />
             <input 
               type="text" 
               placeholder="Search visits..." 
               className="w-full bg-slate-50 border border-slate-100 rounded-xl pl-11 pr-4 py-2.5 text-xs font-bold text-secondary placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-primary/5 focus:border-primary transition-all"
             />
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-[#E0E7FF] text-primary rounded-xl text-xs font-bold hover:bg-indigo-100 transition-all">
            <Download className="w-4 h-4" />
            Export to CSV
          </button>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-50">
                <th className="px-8 py-5 text-[11px] font-extrabold text-slate-400 tracking-widest uppercase">Date/Time</th>
                <th className="px-8 py-5 text-[11px] font-extrabold text-slate-400 tracking-widest uppercase">Renter Name</th>
                <th className="px-8 py-5 text-[11px] font-extrabold text-slate-400 tracking-widest uppercase">Locator</th>
                <th className="px-8 py-5 text-[11px] font-extrabold text-slate-400 tracking-widest uppercase">Brokerage</th>
                <th className="px-8 py-5 text-[11px] font-extrabold text-slate-400 tracking-widest uppercase">Pass ID</th>
                <th className="px-8 py-5 text-[11px] font-extrabold text-slate-400 tracking-widest uppercase">Status</th>
                <th className="px-8 py-5 text-[11px] font-extrabold text-slate-400 tracking-widest uppercase">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 font-outfit">
              {data.map((row, i) => (
                <tr key={i} className="hover:bg-slate-50/30 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold text-secondary">{row.date}</p>
                      <p className="text-[11px] font-bold text-slate-400 uppercase">{row.time}</p>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-sm font-bold text-secondary">{row.renterName}</td>
                  <td className="px-8 py-6 text-sm font-semibold text-slate-500">{row.locator}</td>
                  <td className="px-8 py-6 text-sm font-semibold text-slate-400">{row.brokerage}</td>
                  <td className="px-8 py-6 text-xs font-bold text-slate-400 font-mono tracking-tight">{row.passId}</td>
                  <td className="px-8 py-6">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black border tracking-wider ${row.statusColor}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current mr-2 opacity-60" />
                      {row.status}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    {row.notes === "--" ? (
                      <span className="text-slate-300 text-sm">{row.notes}</span>
                    ) : (
                      <span className={`px-2 py-1 rounded-md text-[10px] font-black border ${row.notesColor}`}>
                        🚩 {row.notes}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer / Pagination */}
        <div className="p-8 border-t border-slate-50 bg-slate-50/20 flex justify-between items-center text-[11px] font-bold text-slate-400 tracking-wider">
          <p>1-6 of 47 RECORDS</p>
          <div className="flex gap-4">
             <button className="hover:text-primary transition-colors disabled:opacity-30" disabled>
                <ChevronDown className="w-4 h-4 rotate-90" />
             </button>
             <button className="hover:text-primary transition-colors">
                <ChevronDown className="w-4 h-4 -rotate-90" />
             </button>
          </div>
        </div>
      </div>

      <div className="h-10" /> {/* Bottom spacer */}
    </div>
  );
}
