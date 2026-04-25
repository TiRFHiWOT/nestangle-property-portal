"use client";

import { UseFormRegister, FieldErrors, Control } from "react-hook-form";
import { OnboardingValues } from "@/lib/validations/onboarding";
import { RoleSelector } from "./RoleSelector";

interface StepAccountDetailsProps {
  register: UseFormRegister<OnboardingValues>;
  errors: FieldErrors<OnboardingValues>;
  control: Control<OnboardingValues>;
}

export const StepAccountDetails = ({ register, errors, control }: StepAccountDetailsProps) => {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 tracking-[0.1em]">Full name</label>
            <input
              {...register("fullName")}
              placeholder="First and last name"
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-gray-200 focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all outline-none text-[14px] font-medium text-secondary"
            />
            {errors.fullName && <p className="text-xs text-red-500 font-bold">{errors.fullName.message}</p>}
          </div>
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 tracking-[0.1em]">Work email</label>
            <input
              {...register("workEmail")}
              placeholder="name@company.com"
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-gray-200 focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all outline-none text-[14px] font-medium text-secondary"
            />
            {errors.workEmail && <p className="text-xs text-red-500 font-bold">{errors.workEmail.message}</p>}
          </div>
        </div>

        <div className="space-y-6">
          <RoleSelector control={control} />
          {errors.role && <p className="text-xs text-red-500 font-bold">{errors.role.message}</p>}
        </div>

        <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6 flex gap-4 transition-all hover:bg-primary/[0.08]">
           <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-primary/20">
              <span className="text-sm font-black">!</span>
           </div>
           <p className="text-[13px] font-bold text-slate-500 leading-relaxed">
              We'll send a magic login link to your email. No passwords to remember, just click and you're in.
           </p>
        </div>
      </div>
    </div>
  );
};
