"use client";

import { Control, Controller } from "react-hook-form";
import { OnboardingValues } from "@/lib/validations/onboarding";

interface RoleSelectorProps {
  control: Control<OnboardingValues>;
}

const roles = ["Property Mgr", "Regional Mgr", "Leasing Dir"];

export function RoleSelector({ control }: RoleSelectorProps) {
  return (
    <div className="flex flex-col gap-4">
      <label className="text-[11px] font-bold text-slate-500 tracking-[0.1em]">Your role</label>
      <Controller
        name="role"
        control={control}
        render={({ field }) => (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {roles.map((role) => (
              <label
                key={role}
                className={`flex items-center gap-3 px-6 py-4 border rounded-2xl cursor-pointer transition-all active:scale-[0.98] ${
                  field.value === role 
                    ? "border-primary bg-primary/5 shadow-sm" 
                    : "border-gray-200 bg-slate-50 hover:bg-white hover:border-primary/20"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all shrink-0 ${
                    field.value === role ? "border-primary bg-white shadow-inner" : "border-slate-300"
                  }`}
                >
                  <div
                    className={`w-2 h-2 rounded-full bg-primary transition-transform ${
                      field.value === role ? "scale-100" : "scale-0"
                    }`}
                  />
                </div>
                <input
                  type="radio"
                  className="hidden"
                  checked={field.value === role}
                  onChange={() => field.onChange(role)}
                />
                <span className={`font-bold text-[13px] transition-colors ${field.value === role ? "text-primary" : "text-secondary"}`}>
                  {role}
                </span>
              </label>
            ))}
          </div>
        )}
      />
    </div>
  );
}
