import { Input } from "@/components/global/Input";
import { RoleSelector } from "./RoleSelector";
import { Info } from "lucide-react";
import { UseFormRegister, FieldErrors, Control, Controller } from "react-hook-form";
import { AccountDetailsValues } from "@/lib/validations/onboarding";

interface Props {
  register: UseFormRegister<AccountDetailsValues>;
  errors: FieldErrors<AccountDetailsValues>;
  control: Control<AccountDetailsValues>;
}

export function StepAccountDetails({ register, errors, control }: Props) {
  return (
    <div className="flex flex-col gap-10 md:gap-12 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        <Input 
          label="Full Name" 
          placeholder="Sarah Jenkins" 
          register={register("fullName")}
          error={errors.fullName?.message}
        />
        <Input 
          label="Work Email" 
          placeholder="sarah@theaustonian.com" 
          type="email" 
          register={register("workEmail")}
          error={errors.workEmail?.message}
        />
      </div>
      
      <Controller
        name="role"
        control={control}
        render={({ field }) => (
          <RoleSelector selectedRole={field.value} onChange={field.onChange} />
        )}
      />

      <div className="bg-[#EEF2FF] p-5 md:p-7 rounded-2xl md:rounded-[24px] flex items-start gap-4 border border-blue-100">
        <div className="bg-[#2563EB] p-1 rounded-full mt-0.5 md:mt-1 flex-shrink-0">
          <Info className="w-3 h-3 text-white" />
        </div>
        <p className="text-[13px] md:text-[14.5px] font-semibold leading-relaxed text-[#1A2E44]/80">
          We'll send a magic login link to your email. No passwords to remember.
        </p>
      </div>
    </div>
  );
}
