"use client";

import { UseFormRegister, FieldErrors } from "react-hook-form";
import { OnboardingValues } from "@/lib/validations/onboarding";

interface StepPropertyDetailsProps {
  register: UseFormRegister<OnboardingValues>;
  errors: FieldErrors<OnboardingValues>;
}

export const StepPropertyDetails = ({ register, errors }: StepPropertyDetailsProps) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-[11px] font-bold text-slate-500 tracking-[0.1em]">Community Name</label>
          <input
            {...register("communityName")}
            placeholder="e.g. The Grand at Lakeview"
            className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-gray-200 focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all outline-none text-[14px] font-medium text-secondary placeholder:text-slate-300"
          />
          {errors.communityName && <p className="text-xs text-red-500 font-bold">{errors.communityName.message}</p>}
        </div>

        <div className="space-y-2">
          <label className="text-[11px] font-bold text-slate-500 tracking-[0.1em]">Property Address</label>
          <input
            {...register("propertyAddress")}
            placeholder="Start typing address..."
            className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-gray-200 focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all outline-none text-[14px] font-medium text-secondary placeholder:text-slate-300"
          />
          {errors.propertyAddress && <p className="text-xs text-red-500 font-bold">{errors.propertyAddress.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 tracking-[0.1em]">City</label>
            <input
              {...register("city")}
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-gray-200 focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all outline-none text-[14px] font-medium text-secondary"
            />
            {errors.city && <p className="text-xs text-red-500 font-bold">{errors.city.message}</p>}
          </div>
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 tracking-[0.1em]">Total Units</label>
            <input
              {...register("totalUnits")}
              placeholder="e.g. 250"
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-gray-200 focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all outline-none text-[14px] font-medium text-secondary placeholder:text-slate-300"
            />
            {errors.totalUnits && <p className="text-xs text-red-500 font-bold">{errors.totalUnits.message}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[11px] font-bold text-slate-500 tracking-[0.1em] uppercase">Management Company (Optional)</label>
          <input
            {...register("managementCompany")}
            className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-gray-200 focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all outline-none text-[14px] font-medium text-secondary"
          />
        </div>
      </div>
    </div>
  );
};
