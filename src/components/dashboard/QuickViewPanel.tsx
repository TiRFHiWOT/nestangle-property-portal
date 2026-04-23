import { X, User, Phone, Mail, MapPin, Calendar, Clock, ChevronRight, ShieldCheck, Ticket } from "lucide-react";
import { useEffect, useState } from "react";

interface QuickViewPanelProps {
  checkInId: string | null;
  onClose: () => void;
}

export function QuickViewPanel({ checkInId, onClose }: QuickViewPanelProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (checkInId) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }, [checkInId]);

  if (!checkInId && !isVisible) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-slate-900/10 backdrop-blur-[2px] z-[70] transition-opacity duration-300 ${checkInId ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={onClose}
      />
      
      {/* Panel */}
      <div 
        className={`fixed top-0 right-0 h-screen w-full max-w-[420px] bg-white border-l border-slate-100 shadow-2xl z-[80] transition-transform duration-500 ease-out transform ${checkInId ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex flex-col h-full bg-[#fcfcfd]">
          {/* Header */}
          <div className="px-6 py-5 flex items-center justify-between bg-white border-b border-slate-100">
            <h3 className="text-base font-bold text-secondary">Visitor Details</h3>
            <button 
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-8 space-y-8">
            {/* Identity Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
              <div className="flex items-center gap-4 pb-4 border-b border-slate-50">
                <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center border border-primary/10">
                  <User className="w-8 h-8 text-primary" />
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-lg font-bold text-secondary tracking-tight">Sarah Miller</h4>
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-emerald-50 text-[10px] font-black text-emerald-600 border border-emerald-100 rounded uppercase tracking-wider">
                    <ShieldCheck className="w-3 h-3" />
                    Verified Renter
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {[
                  { icon: Phone, label: "Phone", value: "+1 (512) 555-0842" },
                  { icon: Mail, label: "Email", value: "s.miller@example.com" },
                  { icon: Ticket, label: "Pass ID", value: "NEST-482-901" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400">
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{item.label}</p>
                      <p className="text-[13px] font-semibold text-slate-600">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Visit Details */}
            <div className="space-y-4">
              <h5 className="px-1 text-[11px] font-black text-slate-400 uppercase tracking-[0.1em]">Visit Information</h5>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm divide-y divide-slate-50">
                <div className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span className="text-[13px] font-medium text-slate-600">Date</span>
                  </div>
                  <span className="text-[13px] font-bold text-secondary">April 23, 2026</span>
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span className="text-[13px] font-medium text-slate-600">Check-in Time</span>
                  </div>
                  <span className="text-[13px] font-bold text-secondary">2:47 PM</span>
                </div>
                <div className="p-4 flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span className="text-[13px] font-medium text-slate-600">Locator Agency</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-primary">
                    <span className="text-[13px] font-bold">Austin Urban Flats</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="pt-4 space-y-3">
               <button className="w-full py-3.5 bg-primary text-white text-[13px] font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-[#2522A0] transition-all transform hover:scale-[1.02] active:scale-[0.98]">
                 Mark as Completed
               </button>
               <button className="w-full py-3.5 bg-white border border-slate-200 text-slate-600 text-[13px] font-bold rounded-xl hover:bg-slate-50 transition-all">
                 Resend Pass Confirmation
               </button>
            </div>
          </div>
          
          {/* Footer Branding */}
          <div className="p-6 text-center border-t border-slate-100 bg-white">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Real-time synchronization secure
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
