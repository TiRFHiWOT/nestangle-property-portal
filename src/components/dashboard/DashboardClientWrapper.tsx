"use client";

import { useState, useEffect } from "react";
import { ScannerHUD } from "@/components/scanner/ScannerHUD";
import { ManualEntryModal } from "@/components/scanner/ManualEntryModal";
import { StatBento } from "@/components/dashboard/StatBento";
import { CheckInsGrid } from "@/components/dashboard/CheckInsGrid";
import { QuickViewPanel } from "@/components/dashboard/QuickViewPanel";
import { QrCode, ArrowRight, Info, Smartphone, Building2, CheckCircle2, Download, Activity, ShieldCheck, MapPin, Users } from "lucide-react";

export default function DashboardClientWrapper() {
  const [isHUDRendered, setIsHUDRendered] = useState(false);
  const [isManualEntryOpen, setIsManualEntryOpen] = useState(false);
  const [selectedVisitId, setSelectedVisitId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const openScannerHUD = () => setIsHUDRendered(true);
  const closeScannerHUD = () => setIsHUDRendered(false);

  return (
    <div className={`relative flex transition-all duration-500 min-h-screen bg-white ${isHUDRendered ? "pr-[420px]" : "pr-0"}`}>
      <div className="flex-1 w-full py-10 space-y-10 pl-[340px] pr-10">
        
        {/* V2 Header & Breadcrumb */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">
               <Activity className="w-3 h-3" />
               Dashboard / Real-time Monitoring
            </div>
            <h1 className="text-[34px] font-extrabold text-secondary tracking-tight font-outfit uppercase italic">System Overview</h1>
            <p className="text-slate-500 text-[13px] font-bold font-inter">Verified instance session active for <span className="text-primary">The Domain at Mueller</span></p>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2.5 px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-[12px] font-bold text-slate-600 hover:text-secondary hover:bg-slate-100 transition-all active:scale-[0.97] shadow-sm">
              <Download className="w-4.5 h-4.5 opacity-60" />
              Verif_Expt.csv
            </button>
            <button 
              onClick={openScannerHUD}
              className="flex items-center gap-2.5 px-8 py-3 bg-primary text-white rounded-2xl text-[13px] font-bold hover:scale-105 active:scale-95 transition-all shadow-[0_20px_40px_rgba(49,46,203,0.2)] ring-offset-white hover:ring-2 hover:ring-primary/40 ring-offset-2 uppercase tracking-widest"
            >
              <QrCode className="w-4.5 h-4.5" />
              Open Scanner HUD
            </button>
          </div>
        </div>

        {/* Bento Stat Grid */}
        <StatBento loading={isLoading} />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content Bento Area */}
          <div className="lg:col-span-3 space-y-8">
            {/* V2 Macro Action Card - Bento Pane */}
            <div className="bg-slate-50 rounded-[40px] border border-slate-200/60 p-12 md:p-16 text-center space-y-10 relative overflow-hidden group/card shadow-sm transition-all hover:bg-white hover:shadow-2xl hover:shadow-slate-200/60">
               {/* Decorative Architecture Elements */}
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none" />
               <div className="absolute -top-32 -right-32 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />
               
               <div className="relative z-10 space-y-8">
                  <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white border border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] shadow-sm">
                     <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                     Credential Verification Gateway
                  </div>

                  <div className="space-y-4">
                     <h2 className="text-4xl md:text-5xl font-black text-secondary tracking-tighter leading-tight italic font-outfit uppercase">Detect & Authorize.</h2>
                     <p className="text-slate-500 text-lg max-w-lg mx-auto font-bold font-inter">
                        Immediate visitor attribution for the Next Generation of Property Management.
                     </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <button 
                      onClick={openScannerHUD}
                      className="w-full sm:w-[280px] bg-primary hover:bg-[#2522A0] text-white py-6 rounded-2xl flex items-center justify-center gap-4 shadow-2xl shadow-primary/20 transition-all group active:scale-95 border border-white/10"
                    >
                      <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
                        <QrCode className="w-6 h-6" />
                      </div>
                      <span className="text-lg font-black uppercase tracking-tight">Initiate Scan</span>
                    </button>
                    
                    <button 
                      onClick={() => setIsManualEntryOpen(true)}
                      className="group flex items-center gap-3 text-[14px] font-black text-slate-400 hover:text-secondary transition-all px-8 py-6 rounded-2xl hover:bg-white border border-transparent hover:border-slate-200 active:scale-95 uppercase tracking-widest"
                    >
                      Manual Access Override <ArrowRight className="w-4 h-4 opacity-40 group-hover:translate-x-1 transition-all" />
                    </button>
                  </div>
               </div>
            </div>

            {/* Verification Log Component */}
            <CheckInsGrid loading={isLoading} onRowClick={(id) => setSelectedVisitId(id)} />
          </div>

          {/* Sidebar Modular Panes */}
          <div className="lg:col-span-1 space-y-8">
            {/* Technical Node Info */}
            <div className="bg-slate-50 rounded-[32px] border border-slate-200/60 p-8 space-y-8 relative overflow-hidden group/node shadow-inner">
               <div className="absolute top-0 right-0 p-4 opacity-5 group-hover/node:opacity-10 transition-opacity">
                  <Building2 className="w-24 h-24 text-secondary" />
               </div>

               <div className="space-y-6 relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/5 border border-emerald-500/20 rounded-md">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                    <span className="text-[9px] font-black text-emerald-600 uppercase tracking-widest">Node: Active</span>
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-[20px] font-black text-secondary leading-tight italic font-outfit uppercase">Mueller_v01</h4>
                    <p className="text-[11px] font-mono font-bold text-slate-400">2800 Mueller Blvd, Austin TX</p>
                  </div>
               </div>

               <div className="space-y-4 pt-6 border-t border-slate-200 relative z-10">
                  <div className="flex items-center justify-between">
                     <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Active Agents</span>
                     <span className="text-[13px] font-bold text-secondary font-mono">12/20</span>
                  </div>
                  <div className="flex items-center justify-between">
                     <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Scan Latency</span>
                     <span className="text-[13px] font-bold text-primary font-mono">~42ms</span>
                  </div>
               </div>

               <button className="w-full py-4 bg-white border border-slate-200 hover:border-primary/40 text-slate-400 hover:text-primary text-[11px] font-black uppercase tracking-[0.2em] rounded-xl transition-all active:scale-[0.98] shadow-sm">
                  Network Config
               </button>
            </div>

            {/* Quick Audit Guide - Dark Mode */}
            <div className="bg-white rounded-[32px] p-8 border border-slate-200/60 space-y-8 shadow-sm">
               <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center border border-slate-200">
                     <Info className="w-4 h-4 text-slate-400" />
                  </div>
                  <h5 className="text-[14px] font-black text-secondary uppercase tracking-widest font-outfit">Operational Protocol</h5>
               </div>

               <div className="space-y-8">
                  {[
                    { n: "01", t: "SECURE_SCAN", d: "Verify QR signature against cloud." },
                    { n: "02", t: "IDENTITY_CHECK", d: "Cross-reference with photo credential." },
                    { n: "03", t: "COMMIT_LOG", d: "Finalize attribution audit trail." },
                  ].map((step, i) => (
                    <div key={i} className="flex gap-4 group/step">
                       <span className="text-[10px] font-mono font-black text-primary group-hover/step:scale-110 transition-transform shrink-0">{step.n}</span>
                       <div className="space-y-1">
                          <p className="text-[11px] font-black text-secondary uppercase tracking-wider">{step.t}</p>
                          <p className="text-[11px] font-bold text-slate-400 font-inter">{step.d}</p>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* V2 HUD Scanner Integration */}
      <ScannerHUD 
        isOpen={isHUDRendered} 
        onClose={closeScannerHUD} 
      />

      <ManualEntryModal 
        isOpen={isManualEntryOpen} 
        onClose={() => setIsManualEntryOpen(false)} 
        onSwitchToScanner={() => {
           setIsManualEntryOpen(false);
           openScannerHUD();
        }}
      />

      <QuickViewPanel 
        checkInId={selectedVisitId}
        onClose={() => setSelectedVisitId(null)}
      />
    </div>
  );
}
