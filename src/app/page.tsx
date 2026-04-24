"use client";

import { CheckCircle2, History, Download, Mail, ArrowRight, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/global/Logo";
import Link from "next/link";

export default function Home() {
   return (
      <div className="min-h-screen flex flex-col bg-white overflow-x-hidden font-outfit selection:bg-primary selection:text-white">
         <main className="flex-1 flex flex-col md:flex-row min-h-screen">

            <div className="w-full md:w-[55%] bg-[#0C0E28] relative overflow-hidden flex flex-col items-end min-h-[60vh] md:min-h-screen">

               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] pointer-events-none" />
               <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-primary/20 blur-[160px] rounded-full animate-pulse duration-[10s]" />
               <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/10 blur-[140px] rounded-full" />

               <div className="w-full max-w-[792px] flex-1 flex flex-col justify-center p-12 md:p-24 relative z-10">
                  <div>
                     <Link href="/" className="inline-block active:scale-95 transition-transform py-8">
                        <Logo color="white" className="h-10 w-auto" />
                     </Link>
                  </div>

                  <div className="space-y-12">
                     <div className="space-y-6">
                        <div className="inline-flex items-center w-fit gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-black text-white/40 uppercase tracking-[0.2em] mb-4">
                           <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                           Enterprise Proxy Verification
                        </div>
                        <h1 className="text-5xl md:text-6xl font-extrabold leading-[1.05] tracking-tight text-white font-outfit italic">
                           The simplest way to verify a Nestangle renter.
                        </h1>
                        <p className="text-slate-400 text-lg md:text-xl leading-relaxed font-medium">
                           No software to install. No training required. Just scan a QR code and attribution is locked in instantly.
                        </p>
                     </div>

                     <div className="grid grid-cols-1 gap-10">
                        {[
                           { icon: CheckCircle2, text: "Scan a Nestangle Pass in under 3 seconds" },
                           { icon: History, text: "Automatic timestamped attribution record" },
                           { icon: Download, text: "Export your visitor log to CSV anytime" },
                        ].map((item, i) => (
                           <div key={i} className="flex items-center gap-5 group">
                              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform group-hover:bg-primary group-hover:text-white group-hover:shadow-[0_0_20px_rgba(49,46,203,0.4)]">
                                 <item.icon className="w-5 h-5" />
                              </div>
                              <span className="text-lg font-bold text-slate-300 group-hover:text-white transition-colors">{item.text}</span>
                           </div>
                        ))}
                     </div>
                  </div>

                  <div className="pt-12 flex items-center gap-3">
                     <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10B981]" />
                     <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest font-mono">Free for all properties. No credit card required.</p>
                  </div>
               </div>
            </div>

            <div className="w-full md:w-[45%] bg-[#F8F9FC] relative overflow-hidden flex flex-col items-start p-8 md:p-24 justify-center">
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] pointer-events-none" />

               <div className="w-full max-w-[648px] relative z-10">
                  <div className="w-full max-w-md">
                     <div className="bg-transparent rounded-[40px] border border-slate-200 p-10 space-y-6 group/card transition-all hover:border-primary/20">

                        <div className="space-y-4">
                           <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary/20 transition-transform group-hover/card:-rotate-6">
                              <Mail className="w-7 h-7" />
                           </div>
                           <div className="space-y-3">
                              <h2 className="text-3xl font-bold text-secondary tracking-tighter leading-tight font-outfit uppercase">Sign in to your property</h2>
                              <p className="text-slate-400 font-bold text-[14px]">
                                 We'll send a secure login link to your email. No password needed.
                              </p>
                           </div>
                        </div>

                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                           <div className="space-y-2">
                              <div className="flex justify-between">
                                 <label className="text-[11px] font-bold text-slate-500 tracking-[0.1em]">Work Email Address</label>
                              </div>
                              <input
                                 type="email"
                                 placeholder="manager@theaustonian.com"
                                 className="w-full px-6 py-5 rounded-2xl bg-slate-50 border border-gray-200 focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all outline-none text-[15px] font-bold text-secondary placeholder:text-slate-300"
                              />
                           </div>

                           <button
                              className="w-full bg-primary hover:bg-[#2522A0] text-white font-black py-5 rounded-2xl flex items-center justify-center gap-4 transition-all active:scale-[0.98] shadow-2xl shadow-primary/30 uppercase tracking-[0.1em] text-[13px] border border-white/10 group/btn"
                           >
                              <Mail className="w-4 h-4" />
                              <span>Send Login Link</span>
                              <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                           </button>
                        </form>

                        <div className="text-center space-y-4 relative">

                           <div className="relative px-4 inline-block text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">or</div>
                        </div>

                        <div className="text-center space-y-4">
                           <p className="text-[13px] font-bold text-slate-400">New to Nestangle for Properties?</p>
                           <Link href="/onboarding" className="inline-flex items-center gap-2 px-6 py-3 bg-slate-50 border border-slate-200 rounded-xl text-secondary font-black text-[12px] uppercase tracking-widest hover:bg-white hover:border-primary/40 hover:text-primary transition-all active:scale-95">
                              Create free account
                           </Link>
                        </div>
                     </div>

                     <div className="mt-6 text-center space-y-4">
                        <p className="text-[14px] text-slate-400 leading-relaxed max-w-[350px] font-medium mx-auto tracking-tighter">
                           By signing in you agree to Nestangle's Terms of Service and Privacy Policy
                        </p>
                     </div>
                  </div>
               </div>
            </div>
         </main>
      </div>
   );
}
