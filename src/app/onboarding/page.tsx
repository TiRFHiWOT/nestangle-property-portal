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
  const [isSuccess, setIsSuccess] = useState(false);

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
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log("Form Data:", data);
    setIsSubmitting(false);
    setIsSuccess(true);
    
    // Auto-navigate after showing success state
    setTimeout(() => {
      window.location.href = "/dashboard";
    }, 2500);
  };

  const getStepContent = () => {
    switch (step) {
      case 1:
        return {
          title: "Property Information",
          component: <StepPropertyDetails register={register as any} errors={errors as any} />,
          button: "Configure Property",
          action: nextStep,
        };
      case 2:
        return {
          title: "Your Account",
          component: <StepAccountDetails register={register as any} errors={errors as any} control={control as any} />,
          button: "Create My Property Account",
          action: nextStep,
        };
      case 3:
        return {
          title: "Add Your Team",
          component: <StepAddTeam control={control as any} register={register as any} errors={errors as any} />,
          button: "Finalize Team Setup",
          action: handleSubmit(onSubmit),
        };
      default:
        return { title: "", component: null, button: "", action: () => { } };
    }
  };

  const { title, component, button, action } = getStepContent();

  return (
    <div className="min-h-screen bg-[#F8F9FC] flex flex-col font-outfit text-secondary antialiased selection:bg-primary selection:text-white">
      <header className="bg-white border-b border-slate-200/60 sticky top-0 z-50 py-2">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Logo color="primary" />
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-primary/5 border border-primary/10 rounded-lg">
              <ShieldCheck className="w-3.5 h-3.5 text-primary" />
              <span className="text-[10px] font-black text-primary tracking-[0.1em]">Secure Interface</span>
            </div>
          </div>
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-[12px] font-bold text-slate-400 group-hover:text-secondary transition-colors tracking-widest hidden sm:inline">Already Active?</span>
            <div className="px-5 py-2 bg-white border border-slate-200 rounded-xl text-[12px] font-black text-secondary group-hover:border-primary/40 group-hover:text-primary transition-all active:scale-95 tracking-tight">
              Sign In
            </div>
          </Link>
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1400px] mx-auto px-6 py-12 md:py-24">
        <div className="max-w-[1100px] mx-auto">

          <div className="flex flex-col md:flex-row gap-12 lg:gap-24">

            <div className="w-full md:w-[450px] space-y-12">
              <div className="space-y-6">
                <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary/20 transition-transform hover:-rotate-6">
                  <Activity className="w-6 h-6" />
                </div>
                <div className="space-y-4">
                  <h1 className="text-4xl md:text-5xl font-black tracking-tighter leading-[1.1] font-outfit text-secondary">
                    Set up your property in 2 minutes
                  </h1>
                  <p className="text-slate-500 font-bold text-[15px] leading-relaxed">
                    Free forever. No credit card. No software to install.
                  </p>
                </div>
              </div>

              <Stepper currentStep={step} />

              <div className="space-y-6 pt-12 border-t border-slate-200/60">
                {[
                  { icon: CheckCircle2, t: "Free forever", d: "No credit cards" },
                  { icon: Timer, t: "5-minute setup", d: "Ready in instance" },
                  { icon: Settings, t: "No IT required", d: "Cloud-native node" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all">
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-[11px] font-black text-secondary tracking-wider">{item.t}</p>
                      <p className="text-[11px] font-medium text-slate-400">{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1">
              <div className="bg-white/10 rounded-[40px] border border-slate-200 p-8 md:p-14 overflow-hidden relative min-h-[500px] flex flex-col justify-center">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                
                {isSuccess ? (
                  <div className="text-center space-y-8 animate-in zoom-in-95 fade-in duration-700 relative z-10">
                    <div className="w-24 h-24 bg-emerald-500 rounded-[32px] flex items-center justify-center text-white mx-auto shadow-2xl shadow-emerald-200 rotate-12 transition-transform hover:rotate-0">
                      <CheckCircle2 className="w-12 h-12" />
                    </div>
                    <div className="space-y-3">
                      <h2 className="text-4xl font-black text-secondary tracking-tighter font-outfit uppercase">Setup Complete!</h2>
                      <p className="text-slate-400 font-bold text-[15px]">The Domain at Mueller is now live on Nestangle.</p>
                    </div>
                    <div className="flex items-center gap-3 justify-center pt-8">
                       <Loader2 className="w-4 h-4 text-primary animate-spin" />
                       <span className="text-[12px] font-black text-primary uppercase tracking-[0.2em]">Launching Dashboard...</span>
                    </div>
                  </div>
                ) : (
                  <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                    <div className="space-y-3 pb-6 border-b border-slate-100">
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] font-bold text-primary tracking-[0.2em]">Step {step}</span>
                      </div>
                      <h2 className="text-3xl font-bold text-secondary tracking-tighter leading-tight font-outfit">{title}</h2>
                    </div>

                    <div className="space-y-6">
                      {component}
                    </div>

                    <div className="pt-4 flex flex-col gap-4">
                      <button
                        type="button"
                        onClick={action}
                        disabled={isSubmitting}
                        className="w-full bg-primary hover:bg-[#2522A0] disabled:opacity-50 text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-4 transition-all active:scale-[0.98] shadow-xl shadow-primary/20 text-[15px]"
                      >
                        {isSubmitting ? (
                          <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                          <>
                            <span>{button}</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                          </>
                        )}
                      </button>
                      {step > 1 && !isSubmitting && (
                        <button type="button" onClick={() => setStep(step - 1)} className="text-[11px] font-black text-slate-400 hover:text-secondary tracking-[0.2em] transition-colors py-2 text-center underline underline-offset-4">
                          Previous configuration
                        </button>
                      )}
                    </div>
                  </form>
                )}
              </div>

              {!isSuccess && (
                <p className="mt-8 text-center text-[14px] font-medium text-slate-400 animate-in fade-in slide-in-from-bottom-2 duration-700">
                  By creating an account, you agree to our <br />
                  <a href="#" className="hover:underline hover:text-black">Terms of Service</a> and <a href="#" className="hover:underline hover:text-black">Privacy Policy</a>.
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
