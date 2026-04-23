"use client";

import { useState } from "react";
import { 
  QrCode, 
  Search, 
  Filter, 
  Download, 
  ExternalLink, 
  ChevronDown, 
  Bell, 
  Settings, 
  LogOut, 
  Building2, 
  Smartphone, 
  CheckCircle2, 
  Info,
  Clock,
  User,
  ArrowRight
} from "lucide-react";
import { Logo } from "@/components/global/Logo";
import { QRScannerModal } from "@/components/scanner/QRScannerModal";
import { ManualEntryModal } from "@/components/scanner/ManualEntryModal";
export default function DashboardPage() {
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [isManualEntryOpen, setIsManualEntryOpen] = useState(false);

  const switchToManual = () => {
    setIsScannerOpen(false);
    setIsManualEntryOpen(true);
  };

  const switchToScanner = () => {
    setIsManualEntryOpen(false);
    setIsScannerOpen(true);
  };

  const checkins = [
    { time: "2:47 PM", name: "Sarah Miller", locator: "Austin Urban Flats", status: "Touring", statusColor: "bg-emerald-50 text-emerald-600 border-emerald-100" },
    { time: "1:15 PM", name: "DeShawn Williams", locator: "ATX Locators", status: "Completed", statusColor: "bg-slate-100 text-slate-600 border-slate-200", badge: "2" },
    { time: "11:32 AM", name: "Priya Patel", locator: "Smart City Locating", status: "Application", statusColor: "bg-indigo-50 text-indigo-600 border-indigo-100" },
  ];

  return (
    <div className="w-full max-w-[1440px] mx-auto px-6 py-8 space-y-10">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-[32px] font-bold text-secondary tracking-tight">Good afternoon, Marcus 👋</h1>
          <p className="text-slate-400 text-sm font-medium">Friday, April 17, 2026 · The Domain at Mueller</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
          <Download className="w-3.5 h-3.5" />
          Export Today's Log
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "TODAY'S VISITORS", value: "3", desc: "Nestangle renters checked in", color: "bg-indigo-600" },
          { label: "UNIQUE LOCATORS", value: "3", desc: "Different locators represented", color: "bg-emerald-500" },
          { label: "DUPLICATE ATTEMPTS", value: "0", desc: "No attribution conflicts today", color: "bg-slate-400" },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_2px_15px_rgba(0,0,0,0.02)] flex flex-col gap-4 relative overflow-hidden group">
            <div className={`absolute top-0 left-0 w-1 h-full ${stat.color}`} />
            <div className="flex justify-between items-center text-[11px] font-bold text-slate-400 tracking-wider">
              {stat.label}
              <User className="w-4 h-4 opacity-30" />
            </div>
            <div className="space-y-1">
              <p className="text-[44px] font-bold text-secondary leading-none">{stat.value}</p>
              <p className="text-[13px] font-medium text-slate-400">{stat.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Scan Card */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-12 text-center space-y-8">
            <span className="text-[11px] font-extrabold text-slate-400 tracking-[0.2em] uppercase">Scan Nestangle Pass</span>
            
            <button 
              onClick={() => setIsScannerOpen(true)}
              className="w-full max-w-[400px] mx-auto bg-[#312ECB] hover:bg-[#2522A0] text-white p-12 rounded-[24px] flex flex-col items-center justify-center gap-6 shadow-2xl shadow-indigo-200 transition-all group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent)] group-hover:scale-110 transition-transform duration-700" />
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <QrCode className="w-10 h-10" />
              </div>
              <div className="space-y-1 relative z-10">
                <h3 className="text-2xl font-bold">Scan New Nestangle Pass</h3>
                <p className="text-white/60 text-sm font-medium">Click to activate your camera</p>
              </div>
            </button>

            <div className="flex items-center gap-4 max-w-[300px] mx-auto py-2">
              <div className="h-px bg-slate-100 flex-1" />
              <span className="text-[10px] font-extrabold text-slate-300 tracking-widest">OR</span>
              <div className="h-px bg-slate-100 flex-1" />
            </div>

            <button 
              onClick={() => setIsManualEntryOpen(true)}
              className="text-sm font-bold text-primary hover:underline flex items-center gap-2 mx-auto transition-all"
            >
              Manual entry: Enter ID <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Check-ins Table */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-50 flex justify-between items-center">
              <h2 className="text-xl font-bold text-secondary">Today's Check-Ins</h2>
              <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                <Filter className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-50">
                    <th className="px-8 py-5 text-[11px] font-extrabold text-slate-400 tracking-wider">TIME</th>
                    <th className="px-8 py-5 text-[11px] font-extrabold text-slate-400 tracking-wider">RENTER NAME</th>
                    <th className="px-8 py-5 text-[11px] font-extrabold text-slate-400 tracking-wider">LOCATOR</th>
                    <th className="px-8 py-5 text-[11px] font-extrabold text-slate-400 tracking-wider">STATUS</th>
                    <th className="px-8 py-5 text-[11px] font-extrabold text-slate-400 tracking-wider text-right">ACTION</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {checkins.map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-8 py-6 text-sm text-slate-400 font-medium">{row.time}</td>
                      <td className="px-8 py-6 flex items-center gap-2">
                        <span className="text-sm font-bold text-secondary">{row.name}</span>
                        {row.badge && <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-orange-100 text-orange-600 text-[10px] font-bold">{row.badge}</span>}
                      </td>
                      <td className="px-8 py-6 text-sm text-slate-500 font-semibold">{row.locator}</td>
                      <td className="px-8 py-6">
                        <span className={`px-3 py-1 rounded-full text-[11px] font-bold border ${row.statusColor}`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <button className="text-sm font-bold text-primary group-hover:underline">View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sidebar Space */}
        <div className="space-y-8">
          {/* Property Card */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-6">
            <div className="flex justify-between items-start">
              <div className="space-y-4 flex-1">
                <h3 className="text-[22px] font-bold text-secondary leading-tight">The Domain at Mueller</h3>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-[11px] font-bold text-slate-500">Nestangle Verified Property</span>
                </div>
              </div>
              <div className="p-3 bg-slate-100 text-slate-400 rounded-xl">
                <Building2 className="w-5 h-5 font-bold" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-4">
              <div className="space-y-2">
                <p className="text-[11px] font-extrabold text-slate-300 tracking-wider">ADDRESS</p>
                <p className="text-[13px] font-semibold text-slate-500 leading-relaxed">
                  2800 Mueller Blvd<br />Austin, TX 78723
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-[11px] font-extrabold text-slate-300 tracking-wider">UNITS</p>
                <p className="text-[13px] font-bold text-secondary">312 Total</p>
              </div>
            </div>

            <div className="space-y-3 pt-2">
               <p className="text-[11px] font-extrabold text-slate-300 tracking-wider">ADMIN</p>
               <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold">DT</div>
                 <span className="text-[13px] font-bold text-secondary">Diana Torres</span>
               </div>
            </div>

            <div className="pt-4 border-t border-slate-50">
               <button className="text-sm font-bold text-primary hover:underline flex items-center gap-2 transition-all">
                  Manage Team <ArrowRight className="w-4 h-4" />
               </button>
            </div>
          </div>

          {/* Guide Card */}
          <div className="bg-[#F0F3FF] rounded-3xl p-8 space-y-8">
            <div className="flex items-center gap-3">
               <div className="p-2 bg-blue-100 text-primary rounded-lg"><Info className="w-5 h-5" /></div>
               <h4 className="text-lg font-bold text-secondary">How to check in a visitor</h4>
            </div>

            <div className="space-y-8">
              {[
                { step: "1", title: "Ask for their Nestangle Pass", desc: "Renters receive this via SMS from their locator." },
                { step: "2", title: "Click the big blue button", desc: "Use the scanner on the left to read their QR code." },
                { step: "3", title: "Verify Identity", desc: "Check their ID against the name on the scanned pass." },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                   <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white text-slate-400 text-sm font-bold flex items-center justify-center mt-1 border border-blue-50 shadow-sm">{item.step}</div>
                   <div className="space-y-1">
                      <p className="text-sm font-bold text-secondary">{item.title}</p>
                      <p className="text-[12px] font-medium text-slate-500 leading-relaxed">{item.desc}</p>
                   </div>
                </div>
              ))}

              <div className="flex gap-4">
                 <div className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-400 text-white flex items-center justify-center mt-1 shadow-md shadow-emerald-200">
                   <CheckCircle2 className="w-5 h-5" />
                 </div>
                 <div className="space-y-1">
                    <p className="text-sm font-bold text-emerald-600">Attribution locked — done!</p>
                    <p className="text-[12px] font-medium text-slate-500 leading-relaxed">The locator is credited and the renter is ready to tour.</p>
                 </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-blue-50 flex items-start gap-4">
               <Smartphone className="w-5 h-5 text-orange-400 mt-0.5" />
               <div className="space-y-1">
                  <p className="text-[13px] font-bold text-secondary">Dead phone?</p>
                  <p className="text-[12px] font-medium text-slate-500 leading-relaxed">
                     If the renter can't show their pass, use the "Manual entry" link and type in their phone number.
                  </p>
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
    </div>
  );
}

