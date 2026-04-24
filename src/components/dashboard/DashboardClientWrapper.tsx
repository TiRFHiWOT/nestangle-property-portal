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
      <div className="flex-1 w-full py-10 px-8 md:px-12 space-y-12">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1.5">
            <h1 className="text-[34px] font-extrabold text-secondary tracking-tight font-outfit">Good afternoon, Marcus 👋</h1>
            <p className="text-slate-500 text-[14px] font-medium font-inter">Friday, April 17, 2026 · The Domain at Mueller</p>
          </div>

          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2.5 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-[12px] font-bold text-slate-600 shadow-sm">
              <Download className="w-4 h-4" />
              Export Today's Log
            </button>
          </div>
        </div>

        {/* Bento Stat Grid */}
        <StatBento loading={isLoading} />

        {/* Action Row: Macro Card & Sidebar Components */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* V2 Macro Action Card - Bento Pane */}
          <div className="lg:col-span-6 bg-slate-50 rounded-[40px] border border-slate-200/60 p-10 text-center space-y-8 relative overflow-hidden group/card shadow-sm h-full flex flex-col justify-center">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none" />

            <div className="relative z-10 space-y-8">
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">SCAN NESTANGLE PASS</p>

              <div className="space-y-3">
                <h2 className="text-3xl md:text-[34px] font-black text-secondary tracking-tighter leading-tight font-outfit">Scan New Nestangle Pass</h2>
                <p className="text-slate-500 text-base max-w-lg mx-auto font-bold font-inter">
                  Click to activate your camera
                </p>
              </div>

              <div className="flex flex-col items-center justify-center gap-10">
                <button
                  onClick={openScannerHUD}
                  className="w-full max-w-[320px] bg-[#312ECB] text-white py-8 rounded-[24px] flex items-center justify-center gap-5 shadow-[0_20px_50px_rgba(49,46,203,0.3)] border border-white/10 active:scale-95 transition-all"
                >
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                    <QrCode className="w-7 h-7" />
                  </div>
                  <span className="text-xl font-black uppercase tracking-tight">Open Scanner</span>
                </button>

                <button
                  onClick={() => setIsManualEntryOpen(true)}
                  className="flex items-center gap-2 text-[14px] font-black text-slate-400 hover:text-secondary uppercase tracking-[0.2em] transition-colors"
                >
                  Manual entry: Enter ID <ArrowRight className="w-4 h-4 opacity-40" />
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar Modular Panes - Now next to the Macro Card */}
          <div className="lg:col-span-6 space-y-8 h-full flex flex-col">
            {/* Property Info */}
            <div className="bg-slate-50 rounded-[32px] border border-slate-200/60 p-10 space-y-8 relative overflow-hidden flex-1 shadow-inner">
              <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none">
                <Building2 className="w-20 h-20 text-slate-300" />
              </div>

              <div className="space-y-6 relative z-10">
                <div className="space-y-4">
                  <h4 className="text-[26px] font-black text-secondary leading-tight font-outfit">The Domain at Mueller</h4>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 border border-slate-200 rounded-full">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Nestangle Verified Property</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8 pt-4">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ADDRESS</p>
                    <p className="text-[14px] font-bold text-slate-500 leading-relaxed">2800 Mueller Blvd<br />Austin, TX 78723</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">UNITS</p>
                    <p className="text-[14px] font-bold text-slate-500">312 Total</p>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ADMIN</p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-[10px] font-bold text-white">DT</div>
                    <span className="text-[14px] font-bold text-secondary">Diana Torres</span>
                  </div>
                </div>
              </div>

              <button className="flex items-center gap-2 text-primary text-[14px] font-black mt-auto">
                Manage Team <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width Log & Info Row - 66/33 split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8">
            <CheckInsGrid loading={isLoading} onRowClick={(id) => setSelectedVisitId(id)} />
          </div>
          <div className="lg:col-span-4">
            <div className="bg-white rounded-[32px] p-10 border border-slate-200/60 space-y-10 shadow-sm h-full flex flex-col justify-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center border border-slate-200">
                  <Info className="w-4 h-4 text-slate-400" />
                </div>
                <h5 className="text-[14px] font-black text-secondary uppercase tracking-widest font-outfit">How to check in a visitor</h5>
              </div>

              <div className="space-y-8">
                {[
                  { n: "1", t: "Ask for their Nestangle Pass", d: "Renters receive this via SMS from their locator." },
                  { n: "2", t: "Click the big blue button", d: "Use the scanner on the left to read their QR code." },
                  { n: "3", t: "Verify Identity", d: "Check their ID against the name on the scanned pass." },
                  { n: "4", t: "Attribution locked — done!", d: "The locator is credited and the renter is ready to tour." },
                ].map((step, i) => (
                  <div key={i} className="flex gap-4 group/step">
                    <div className="w-6 h-6 rounded-full border border-slate-200 flex items-center justify-center text-[10px] font-black text-slate-400 shrink-0">
                      {step.n}
                    </div>
                    <div className="space-y-1">
                      <p className="text-[12px] font-black text-secondary uppercase tracking-wider">{step.t}</p>
                      <p className="text-[11px] font-bold text-slate-400 font-inter">{step.d}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-slate-50 border border-dashed border-slate-200 rounded-2xl">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                  <Smartphone className="w-3.5 h-3.5" />
                  Dead phone?
                </p>
                <p className="text-[10px] font-bold text-slate-400 leading-relaxed">
                  If the renter can't show their pass, use the "Manual entry" link and type in their phone number to look up their pass ID.
                </p>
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
