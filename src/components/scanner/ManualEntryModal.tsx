"use client";

import { X, Keyboard, Search, Info, ShieldCheck, QrCode, ArrowLeft } from "lucide-react";

interface ManualEntryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToScanner?: () => void;
}

export function ManualEntryModal({ isOpen, onClose, onSwitchToScanner }: ManualEntryModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-500"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-[500px] bg-white rounded-[40px] shadow-[0_20px_70px_rgba(0,0,0,0.15)] overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-8 duration-500 flex flex-col font-outfit border border-slate-100">
        
        {/* Header */}
        <div className="px-8 pt-8 flex items-center justify-end">
          <button onClick={onClose} className="p-2 hover:bg-slate-50 rounded-full transition-colors text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-8 md:p-10 flex flex-col items-center text-center space-y-8">
          {/* Icon */}
          <div className="w-16 h-16 bg-[#EEF2FF] rounded-full flex items-center justify-center text-[#312ECB] shadow-inner">
            <Keyboard className="w-8 h-8" />
          </div>

          <div className="space-y-3">
            <h2 className="text-[28px] font-bold text-secondary tracking-tight">Enter Pass ID Manually</h2>
            <p className="text-slate-500 text-[14.5px] leading-relaxed font-medium">
              Ask the renter to open their Nestangle app and read you the 8-character ID beneath their QR code.
            </p>
          </div>

          {/* Form Card */}
          <div className="w-full bg-white rounded-3xl space-y-6 text-left">
            {/* ID Field */}
            <div className="space-y-3">
              <div className="flex justify-between items-end">
                <label className="text-[13px] font-bold text-secondary tracking-tight">Nestangle Pass ID</label>
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">Format: NP-XXXXXXXX</span>
              </div>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-2xl font-bold text-secondary">NP-</div>
                <input 
                  type="text" 
                  placeholder="RX8B3D9Z"
                  className="w-full pl-20 pr-5 py-6 bg-white border-2 border-[#312ECB]/20 focus:border-[#312ECB] focus:ring-4 focus:ring-[#312ECB]/5 rounded-2xl text-2xl font-bold text-secondary placeholder:text-slate-100 transition-all outline-none"
                />
              </div>
              <div className="flex justify-between items-center px-1">
                 <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400">
                    <Info className="w-3.5 h-3.5" />
                    Pass IDs are case-insensitive
                 </div>
                 <button className="text-[11px] font-bold text-primary hover:opacity-70 transition-opacity uppercase tracking-widest">Clear</button>
              </div>
            </div>

            {/* Name Field */}
            <div className="space-y-3">
              <label className="text-[13px] font-bold text-secondary tracking-tight">Renter Name <span className="text-slate-300 font-normal">(Optional)</span></label>
              <input 
                type="text" 
                placeholder="e.g. Sarah Miller"
                className="w-full px-5 py-4 bg-slate-50 border border-slate-100 focus:border-[#312ECB] rounded-xl text-[15px] font-semibold text-secondary placeholder:text-slate-300 transition-all outline-none"
              />
            </div>

            {/* Action Button */}
            <button className="w-full bg-[#312ECB] hover:bg-[#2522A0] text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl shadow-indigo-200 group active:scale-[0.98]">
              <Search className="w-5 h-5 transition-transform group-hover:scale-110" />
              <span className="text-lg">Look Up Pass</span>
            </button>

            {/* Audit Notice */}
            <div className="bg-[#EEF2FF] p-5 rounded-2xl flex items-start gap-4 border border-blue-50">
               <ShieldCheck className="w-5 h-5 text-[#312ECB] mt-0.5" />
               <p className="text-[12.5px] font-semibold leading-relaxed text-[#1A2E44]/70">
                 <span className="text-secondary font-bold">Audit Notice:</span> Manual entry passes are fully valid but are flagged for routine security review. Ensure you verify the renter's identity if prompted.
               </p>
            </div>
          </div>

          {/* Footer Navigation */}
          <button 
            onClick={onSwitchToScanner}
            className="flex items-center gap-2 text-primary font-bold text-sm py-4 hover:opacity-70 transition-opacity"
          >
            <QrCode className="w-4 h-4" />
            Try scanning again
          </button>
        </div>
      </div>
    </div>
  );
}
