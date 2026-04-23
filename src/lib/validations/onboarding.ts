import * as z from "zod";

export const propertyDetailsSchema = z.object({
  communityName: z.string().min(2, "Community name must be at least 2 characters"),
  propertyAddress: z.string().min(5, "Please enter a valid address"),
  city: z.string().min(2, "City is required"),
  totalUnits: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
    message: "Total units must be a positive number",
  }),
  managementCompany: z.string().optional(),
});

export const accountDetailsSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  workEmail: z.string().email("Please enter a valid work email"),
  role: z.enum(["Property Mgr", "Regional Mgr", "Leasing Dir"], {
    message: "Please select your role",
  }),
});

export const teamMemberSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
});

export const addTeamSchema = z.object({
  teamMembers: z.array(teamMemberSchema).min(1, "At least one team member is required"),
});

export const onboardingSchema = z.object({
  ...propertyDetailsSchema.shape,
  ...accountDetailsSchema.shape,
  ...addTeamSchema.shape,
});

export type PropertyDetailsValues = z.infer<typeof propertyDetailsSchema>;
export type AccountDetailsValues = z.infer<typeof accountDetailsSchema>;
export type AddTeamValues = z.infer<typeof addTeamSchema>;
export type OnboardingValues = z.infer<typeof onboardingSchema>;
