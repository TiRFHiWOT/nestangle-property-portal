import { UserPlus, X } from "lucide-react";
import { useFieldArray, Control, FieldErrors, UseFormRegister } from "react-hook-form";
import { AddTeamValues } from "@/lib/validations/onboarding";

interface Props {
  control: Control<AddTeamValues>;
  register: UseFormRegister<AddTeamValues>;
  errors: FieldErrors<AddTeamValues>;
}

export function StepAddTeam({ control, register, errors }: Props) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "teamMembers",
  });

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="space-y-4">
        <p className="text-sm font-medium text-slate-500">
          Invite your team members to help verify Nestangle renters. They will also receive magic links by email.
        </p>
      </div>
      
      <div className="space-y-6">
        {fields.map((field, i) => (
          <div key={field.id} className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-4 md:gap-6 items-end animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Name</label>
                {errors.teamMembers?.[i]?.name && <span className="text-[10px] text-red-500">{errors.teamMembers[i]?.name?.message}</span>}
              </div>
              <input 
                {...register(`teamMembers.${i}.name` as const)}
                type="text" 
                placeholder="Leasing Agent Name" 
                className={`w-full pb-2 border-b transition-colors text-base font-medium placeholder:text-slate-200 focus:outline-none ${
                  errors.teamMembers?.[i]?.name ? "border-red-300 focus:border-red-500" : "border-slate-200 focus:border-[#2563EB]"
                }`}
              />
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Work Email</label>
                {errors.teamMembers?.[i]?.email && <span className="text-[10px] text-red-500">{errors.teamMembers[i]?.email?.message}</span>}
              </div>
              <input 
                {...register(`teamMembers.${i}.email` as const)}
                type="email" 
                placeholder="agent@email.com" 
                className={`w-full pb-2 border-b transition-colors text-base font-medium placeholder:text-slate-200 focus:outline-none ${
                  errors.teamMembers?.[i]?.email ? "border-red-300 focus:border-red-500" : "border-slate-200 focus:border-[#2563EB]"
                }`}
              />
            </div>
            {i > 0 ? (
              <button 
                type="button"
                onClick={() => remove(i)} 
                className="p-2 text-slate-300 hover:text-red-500 transition-colors mb-1"
              >
                <X className="w-5 h-5" />
              </button>
            ) : (
              <div className="p-2 mb-1 opacity-0 pointer-events-none">
                <X className="w-5 h-5" />
              </div>
            )}
          </div>
        ))}
      </div>

      <button 
        type="button"
        onClick={() => append({ name: "", email: "" })} 
        className="flex items-center gap-2 text-[#2563EB] font-bold text-sm hover:opacity-80 transition-opacity w-fit mt-2 group"
      >
        <UserPlus className="w-4 h-4 transition-transform group-hover:scale-110" /> 
        Add another team member
      </button>
    </div>
  );
}
