"use client";

import { Control, Controller } from "react-hook-form";
import { OnboardingValues } from "@/lib/validations/onboarding";

interface RoleSelectorProps {
  control: Control<OnboardingValues>;
}

const roles = ["Property Mgr", "Regional Mgr", "Leasing Dir"];

export function RoleSelector({ control }: RoleSelectorProps) {
  return (
    <div className="flex flex-col gap-5">
      <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] font-mono">Your Role</label>
      <Controller
        name="role"
        control={control}
        render={({ field }) => (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
            {roles.map((role) => (
              <label
                key={role}
                className={`flex items-center gap-3 px-4 py-4 border rounded-xl cursor-pointer transition-all group active:scale-[0.98] ${
                  field.value === role ? "border-primary bg-primary/5" : "border-slate-100"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                    field.value === role ? "border-primary" : "border-slate-200 group-hover:border-primary"
                  }`}
                >
                  <div
                    className={`w-2.5 h-2.5 rounded-full bg-primary transition-transform ${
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
                <span className={`font-bold text-[14px] uppercase tracking-tight transition-colors ${field.value === role ? "text-primary" : "text-secondary"}`}>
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
