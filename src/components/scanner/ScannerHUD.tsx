"use client";

import { X, QrCode, Terminal, ShieldCheck, Activity, History, ChevronLeft } from "lucide-react";
import { useState, useEffect, useRef } from "react";

interface ScanLog {
  id: string;
  timestamp: string;
  passId: string;
  status: "SUCCESS" | "INVALID" | "PENDING";
  renter: string;
}

interface ScannerHUDProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ScannerHUD({ isOpen, onClose }: ScannerHUDProps) {
  const [logs, setLogs] = useState<ScanLog[]>([
    { id: "1", timestamp: "18:42:01", passId: "NP-88392X", status: "SUCCESS", renter: "Sarah Miller" },
    { id: "2", timestamp: "18:35:12", passId: "NP-12231Z", status: "SUCCESS", renter: "DeShawn Williams" },
    { id: "3", timestamp: "18:22:45", passId: "NP-INVALID", status: "INVALID", renter: "Unknown" },
  ]);

  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-secondary/80 backdrop-blur-md animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      {/* Centered Modal Container */}
      <div className="relative w-full max-w-4xl h-full max-h-[85vh] bg-[#0C0E28] rounded-[32px] border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col md:flex-row animate-in zoom-in-95 duration-300">
        
        {/* Main Scanner Section (Left in Desktop) */}
        <div className="flex-1 flex flex-col border-r border-white/5 relative">
          {/* HUD Header */}
          <div className="px-6 py-5 bg-[#111333] border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center text-primary">
                <QrCode className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-[14px] font-black text-white/90 uppercase tracking-[0.1em]">Verification HUD</h2>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter font-mono">Camera: ACTIVE / 60FPS</span>
                </div>
              </div>
            </div>
            
            <button 
              onClick={onClose}
              className="md:hidden p-2 hover:bg-white/5 rounded-xl transition-colors text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 p-6 flex flex-col justify-center bg-black/40">
            {/* Camera Feed Mock */}
            <div className="relative aspect-square md:aspect-video bg-black rounded-[24px] border border-slate-800 overflow-hidden group max-w-2xl mx-auto w-full">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
              
              {/* Scanning Reticle */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 md:w-64 md:h-64 border-2 border-primary/40 rounded-[32px] relative">
                  <div className="absolute -top-1 -left-1 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-xl shadow-[0_0_15px_#312ECB]" />
                  <div className="absolute -top-1 -right-1 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-xl shadow-[0_0_15px_#312ECB]" />
                  <div className="absolute -bottom-1 -left-1 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-xl shadow-[0_0_15px_#312ECB]" />
                  <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-xl shadow-[0_0_15px_#312ECB]" />
                  <div className="absolute left-4 right-4 h-[2px] bg-primary/60 shadow-[0_0_20px_#312ECB] animate-scan" />
                </div>
              </div>

              <div className="absolute top-6 left-6 font-mono text-[9px] font-bold text-slate-400 space-y-1 uppercase">
                <p>ISO: 800 · F/2.8</p>
                <p>NEST_OS v2.1.0-STABLE</p>
              </div>
              
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full px-10 text-center">
                <div className="bg-black/60 backdrop-blur-md border border-white/10 p-4 rounded-2xl">
                   <p className="text-[13px] font-bold text-white/90">Position pass within the frame</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 bg-[#111333] border-t border-white/5 md:hidden">
             <button onClick={onClose} className="w-full py-4 bg-primary text-white text-[13px] font-black uppercase tracking-widest rounded-xl transition-all active:scale-[0.98]">
                Close Scanner
             </button>
          </div>
        </div>

        {/* Sidebar Results Section (Right in Desktop) */}
        <div className="w-full md:w-[340px] flex flex-col bg-[#08091a]">
          <div className="px-6 py-5 border-b border-white/5 bg-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Real-time Stream</span>
            </div>
            <button 
              onClick={onClose}
              className="hidden md:flex p-1.5 hover:bg-white/5 rounded-lg transition-colors text-slate-500 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 p-5 font-mono overflow-y-auto space-y-4 no-scrollbar">
            {logs.map((log) => (
              <div key={log.id} className="group animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex items-center justify-between text-[10px] mb-1.5 opacity-60">
                  <span>[{log.timestamp}] SCAN</span>
                  <span className={log.status === "SUCCESS" ? "text-emerald-500" : "text-rose-500"}>{log.status}</span>
                </div>
                <div className="flex items-center gap-3 bg-white/5 border border-white/5 p-3 rounded-xl transition-colors">
                  <div className={`w-1 h-6 rounded-full ${log.status === "SUCCESS" ? "bg-emerald-500" : "bg-rose-500"}`} />
                  <div className="flex-1 overflow-hidden">
                     <p className="text-[12px] font-bold text-white/90 truncate">{log.renter}</p>
                     <p className="text-[10px] text-slate-500 font-mono tracking-tight">{log.passId}</p>
                  </div>
                </div>
              </div>
            ))}
            <div ref={logEndRef} />
          </div>

          <div className="p-6 border-t border-white/5 space-y-4">
              <div className="flex items-center gap-3 p-4 bg-primary/10 border border-primary/20 rounded-2xl">
                 <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
                 <p className="text-[10px] font-bold text-white/70 leading-relaxed uppercase">
                    Encrypted Session: Secure verification active.
                 </p>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
}
