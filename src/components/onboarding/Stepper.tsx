import { CheckCircle2 } from "lucide-react";

interface StepperProps {
  currentStep: number;
}

const steps = [
  { id: 1, label: "Property Details" },
  { id: 2, label: "Your Account" },
  { id: 3, label: "Add Your Team" },
];

export function Stepper({ currentStep }: StepperProps) {
  return (
    <div className="flex justify-between items-start mb-12 md:mb-16 max-w-2xl mx-auto px-4 relative">
      <div className="absolute top-4 left-[10%] right-[10%] h-px bg-slate-200 z-0" />
      {steps.map((s) => (
        <div key={s.id} className="relative z-10 flex flex-col items-center gap-3">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-md transition-all duration-300 ${
              currentStep >= s.id ? "bg-[#2563EB] text-white" : "bg-white border border-slate-200 text-slate-400"
            }`}
          >
            {currentStep > s.id ? <CheckCircle2 className="w-5 h-5 text-white" /> : s.id}
          </div>
          <span
            className={`text-[11px] md:text-[13px] font-bold transition-colors duration-300 ${
              currentStep === s.id ? "text-[#2563EB]" : "text-slate-400"
            }`}
          >
            {s.label}
          </span>
        </div>
      ))}
    </div>
  );
}
