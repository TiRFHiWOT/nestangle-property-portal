import { Input } from "@/components/global/Input";
import { UseFormRegister, FieldErrors } from "react-hook-form";
import { PropertyDetailsValues } from "@/lib/validations/onboarding";

interface Props {
  register: UseFormRegister<PropertyDetailsValues>;
  errors: FieldErrors<PropertyDetailsValues>;
}

export function StepPropertyDetails({ register, errors }: Props) {
  return (
    <div className="flex flex-col gap-8 md:gap-10 animate-in fade-in slide-in-from-right-4 duration-500">
      <Input 
        label="Community Name" 
        placeholder="e.g. The Grand at Lakeview" 
        register={register("communityName")}
        error={errors.communityName?.message}
      />
      <Input 
        label="Property Address" 
        placeholder="Start typing address..." 
        icon="map-pin" 
        register={register("propertyAddress")}
        error={errors.propertyAddress?.message}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        <Input 
          label="City" 
          register={register("city")}
          error={errors.city?.message}
        />
        <Input 
          label="Total Units" 
          placeholder="e.g. 250" 
          register={register("totalUnits")}
          error={errors.totalUnits?.message}
        />
      </div>
      <Input 
        label="Management Company" 
        optional 
        register={register("managementCompany")}
        error={errors.managementCompany?.message}
      />
    </div>
  );
}
