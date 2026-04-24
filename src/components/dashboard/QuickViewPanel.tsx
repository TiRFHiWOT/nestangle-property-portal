import { X, User, Phone, Mail, MapPin, Calendar, Clock, ChevronRight, ShieldCheck, Ticket } from "lucide-react";
import { useEffect, useState } from "react";

interface QuickViewPanelProps {
  checkInId: string | null;
  onClose: () => void;
}

export function QuickViewPanel({ checkInId, onClose }: QuickViewPanelProps) {
  if (!checkInId) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      {/* Centered Modal Container */}
      <div className="relative w-full max-w-lg bg-white rounded-[32px] border border-slate-200 shadow-[0_30px_100px_rgba(0,0,0,0.2)] overflow-hidden flex flex-col animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="px-8 py-6 flex items-center justify-between border-b border-slate-100">
          <h3 className="text-[18px] font-bold text-secondary font-outfit">Visitor Verification</h3>
          <button 
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-8 py-10 space-y-8 no-scrollbar">
          {/* Identity Section */}
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-3xl bg-primary/5 flex items-center justify-center border border-primary/10 shadow-inner">
              <User className="w-10 h-10 text-primary" />
            </div>
            <div className="space-y-1.5 text-left">
              <h4 className="text-[24px] font-black text-secondary leading-tight font-outfit uppercase">Sarah Miller</h4>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-[10px] font-black text-emerald-600 border border-emerald-100 rounded-full uppercase tracking-widest">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified Identity
              </div>
            </div>
          </div>

          {/* Contact & Pass Info Grid */}
          <div className="grid grid-cols-1 gap-5 bg-slate-50 border border-slate-200/60 p-6 rounded-[24px]">
            {[
              { icon: Phone, label: "Phone", value: "+1 (512) 555-0842" },
              { icon: Mail, label: "Email", value: "s.miller@example.com" },
              { icon: Ticket, label: "Pass ID", value: "NEST-482-901" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 shadow-sm">
                  <item.icon className="w-4.5 h-4.5" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</p>
                  <p className="text-[14px] font-bold text-slate-600">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Detailed Metadata Table */}
          <div className="space-y-4">
            <h5 className="px-1 text-[11px] font-black text-slate-400 uppercase tracking-widest">Metadata Context</h5>
            <div className="bg-white rounded-[24px] border border-slate-100 divide-y divide-slate-50 overflow-hidden">
              {[
                { icon: Calendar, label: "Date", value: "April 23, 2026" },
                { icon: Clock, label: "Check-in Time", value: "2:47 PM" },
                { icon: MapPin, label: "Locator Agency", value: "Austin Urban Flats", color: "text-primary" },
              ].map((row, i) => (
                <div key={i} className="px-6 py-5 flex items-center justify-between group cursor-default">
                  <div className="flex items-center gap-3">
                    <row.icon className="w-4 h-4 text-slate-400" />
                    <span className="text-[13px] font-bold text-slate-500">{row.label}</span>
                  </div>
                  <span className={`text-[13px] font-black uppercase ${row.color || "text-secondary"}`}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className="px-8 py-8 bg-slate-50 border-t border-slate-100 flex flex-col gap-4">
           <button onClick={onClose} className="w-full py-5 bg-primary text-white text-[13px] font-black uppercase tracking-widest rounded-[18px] shadow-2xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all">
             Audit Verification Record
           </button>
           <button onClick={onClose} className="w-full py-4 bg-white border border-slate-200 text-slate-500 text-[12px] font-black uppercase tracking-widest rounded-[18px] hover:bg-slate-50 transition-all">
             Close Preview
           </button>
        </div>
      </div>
    </div>
  );
}
