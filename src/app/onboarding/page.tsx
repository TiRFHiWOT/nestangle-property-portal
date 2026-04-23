"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Timer, Settings, Loader2 } from "lucide-react";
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
    alert("Property setup complete!");
  };

  const getStepContent = () => {
    switch (step) {
      case 1:
        return {
          title: "Property Information",
          component: <StepPropertyDetails register={register as any} errors={errors as any} />,
          button: "Continue to Your Account",
          action: nextStep,
        };
      case 2:
        return {
          title: "Your Account",
          component: <StepAccountDetails register={register as any} errors={errors as any} control={control as any} />,
          button: "Continue to Add Your Team",
          action: nextStep,
        };
      case 3:
        return {
          title: "Add Your Team",
          component: <StepAddTeam control={control as any} register={register as any} errors={errors as any} />,
          button: "Finish Property Setup",
          action: handleSubmit(onSubmit),
        };
      default:
        return { title: "", component: null, button: "", action: () => {} };
    }
  };

  const { title, component, button, action } = getStepContent();

  return (
    <div className="min-h-screen bg-[#F8F9FC] flex flex-col font-outfit text-secondary antialiased">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-4 md:px-12 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Logo color="primary" />
            <div className="px-2 py-0.5 bg-blue-50 font-bold rounded-full border border-blue-100 text-[10px] text-primary">for Properties</div>
          </div>
          <Link href="/" className="text-sm font-medium text-slate-400 hover:text-primary transition-colors flex items-center gap-1 group">
            <span className="hidden sm:inline">Already have an account? </span>
            <span className="text-secondary font-bold group-hover:text-primary transition-colors">Sign in</span>
            <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1400px] mx-auto px-4 md:px-6 py-8 md:py-12">
        <Stepper currentStep={step} />

        <div className="text-center space-y-3 mb-10 md:mb-16">
          <h1 className="text-3xl md:text-[40px] font-bold tracking-tight text-[#1A2E44] leading-tight text-center">Set up your property in 2 minutes</h1>
          <p className="text-slate-500 text-base md:text-lg font-medium text-center">Free forever. No credit card. No software to install.</p>
        </div>

        <div className="bg-white rounded-3xl md:rounded-[40px] shadow-[0_4px_60px_rgba(0,0,0,0.03)] border border-slate-100 p-6 md:p-14 mb-12 max-w-[760px] mx-auto overflow-hidden">
          <form className="space-y-12 md:space-y-16" onSubmit={(e) => e.preventDefault()}>
            <section className="space-y-8">
              <div className="pb-3 md:pb-4 border-b border-slate-100">
                <h2 className="text-lg md:text-[20px] font-bold text-[#1A2E44]">{title}</h2>
              </div>
              {component}
            </section>

            <div className="space-y-4 pt-2">
              <button 
                type="button"
                onClick={action}
                disabled={isSubmitting}
                className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-blue-300 disabled:cursor-not-allowed text-white font-bold py-5 rounded-xl md:rounded-[24px] flex items-center justify-center gap-3 transition-all shadow-xl shadow-blue-200/50 group active:scale-[0.97]"
              >
                {isSubmitting ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <span className="text-base md:text-lg">{button}</span>
                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
              {step > 1 && !isSubmitting && (
                <button type="button" onClick={() => setStep(step - 1)} className="w-full text-sm font-bold text-slate-400 hover:text-secondary transition-colors">Go Back</button>
              )}
              {step === 1 && (
                <p className="text-center text-[12px] text-slate-400 font-medium px-4">By creating an account, you agree to our <a href="#" className="underline hover:text-[#2563EB] transition-colors">Terms of Service</a></p>
              )}
            </div>
          </form>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 mb-12 md:mb-20 opacity-60 font-bold text-xs md:text-[14px] text-slate-500">
          <div className="flex items-center gap-2"><CheckCircle2 className="w-4 md:w-5 h-4 md:h-5" />Free forever</div>
          <div className="flex items-center gap-2"><Timer className="w-4 md:w-5 h-4 md:h-5" />5-minute setup</div>
          <div className="flex items-center gap-2"><Settings className="w-4 md:w-5 h-4 md:h-5" />No IT required</div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
