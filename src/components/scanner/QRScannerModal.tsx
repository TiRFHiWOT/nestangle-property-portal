"use client";

import { X, Camera, QrCode, Laptop, AlertCircle } from "lucide-react";

interface QRScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToManual?: () => void;
}

export function QRScannerModal({ isOpen, onClose, onSwitchToManual }: QRScannerModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop with extreme blur and dark tint */}
      <div
        className="absolute inset-0 bg-[#0C0E28]/95 backdrop-blur-xl animate-in fade-in duration-500"
        onClick={onClose}
      />

      {/* Close Button */}
      <button 
        onClick={onClose}
        className="absolute top-8 right-8 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all z-[110] group"
      >
        <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
      </button>

      <div className="relative w-full max-w-4xl px-6 flex flex-col items-center justify-center z-[105] space-y-12 animate-in zoom-in-95 duration-500">
        
        {/* Animated Scanner Frame */}
        <div className="relative group">
          {/* Outer Glow */}
          <div className="absolute -inset-4 bg-primary/20 rounded-[40px] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          
          <div className="relative w-[320px] md:w-[480px] aspect-square rounded-[32px] border border-white/20 overflow-hidden bg-black shadow-2xl">
            {/* Viewport Corners */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-[3px] border-l-[3px] border-primary rounded-tl-xl z-20" />
            <div className="absolute top-0 right-0 w-16 h-16 border-t-[3px] border-r-[3px] border-primary rounded-tr-xl z-20" />
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-[3px] border-l-[3px] border-primary rounded-bl-xl z-20" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-[3px] border-r-[3px] border-primary rounded-br-xl z-20" />

            {/* Mock Camera View */}
            <div className="absolute inset-0 flex items-center justify-center opacity-40">
               <div className="w-[80%] h-[80%] rounded-full border border-white/5 animate-pulse" />
               <div className="absolute inset-x-0 top-1/2 h-px bg-white/5" />
               <div className="absolute inset-y-0 left-1/2 w-px bg-white/5" />
            </div>

            {/* The Scanning Bar */}
            <div className="absolute inset-x-0 h-40 bg-gradient-to-b from-transparent via-primary/40 to-transparent z-10 animate-scan pointer-events-none" />
            <div className="absolute inset-x-0 h-[2px] bg-primary shadow-[0_0_20px_#312ECB] z-10 animate-scan pointer-events-none" />

            {/* Feedback Mask */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(0,0,0,0.6)_100%)]" />
          </div>
        </div>

        {/* Textual Feedback */}
        <div className="text-center space-y-6 max-w-lg">
          <div className="space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Position Nestangle Pass</h2>
            <p className="text-slate-400 text-base md:text-lg font-medium leading-relaxed">
              Scan the QR code received from the locator to instantly verify the visit and lock attribution.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
             <div className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm font-bold text-white/90">Camera Active</span>
             </div>
             <div className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 flex items-center gap-3">
                <Laptop className="w-4 h-4 text-slate-400" />
                <span className="text-sm font-semibold text-white/70">Main Webcam</span>
             </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-6 w-full max-w-md pt-4">
           <button 
             onClick={onSwitchToManual}
             className="flex-1 w-full bg-white text-[#0C0E28] font-bold py-4 rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-white/5"
           >
             Enter ID Manually
           </button>
           <button 
             onClick={onClose}
             className="flex-1 w-full bg-white/5 border border-white/10 text-white font-bold py-4 rounded-2xl hover:bg-white/10 transition-all"
           >
             Nevermind
           </button>
        </div>
      </div>

      <style jsx global>{`
        @keyframes scan {
          0% { transform: translateY(-320px); }
          100% { transform: translateY(320px); }
        }
        .animate-scan {
          animation: scan 4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
      `}</style>
    </div>
  );
}
