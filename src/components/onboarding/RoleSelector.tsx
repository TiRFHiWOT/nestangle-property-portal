interface RoleSelectorProps {
  selectedRole: string;
  onChange: (role: string) => void;
}

const roles = ["Property Mgr", "Regional Mgr", "Leasing Dir"];

export function RoleSelector({ selectedRole, onChange }: RoleSelectorProps) {
  return (
    <div className="flex flex-col gap-5">
      <label className="text-[13px] font-bold text-slate-500 tracking-tight">Your Role</label>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
        {roles.map((role) => (
          <label
            key={role}
            className={`flex items-center gap-3 px-4 py-4 border rounded-xl cursor-pointer transition-all group active:scale-[0.98] ${
              selectedRole === role ? "border-[#2563EB] bg-blue-50/10" : "border-slate-100"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                selectedRole === role ? "border-[#2563EB]" : "border-slate-200 group-hover:border-[#2563EB]"
              }`}
            >
              <div
                className={`w-2.5 h-2.5 rounded-full bg-[#2563EB] transition-transform ${
                  selectedRole === role ? "scale-100" : "scale-0"
                }`}
              />
            </div>
            <input
              type="radio"
              name="role"
              className="hidden"
              checked={selectedRole === role}
              onChange={() => onChange(role)}
            />
            <span className="font-bold text-sm text-[#1A2E44]">{role}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
