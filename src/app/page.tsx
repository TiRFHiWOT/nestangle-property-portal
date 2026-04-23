"use client";

import { CheckCircle2, History, Download, Mail, ArrowRight } from "lucide-react";
import { Logo } from "@/components/global/Logo";
import { Footer } from "@/components/global/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <div className="h-screen flex flex-col overflow-hidden font-outfit">
      <main className="flex-1 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
        <div className="bg-secondary text-white relative overflow-hidden flex justify-end">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute bottom-[-5%] right-[-5%] w-[30%] h-[30%] bg-white/5 blur-[100px] rounded-full pointer-events-none" />

          <div className="w-full max-w-3xl p-8 md:p-16 lg:p-24 flex flex-col justify-center relative z-10">
            <div className="space-y-12">
              <Logo color="white" />

              <div className="space-y-6">
                <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold leading-[1.1] tracking-tight text-white font-headline">
                  The simplest way to verify a Nestangle renter.
                </h1>
                <p className="text-white/60 text-lg md:text-xl leading-relaxed max-w-lg">
                  No software to install. No training required. Just scan a QR code and attribution is locked in instantly.
                </p>
              </div>

              <ul className="space-y-10">
                <li className="flex items-start gap-4 group">
                  <div className="mt-1 bg-primary/20 p-1.5 rounded-full ring-1 ring-primary/30 transition-all group-hover:ring-primary/60">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-lg md:text-xl font-medium text-slate-200 transition-colors group-hover:text-white">Scan a Nestangle Pass in under 3 seconds</span>
                </li>
                <li className="flex items-start gap-4 group">
                  <div className="mt-1 bg-primary/20 p-1.5 rounded-full ring-1 ring-primary/30 transition-all group-hover:ring-primary/60">
                    <History className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-lg md:text-xl font-medium text-slate-200 transition-colors group-hover:text-white">Automatic timestamped attribution record</span>
                </li>
                <li className="flex items-start gap-4 group">
                  <div className="mt-1 bg-primary/20 p-1.5 rounded-full ring-1 ring-primary/30 transition-all group-hover:ring-primary/60">
                    <Download className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-lg md:text-xl font-medium text-slate-200 transition-colors group-hover:text-white">Export your visitor log to CSV anytime</span>
                </li>
              </ul>
              
              <div className="pt-4 text-neutral font-medium">
                Free for all properties. No credit card required.
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white flex items-center justify-start p-6 md:p-16">
          <div className="w-full max-w-2xl flex justify-center">
            <div className="max-w-md bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] p-8 md:p-12 border border-blue-100/50">
              <div className="space-y-8">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-primary border border-blue-100 shadow-sm transition-transform hover:scale-105 duration-300">
                  <span className="text-2xl font-black font-headline">N</span>
                </div>

                <div className="space-y-2">
                  <h2 className="text-3xl md:text-[33px] font-bold text-secondary tracking-tight font-headline">Sign in to your property</h2>
                  <p className="text-neutral font-medium text-lg leading-relaxed">We'll send a secure login link to your email. No password needed.</p>
                </div>

                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="space-y-2.5">
                    <label htmlFor="email" className="text-sm font-bold text-neutral uppercase tracking-wider font-headline">Work Email Address</label>
                    <input
                      id="email"
                      type="email"
                      placeholder="manager@theaustonian.com"
                      className="w-full px-5 py-4 rounded-xl border border-blue-100 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all placeholder:text-neutral/30 text-secondary text-lg"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-5 px-6 rounded-xl flex items-center justify-center gap-3 transition-all transform active:scale-[0.98] shadow-lg shadow-primary/20"
                  >
                    <Mail className="w-5 h-5" />
                    Send Login Link
                  </button>
                </form>

                <div className="relative pt-2">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-slate-100"></span>
                  </div>
                  <div className="relative flex justify-center text-xs font-bold uppercase tracking-[0.2em] text-neutral/40">
                    <span className="bg-white px-6">OR</span>
                  </div>
                </div>

                <div className="text-center space-y-3">
                  <p className="text-neutral font-medium tracking-tight">New to Nestangle for Properties?</p>
                  <Link href="/onboarding" className="inline-flex items-center gap-2 text-primary font-bold hover:text-primary/80 transition-colors group">
                    Create a free property account
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>

                <div className="pt-6 border-t border-slate-100 flex justify-center">
                  <p className="text-xs text-neutral/60 text-center leading-relaxed max-w-[300px]">
                    By signing in you agree to Nestangle's <a href="#" className="underline hover:text-primary transition-colors">Terms of Service</a> and <a href="#" className="underline hover:text-primary transition-colors">Privacy Policy</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
