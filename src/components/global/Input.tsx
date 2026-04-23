import { MapPin } from "lucide-react";
import { UseFormRegisterReturn } from "react-hook-form";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: "map-pin";
  optional?: boolean;
  error?: string;
  register?: UseFormRegisterReturn;
}

export function Input({ label, icon, optional, error, register, className = "", ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between items-center">
        <label className="text-[13px] font-bold text-slate-500 tracking-tight">
          {label} {optional && <span className="text-slate-300 font-normal">(Optional)</span>}
        </label>
        {error && <span className="text-[11px] font-medium text-red-500 animate-in fade-in slide-in-from-right-1">{error}</span>}
      </div>
      <div className={`flex items-center gap-2 border-b transition-colors ${
        error 
          ? "border-red-300 focus-within:border-red-500" 
          : "border-slate-200 focus-within:border-[#2563EB]"
      }`}>
        {icon === "map-pin" && (
          <div className="pb-2">
            <MapPin className="w-4 h-4 text-slate-400" />
          </div>
        )}
        <input
          {...props}
          {...register}
          className={`w-full pb-2 bg-transparent transition-colors text-base md:text-lg font-medium placeholder:text-slate-200 focus:outline-none ${className}`}
        />
      </div>
    </div>
  );
}
