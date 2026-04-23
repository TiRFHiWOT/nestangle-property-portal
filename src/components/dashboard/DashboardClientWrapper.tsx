"use client";

import { useState, useEffect } from "react";
import { QRScannerModal } from "@/components/scanner/QRScannerModal";
import { ManualEntryModal } from "@/components/scanner/ManualEntryModal";
import { StatsGrid } from "@/components/dashboard/StatsGrid";
import { CheckInsGrid } from "@/components/dashboard/CheckInsGrid";
import { QuickViewPanel } from "@/components/dashboard/QuickViewPanel";
import { QrCode, ArrowRight, Info, Smartphone, Building2, CheckCircle2, Download } from "lucide-react";

export default function DashboardClientWrapper() {
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [isManualEntryOpen, setIsManualEntryOpen] = useState(false);
  const [selectedVisitId, setSelectedVisitId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const switchToManual = () => {
    setIsScannerOpen(false);
    setIsManualEntryOpen(true);
  };

  const switchToScanner = () => {
    setIsManualEntryOpen(false);
    setIsScannerOpen(true);
  };

  return (
    <div className="w-full max-w-[1440px] mx-auto px-6 py-8 space-y-10">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-[32px] font-bold text-secondary tracking-tight">Good afternoon, Marcus 👋</h1>
          <p className="text-slate-400 text-sm font-medium">Friday, April 17, 2026 · The Domain at Mueller</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-[13px] font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
            <Download className="w-4 h-4" />
            Export Log
          </button>
          <button 
            onClick={() => setIsScannerOpen(true)}
            className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl text-[13px] font-bold hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20"
          >
            <QrCode className="w-4 h-4" />
            Scan Pass
          </button>
        </div>
      </div>

      {/* Stats Grid Component */}
      <StatsGrid loading={isLoading} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Main Action Card */}
          <div className="bg-[#0C0E28] rounded-[32px] p-10 md:p-16 text-center space-y-8 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent pointer-events-none" />
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            
            <div className="relative z-10 space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-black text-white/40 uppercase tracking-[0.2em]">
                Verification Hub
              </div>
              
              <div className="space-y-3">
                <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Welcome a new visitor</h2>
                <p className="text-slate-400 text-base max-w-md mx-auto font-medium">
                  Scan their digital pass to instantly credit their locator and start the tour process.
                </p>
              </div>

              <button 
                onClick={() => setIsScannerOpen(true)}
                className="w-full max-w-[320px] mx-auto bg-primary hover:bg-[#2522A0] text-white p-6 rounded-2xl flex items-center justify-center gap-4 shadow-2xl shadow-primary/20 transition-all group active:scale-95"
              >
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                  <QrCode className="w-6 h-6" />
                </div>
                <span className="text-lg font-bold">Start Scanning</span>
              </button>

              <button 
                onClick={() => setIsManualEntryOpen(true)}
                className="text-[13px] font-bold text-slate-400 hover:text-white flex items-center gap-2 mx-auto transition-all"
              >
                Or enter Pass ID manually <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Check-ins Grid Component */}
          <CheckInsGrid loading={isLoading} onRowClick={(id) => setSelectedVisitId(id)} />
        </div>

        {/* Sidebar Cards */}
        <div className="space-y-8">
          {/* Property Card */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-6">
            <div className="flex justify-between items-start">
              <div className="space-y-4 flex-1">
                <h3 className="text-[22px] font-bold text-secondary leading-tight">The Domain at Mueller</h3>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-[11px] font-black text-emerald-700 uppercase tracking-wider">Verified Portal</span>
                </div>
              </div>
              <div className="p-3 bg-slate-50 text-slate-400 rounded-xl border border-slate-100">
                <Building2 className="w-5 h-5" />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 pt-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                   <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Address</p>
                  <p className="text-[13px] font-semibold text-slate-600 leading-tight">
                    2800 Mueller Blvd, Austin, TX
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                   <Users className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Team Capacity</p>
                  <p className="text-[13px] font-bold text-secondary">12 Agents Active</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-50">
               <button className="w-full py-3 bg-slate-900 text-white text-[13px] font-bold rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                  Manage Property Team <ArrowRight className="w-4 h-4 text-white/50" />
               </button>
            </div>
          </div>

          {/* Guide Card Refresh */}
          <div className="bg-[#f8f9ff] rounded-[32px] p-8 border border-blue-50 relative overflow-hidden">
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />
            
            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-3">
                 <div className="p-2 bg-white text-primary rounded-xl shadow-sm border border-blue-100"><Info className="w-5 h-5" /></div>
                 <h4 className="text-lg font-bold text-secondary">Quick Guide</h4>
              </div>

              <div className="space-y-5">
                {[
                  { title: "Request Pass", desc: "Digital QR sent by locator via SMS" },
                  { title: "Scan & Verify", desc: "Check photo ID against scan result" },
                  { title: "Lock Attribution", desc: "Instantly credits the locator" },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                     <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white text-primary text-[11px] font-black flex items-center justify-center shadow-sm border border-blue-100">{i + 1}</div>
                     <div className="space-y-0.5">
                        <p className="text-[13px] font-bold text-secondary">{item.title}</p>
                        <p className="text-[12px] font-medium text-slate-500 leading-relaxed">{item.desc}</p>
                     </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <QRScannerModal 
        isOpen={isScannerOpen} 
        onClose={() => setIsScannerOpen(false)} 
        onSwitchToManual={switchToManual}
      />

      <ManualEntryModal 
        isOpen={isManualEntryOpen} 
        onClose={() => setIsManualEntryOpen(false)} 
        onSwitchToScanner={switchToScanner}
      />

      <QuickViewPanel 
        checkInId={selectedVisitId}
        onClose={() => setSelectedVisitId(null)}
      />
    </div>
  );
}

// Sub-components used in layout
function MapPin({ className }: { className?: string }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 10c0 4.993-5.539 10.192-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.192 4 14.993 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>;
}

function Users({ className }: { className?: string }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
}
