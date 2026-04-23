"use client";

import { 
  CheckCircle2, 
  ShieldCheck, 
  Phone, 
  Download, 
  History, 
  Clock, 
  User, 
  MapPin, 
  ExternalLink,
  ChevronRight,
  Plus
} from "lucide-react";
import { Logo } from "@/components/global/Logo";
import Link from "next/link";

import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { toast } from "sonner";
import { useEffect } from "react";

export default function VerificationSuccessPage() {
  useEffect(() => {
    toast.success("Nestangle Pass verified — Sarah Miller checked in at 2:47 PM", {
      duration: 5000,
      className: "font-outfit font-bold",
    });
  }, []);

  const recentScans = [
    { name: "Sarah Miller", time: "2:47 PM", locator: "Jane Doe", status: "TOURING", color: "text-emerald-500 bg-emerald-50 border-emerald-100" },
    { name: "DeShawn Williams", time: "11:15 AM", locator: "Self-Guided", status: "APPLICATION", color: "text-blue-500 bg-blue-50 border-blue-100" },
    { name: "Priya Patel", time: "10:30 AM", locator: "Mike Chen", status: "LEASE SIGNED", color: "text-indigo-500 bg-indigo-50 border-indigo-100" },
    { name: "James O'Brien", time: "9:05 AM", locator: "Sarah Jenkins", status: "TOURING", color: "text-slate-500 bg-slate-50 border-slate-100" },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FC] flex flex-col font-outfit text-secondary antialiased">
      <DashboardHeader 
        propertyName="The Domain at Mueller" 
        userName="Marcus Rivera" 
        userRole="Leasing Agent" 
      />

      <main className="flex-1 w-full max-w-[1400px] mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column - Renter & Lease Info (5/12) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-8">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-[10px] font-extrabold text-emerald-600 tracking-wider">NESTANGLE PASS — VERIFIED</span>
                </div>
                <span className="text-[11px] font-bold text-slate-300 bg-slate-50 px-2 py-1 rounded">NP-RX8B3D9Z</span>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <h1 className="text-3xl font-bold text-secondary">Sarah Miller</h1>
                    <p className="text-sm font-medium text-slate-400">Phone ending in 4821</p>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-lg">
                    <User className="w-3.5 h-3.5" />
                    <span className="text-[11px] font-bold">First scan today</span>
                  </div>
                </div>

                <div className="p-6 bg-slate-50 rounded-2xl space-y-4">
                  <p className="text-[10px] font-extrabold text-slate-400 tracking-widest uppercase">Represented By</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-200 border-2 border-white shadow-sm font-bold flex items-center justify-center text-slate-400">JD</div>
                    <div className="flex-1">
                      <p className="text-[15px] font-bold text-secondary leading-tight">Jane Doe</p>
                      <p className="text-[12px] font-semibold text-primary">Austin Premier Realty</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 pt-2 text-[11px] font-bold text-slate-400">
                     <span>TX License #457823</span>
                     <div className="w-1 h-1 rounded-full bg-slate-300" />
                     <button className="flex items-center gap-1 text-primary hover:underline">
                        <Phone className="w-3 h-3" /> Contact
                     </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-y-8 pt-4">
                <div className="space-y-2">
                  <p className="text-[11px] font-extrabold text-slate-300 tracking-wider uppercase">Relationship Started</p>
                  <p className="text-sm font-bold text-secondary">Mar 14, 2026</p>
                </div>
                <div className="space-y-2">
                  <p className="text-[11px] font-extrabold text-slate-300 tracking-wider uppercase">Status</p>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-sm font-bold text-emerald-600">TOURING</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-[11px] font-extrabold text-slate-300 tracking-wider uppercase">Move-In Target</p>
                  <div className="flex items-center gap-2 text-orange-600 font-bold text-sm">
                    <Clock className="w-4 h-4" />
                    Within 30 days
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-[11px] font-extrabold text-slate-300 tracking-wider uppercase">Target Budget</p>
                  <p className="text-sm font-bold text-secondary">$1,800 – $2,400</p>
                </div>
              </div>

              <div className="p-6 bg-emerald-50/50 rounded-2xl border border-emerald-100/50 space-y-4">
                <div className="flex items-center gap-2 text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-[11px] font-extrabold uppercase tracking-widest">Scan Record Created</span>
                </div>
                <div className="space-y-1">
                  <p className="text-[13px] font-bold text-secondary leading-relaxed">Friday, April 17, 2026 at 2:47:23 PM CST</p>
                  <p className="text-[11px] font-medium text-slate-500">Scanned by Marcus Rivera at The Domain at Mueller</p>
                </div>
                <p className="text-[10px] text-slate-400 italic">This verification has been permanently logged to the property ledger.</p>
              </div>

              <Link href="/dashboard" className="w-full bg-[#312ECB] hover:bg-[#2522A0] text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl shadow-indigo-200 group active:scale-[0.98]">
                <CheckCircle2 className="w-5 h-5 transition-transform group-hover:scale-110" />
                <span className="text-lg">Done — Ready for Next Visitor</span>
              </Link>
            </div>
          </div>

          {/* Middle Column - Attribution & Actions (3/12) */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-6">
               <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-500 mb-6 border border-emerald-100">
                  <ShieldCheck className="w-6 h-6" />
               </div>
               <div className="space-y-3">
                  <h3 className="text-xl font-bold text-secondary tracking-tight">Attribution Secured</h3>
                  <p className="text-[13.5px] font-medium text-slate-500 leading-relaxed">
                    This scan serves as the irrefutable first-contact log for Sarah Miller at this property. Jane Doe is officially recorded as the procuring cause.
                  </p>
               </div>
               <div className="pt-4 border-t border-slate-50 flex items-center gap-2 text-[11px] font-medium text-slate-400 italic">
                  <ShieldCheck className="w-3 h-3" />
                  This permanent legal record is stored on the Nestangle Immutable ledger.
               </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-4">
               <p className="text-[10px] font-extrabold text-slate-300 tracking-[0.2em] uppercase px-2">Quick Actions</p>
               <div className="space-y-2">
                  <button className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-white border border-transparent hover:border-slate-100 rounded-xl transition-all group font-bold text-sm text-secondary">
                     <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-50 text-primary rounded-lg"><Phone className="w-4 h-4" /></div>
                        Call Jane Doe
                     </div>
                     <ChevronRight className="w-4 h-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-white border border-transparent hover:border-slate-100 rounded-xl transition-all group font-bold text-sm text-secondary">
                     <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-100 text-slate-500 rounded-lg"><Download className="w-4 h-4" /></div>
                        Export Today's Log
                     </div>
                     <ChevronRight className="w-4 h-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-white border border-transparent hover:border-slate-100 rounded-xl transition-all group font-bold text-sm text-secondary">
                     <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-100 text-slate-500 rounded-lg"><History className="w-4 h-4" /></div>
                        View Past Visits
                     </div>
                     <ChevronRight className="w-4 h-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
                  </button>
               </div>
            </div>
          </div>

          {/* Right Column - Today's Log (4/12) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col min-h-[600px]">
               <header className="p-6 border-b border-slate-50 flex items-center justify-between">
                  <h3 className="text-xl font-bold text-secondary">Today's Log</h3>
                  <span className="px-2.5 py-1 bg-slate-50 border border-slate-100 rounded-lg text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">4 Scans</span>
               </header>
               <div className="flex-1 divide-y divide-slate-50">
                  {recentScans.map((scan, i) => (
                    <div key={i} className={`p-6 flex items-center gap-4 hover:bg-slate-50 transition-colors cursor-pointer ${i === 0 ? "bg-emerald-50/10 border-l-4 border-l-emerald-500" : ""}`}>
                       <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-500">
                          {scan.name[0]}
                       </div>
                       <div className="flex-1 space-y-0.5">
                          <div className="flex justify-between items-center">
                             <p className="text-[14px] font-bold text-secondary">{scan.name}</p>
                             <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${scan.color}`}>{scan.status}</span>
                          </div>
                          <p className="text-[12px] font-medium text-slate-400">{scan.time} • {scan.locator}</p>
                       </div>
                    </div>
                  ))}
               </div>
               <footer className="p-6 border-t border-slate-50">
                  <button className="text-sm font-bold text-primary hover:underline w-full text-center">View All Today's Activity</button>
               </footer>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
