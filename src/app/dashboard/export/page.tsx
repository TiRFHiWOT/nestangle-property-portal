"use client";

import { Download, Calendar, FileText, Database, ShieldCheck, ChevronRight, Clock, FileJson, Table, Filter } from "lucide-react";
import { useState } from "react";

export default function ExportDataPage() {
  const [selectedFormat, setSelectedFormat] = useState("CSV");
  
  const exportHistory = [
    { date: "Apr 20, 2026", type: "Full Audit Log", format: "CSV", status: "COMPLETED", size: "1.2 MB" },
    { date: "Apr 15, 2026", type: "Monthly Overview", format: "PDF", status: "COMPLETED", size: "4.5 MB" },
    { date: "Apr 01, 2026", type: "Locator Commissions", format: "CSV", status: "EXPIRED", size: "840 KB" },
  ];

  const exportTypes = [
    { id: "visitors", label: "Visitor Log", desc: "Detailed records of all renters, check-in times, and ID statuses.", icon: Database },
    { id: "locators", label: "Locator Attribution", desc: "Attribution locking logs, commission mappings, and agency data.", icon: ShieldCheck },
    { id: "nodes", label: "Node Performance", desc: "Scanner activity, manual entry frequency, and usage metrics.", icon: Table },
  ];

  return (
    <div className="w-full mx-auto px-8 py-10 space-y-10 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="space-y-1">
          <h1 className="text-[34px] font-black text-secondary tracking-tighter leading-tight font-outfit uppercase">Export Data</h1>
          <p className="text-slate-400 text-[15px] font-bold max-w-xl">Generate and download secure property ledger reports and visitor attribution logs.</p>
        </div>
        <div className="flex items-center gap-3">
           <div className="px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-full flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest leading-none">Ledger Synchronized</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Configuration Section (8/12) */}
        <div className="lg:col-span-8 space-y-8">
          {/* Format Selection Card */}
          <div className="bg-white rounded-[32px] border border-slate-100 p-10 space-y-10">
            <div className="space-y-8">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-secondary tracking-tight">1. Select Data Categories</h3>
                <p className="text-slate-400 text-sm font-medium">Choose which datasets to include in your export package.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {exportTypes.map((type) => (
                  <label key={type.id} className="relative group cursor-pointer">
                    <input type="checkbox" className="peer sr-only" defaultChecked={type.id === "visitors"} />
                    <div className="h-full p-6 bg-slate-50 border border-slate-200 rounded-2xl transition-all peer-checked:border-primary peer-checked:bg-white peer-checked:ring-4 peer-checked:ring-primary/5 flex flex-col gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors">
                        <type.icon className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-[14px] font-black text-secondary uppercase tracking-tight">{type.label}</p>
                        <p className="text-[11px] font-bold text-slate-400 leading-relaxed">{type.desc}</p>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-4">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-secondary tracking-tight">2. Date Range</h3>
                <div className="relative group">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-primary transition-colors" />
                  <input 
                    type="text" 
                    placeholder="Apr 1 – Apr 25, 2026"
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl pl-12 pr-4 py-4 text-sm font-bold text-secondary focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary/40 transition-all cursor-pointer" 
                    readOnly
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-secondary tracking-tight">3. File Format</h3>
                <div className="flex gap-2">
                  {["CSV", "PDF", "XLSX", "JSON"].map((fmt) => (
                    <button 
                      key={fmt}
                      onClick={() => setSelectedFormat(fmt)}
                      className={`flex-1 py-3.5 rounded-xl border text-[11px] font-black transition-all ${
                        selectedFormat === fmt 
                        ? "bg-primary border-primary text-white shadow-lg shadow-primary/20" 
                        : "bg-slate-50 border-slate-100 text-slate-400 hover:border-slate-300 hover:text-secondary"
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-50">
               <button className="w-full bg-primary hover:bg-[#2522A0] text-white py-6 rounded-2xl flex items-center justify-center gap-4 transition-all active:scale-[0.98] shadow-2xl shadow-primary/10">
                  <Download className="w-5 h-5" />
                  <span className="text-lg font-bold">Generate Export Package</span>
               </button>
            </div>
          </div>
        </div>

        {/* Info & Side Stack (4/12) */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-slate-900 border border-slate-800 rounded-[32px] p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-20">
               <FileText className="w-20 h-20" />
            </div>
            <div className="relative z-10 space-y-6">
              <div className="space-y-4">
                <h4 className="text-2xl font-bold tracking-tight">Audit-Ready Logs</h4>
                <p className="text-slate-400 text-sm font-medium leading-relaxed">
                  All exported data is cryptographically signed. These reports are legally binding records of visitor attribution for commission disputes.
                </p>
              </div>
              <div className="flex items-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-xl">
                 <ShieldCheck className="w-4 h-4 text-emerald-400" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Immutable Ledger Lock</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[32px] border border-slate-100 overflow-hidden flex flex-col">
            <div className="px-8 py-6 border-b border-slate-50 bg-slate-50/30 flex justify-between items-center">
              <h4 className="text-[13px] font-black text-secondary uppercase tracking-widest font-outfit">Export Vault</h4>
              <Clock className="w-4 h-4 text-slate-300" />
            </div>
            <div className="divide-y divide-slate-50">
              {exportHistory.map((item, i) => (
                <div key={i} className="p-6 space-y-4 group cursor-pointer hover:bg-slate-50/50 transition-colors">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <p className="text-[14px] font-bold text-secondary">{item.type}</p>
                      <p className="text-[11px] font-bold text-slate-400 uppercase">{item.date}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-black border tracking-wider ${item.status === "COMPLETED" ? "text-emerald-600 bg-emerald-50 border-emerald-100" : "text-slate-400 bg-slate-100 border-slate-200"}`}>
                      {item.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
                    <div className="flex items-center gap-2">
                       {item.format === "CSV" ? <Table className="w-3.5 h-3.5" /> : <FileText className="w-3.5 h-3.5" />}
                       <span>{item.format} · {item.size}</span>
                    </div>
                    <button className="text-primary hover:underline flex items-center gap-1">
                       Download <Download className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button className="p-5 text-[11px] font-black text-slate-400 hover:text-secondary uppercase tracking-[0.2em] bg-slate-50/30 border-t border-slate-50 transition-all">
              View Full Archive
            </button>
          </div>
        </div>
      </div>
      
      <div className="h-10" />
    </div>
  );
}
