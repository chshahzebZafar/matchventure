import { z } from "zod"

export const investorStep1Schema = z.object({
  orgName: z.string().min(1, "Organization name is required"),
  fullName: z.string().min(1, "Full name is required"),
  title: z.string().min(1, "Designation is required"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().optional(),
  website: z.string().url("Enter a valid URL").optional().or(z.literal("")),
  linkedin: z.string().url("Enter a valid URL").optional().or(z.literal("")),
})

export const investorStep2Schema = z.object({
  invTypes: z.array(z.string()).min(1, "Select at least one investor type"),
  sectors: z.array(z.string()).min(1, "Select at least one sector").max(5, "Maximum 5 sectors"),
  targetStages: z.array(z.string()).optional(),
  geographies: z.array(z.string()).optional(),
})

export const investorStep3Schema = z.object({
  checkSize: z.string().min(1, "Check size is required"),
  ownership: z.string().min(1, "Ownership structure is required"),
  involvement: z.string().min(1, "Involvement level is required"),
  additionalInfo: z.string().optional(),
})

export type InvestorStep1Data = z.infer<typeof investorStep1Schema>
export type InvestorStep2Data = z.infer<typeof investorStep2Schema>
export type InvestorStep3Data = z.infer<typeof investorStep3Schema>

export type InvestorFormData = InvestorStep1Data & InvestorStep2Data & InvestorStep3Data
