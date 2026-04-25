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
          <div key={field.id} className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-4 md:gap-6 items-start animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 tracking-[0.1em]">Full name</label>
              <input 
                {...register(`teamMembers.${i}.name` as const)}
                type="text" 
                placeholder="Agent name" 
                className={`w-full px-6 py-4 rounded-2xl bg-slate-50 border transition-all outline-none text-[14px] font-medium text-secondary placeholder:text-slate-300 ${
                  errors.teamMembers?.[i]?.name ? "border-red-500 ring-4 ring-red-50" : "border-gray-200 focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5"
                }`}
              />
              {errors.teamMembers?.[i]?.name && <p className="text-[10px] text-red-500 font-bold">{errors.teamMembers[i]?.name?.message}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 tracking-[0.1em]">Work email</label>
              <input 
                {...register(`teamMembers.${i}.email` as const)}
                type="email" 
                placeholder="agent@email.com" 
                className={`w-full px-6 py-4 rounded-2xl bg-slate-50 border transition-all outline-none text-[14px] font-medium text-secondary placeholder:text-slate-300 ${
                  errors.teamMembers?.[i]?.email ? "border-red-500 ring-4 ring-red-50" : "border-gray-200 focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5"
                }`}
              />
              {errors.teamMembers?.[i]?.email && <p className="text-[10px] text-red-500 font-bold">{errors.teamMembers[i]?.email?.message}</p>}
            </div>
            <div className="pt-8">
              {i > 0 && (
                <button 
                  type="button"
                  onClick={() => remove(i)} 
                  className="p-3 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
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
