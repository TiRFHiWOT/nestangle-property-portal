"use client";

import { X, Camera, QrCode, Laptop, AlertCircle } from "lucide-react";

interface ScannerHUDProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToManual?: () => void;
}

export function ScannerHUD({ isOpen, onClose, onSwitchToManual }: ScannerHUDProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Modal Container - ORIGINAL FIRST COMMIT DESIGN */}
      <div className="relative w-full max-w-[900px] bg-white rounded-[24px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col font-outfit">

        {/* Header - Original Slate/Navy */}
        <header className="bg-[#1A2E44] px-6 py-5 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 flex items-center justify-center">
              <QrCode className="w-4 h-4" />
            </div>
            <span className="font-bold text-[16px] tracking-tight">Scanning for Nestangle Pass</span>
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse ml-1" />
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors text-[14px] font-bold"
          >
            Cancel
          </button>
        </header>

        <div className="flex flex-col lg:flex-row flex-1 min-h-[500px]">
          {/* Camera Viewport - Original Square Layout */}
          <div className="flex-[1.2] bg-[#111] relative flex items-center justify-center p-12">
            <div className="relative w-full max-w-[320px] aspect-square flex items-center justify-center overflow-hidden">
              {/* Corner Marks */}
              <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-white rounded-tl-sm z-20" />
              <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-white rounded-tr-sm z-20" />
              <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-white rounded-bl-sm z-20" />
              <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-white rounded-br-sm z-20" />

              {/* Mock Camera Circle */}
              <div className="w-[85%] h-[85%] rounded-full border-[8px] border-white/5 bg-gradient-to-tr from-zinc-900 to-black relative overflow-hidden flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-zinc-800/50 blur-3xl absolute" />
                <div className="relative w-20 h-20 rounded-full border-2 border-white/10 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-zinc-900 shadow-inner flex items-center justify-center">
                    <div className="w-6 h-6 rounded-full bg-blue-500/10 blur-sm" />
                  </div>
                </div>
              </div>

              {/* Scanning Blue Line */}
              <div className="absolute inset-x-0 h-1 bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)] z-10 animate-scan" />
            </div>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md px-6 py-3 rounded-full border border-white/10">
              <p className="text-white text-[13px] font-bold tracking-tight whitespace-nowrap">
                Align the renter's QR code within the frame
              </p>
            </div>
          </div>

          {/* Instructions Side */}
          <div className="flex-1 bg-white p-8 md:p-12 flex flex-col">
            <div className="mb-8 flex items-center justify-center w-12 h-12 rounded-2xl bg-blue-50 text-[#1A2E44] border border-blue-100">
              <QrCode className="w-6 h-6" />
            </div>

            <div className="space-y-6 flex-1">
              <div className="space-y-2">
                <h3 className="text-[26px] font-bold text-[#1A2E44]">Ready to scan</h3>
                <p className="text-slate-500 text-[15px] leading-relaxed font-medium">
                  Ask the prospective tenant to present their Nestangle Pass QR code on their mobile device.
                </p>
              </div>

              <div className="space-y-5 pt-4">
                {[
                  "Ensure screen brightness is turned up.",
                  "Hold device 6-8 inches from camera.",
                  "Hold steady until beep."
                ].map((step, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-100 text-slate-500 text-[11px] font-bold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </div>
                    <p className="text-[14px] font-bold text-[#1A2E44]/70">{step}</p>
                  </div>
                ))}
              </div>

              <div className="bg-[#EEF2FF] p-5 rounded-2xl flex items-start gap-4 border border-blue-100 mt-6">
                <div className="bg-[#2563EB] p-1.5 rounded-lg flex-shrink-0 mt-0.5">
                  <Laptop className="w-4 h-4 text-white" />
                </div>
                <p className="text-[13px] font-bold font-inter leading-relaxed text-[#1A2E44]/70">
                  Using default built-in webcam. You can change this in your browser settings.
                </p>
              </div>
            </div>

            <button
              onClick={onSwitchToManual}
              className="w-full bg-slate-100 hover:bg-slate-200 text-[#1A2E44] font-black uppercase tracking-widest text-[11px] py-5 rounded-xl transition-all mt-8 active:scale-[0.98]"
            >
              Enter Pass ID Manually
            </button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes scan {
          0% { transform: translateY(-160px); }
          100% { transform: translateY(160px); }
        }
        .animate-scan {
          animation: scan 3s linear infinite alternate;
        }
      `}</style>
    </div>
  );
}
