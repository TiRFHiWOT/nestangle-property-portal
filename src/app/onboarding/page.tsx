"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Timer, Settings, Loader2, ShieldCheck, Activity } from "lucide-react";
import { Footer } from "@/components/global/Footer";
import { Stepper } from "@/components/onboarding/Stepper";
import { StepPropertyDetails } from "@/components/onboarding/StepPropertyDetails";
import { StepAccountDetails } from "@/components/onboarding/StepAccountDetails";
import { StepAddTeam } from "@/components/onboarding/StepAddTeam";
import { Logo } from "@/components/global/Logo";
import Link from "next/link";
import { onboardingSchema, OnboardingValues } from "@/lib/validations/onboarding";

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    control,
    formState: { errors },
  } = useForm<OnboardingValues>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      communityName: "",
      propertyAddress: "",
      city: "",
      totalUnits: "",
      managementCompany: "",
      fullName: "",
      workEmail: "",
      role: "Property Mgr",
      teamMembers: [{ name: "", email: "" }],
    },
    mode: "onChange",
  });

  const nextStep = async () => {
    let fieldsToValidate: (keyof OnboardingValues)[] = [];
    
    if (step === 1) {
      fieldsToValidate = ["communityName", "propertyAddress", "city", "totalUnits"];
    } else if (step === 2) {
      fieldsToValidate = ["fullName", "workEmail", "role"];
    }

    const isValid = await trigger(fieldsToValidate);
    if (isValid) {
      setStep(step + 1);
      window.scrollTo(0, 0);
    }
  };

  const onSubmit = async (data: OnboardingValues) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log("Form Data:", data);
    setIsSubmitting(false);
    window.location.href = "/dashboard";
  };

  const getStepContent = () => {
    switch (step) {
      case 1:
        return {
          title: "Node Configuration",
          component: <StepPropertyDetails register={register as any} errors={errors as any} />,
          button: "Proceed to Admin Credentials",
          action: nextStep,
        };
      case 2:
        return {
          title: "Admin Credentials",
          component: <StepAccountDetails register={register as any} errors={errors as any} control={control as any} />,
          button: "Configure Resident Team",
          action: nextStep,
        };
      case 3:
        return {
          title: "Team Permissions",
          component: <StepAddTeam control={control as any} register={register as any} errors={errors as any} />,
          button: "Activate Property Instance",
          action: handleSubmit(onSubmit),
        };
      default:
        return { title: "", component: null, button: "", action: () => {} };
    }
  };

  const { title, component, button, action } = getStepContent();

  return (
    <div className="min-h-screen bg-[#F8F9FC] flex flex-col font-inter text-secondary antialiased selection:bg-primary selection:text-white">
      <header className="bg-white border-b border-slate-200/60 sticky top-0 z-50 py-6">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Logo color="primary" />
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-primary/5 border border-primary/10 rounded-lg">
               <ShieldCheck className="w-3.5 h-3.5 text-primary" />
               <span className="text-[10px] font-black text-primary uppercase tracking-[0.1em]">Secure Interface</span>
            </div>
          </div>
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-[12px] font-bold text-slate-400 group-hover:text-secondary transition-colors uppercase tracking-widest hidden sm:inline">Already Active?</span>
            <div className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-[12px] font-black text-secondary group-hover:border-primary/40 group-hover:text-primary transition-all active:scale-95 shadow-sm uppercase tracking-tight">
               Sign In
            </div>
          </Link>
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1400px] mx-auto px-6 py-12 md:py-24">
        <div className="max-w-[900px] mx-auto">
          
          <div className="flex flex-col md:flex-row gap-12 lg:gap-24">
             {/* Left Column: Context & Progress */}
             <div className="w-full md:w-[320px] space-y-12">
                <div className="space-y-4">
                   <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary/20">
                      <Activity className="w-6 h-6" />
                   </div>
                   <h1 className="text-[32px] font-black tracking-tighter leading-none font-outfit uppercase italic">Property <br />Onboarding</h1>
                   <p className="text-slate-500 font-bold text-[14px] leading-relaxed">Initialize your property node for automated visitor attribution.</p>
                </div>

                <Stepper currentStep={step} />

                <div className="space-y-6 pt-12 border-t border-slate-200/60">
                   {[
                     { icon: Timer, t: "Verification Ready", d: "Ready in ~3 minutes" },
                     { icon: Settings, t: "Zero Config", d: "No IT infrastructure" }
                   ].map((item, i) => (
                     <div key={i} className="flex gap-4">
                        <item.icon className="w-5 h-5 text-slate-300" />
                        <div className="space-y-0.5">
                           <p className="text-[11px] font-black text-secondary uppercase tracking-wider">{item.t}</p>
                           <p className="text-[11px] font-medium text-slate-400">{item.d}</p>
                        </div>
                     </div>
                   ))}
                </div>
             </div>

             {/* Right Column: Form Area */}
             <div className="flex-1">
                <div className="bg-white rounded-[40px] shadow-[0_30px_70px_rgba(49,46,203,0.04)] border border-slate-200/60 p-8 md:p-14 overflow-hidden relative">
                   {/* Background Decoration */}
                   <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                   
                   <form className="space-y-12 relative z-10" onSubmit={(e) => e.preventDefault()}>
                      <div className="space-y-4 pb-8 border-b border-slate-100">
                         <div className="flex items-center gap-3">
                            <span className="text-[11px] font-black text-primary uppercase tracking-[0.3em] font-mono">Step_0{step}</span>
                            <div className="h-[1px] w-8 bg-primary/20" />
                         </div>
                         <h2 className="text-[24px] font-black text-secondary uppercase tracking-tight italic font-outfit">{title}</h2>
                      </div>

                      {component}

                      <div className="pt-4 flex flex-col gap-4">
                         <button 
                           type="button"
                           onClick={action}
                           disabled={isSubmitting}
                           className="w-full bg-primary hover:bg-[#2522A0] disabled:opacity-50 text-white font-black py-6 rounded-2xl flex items-center justify-center gap-4 transition-all shadow-2xl shadow-primary/30 group active:scale-[0.98] uppercase tracking-[0.1em] text-[13px]"
                         >
                           {isSubmitting ? (
                             <Loader2 className="w-5 h-5 animate-spin" />
                           ) : (
                             <>
                               {button}
                               <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                             </>
                           )}
                         </button>
                         {step > 1 && !isSubmitting && (
                           <button type="button" onClick={() => setStep(step - 1)} className="text-[11px] font-black text-slate-400 hover:text-secondary uppercase tracking-[0.2em] transition-colors py-2">
                              Previous Configuration
                           </button>
                         )}
                      </div>
                   </form>
                </div>
                
                <p className="mt-8 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest leading-relaxed">
                   By activating this node, you agree to the <br />
                   <a href="#" className="text-secondary hover:text-primary underline underline-offset-4">NESTANGLE_CLOUDv2_PROTOCOLS</a>.
                </p>
             </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
