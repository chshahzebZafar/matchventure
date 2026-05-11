import { z } from "zod"

export const startupStep1Schema = z.object({
  startupName: z.string().min(1, "Startup name is required"),
  founderName: z.string().min(1, "Founder name is required"),
  role: z.string().min(1, "Role is required"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().optional(),
  country: z.string().min(1, "Country is required"),
  website: z.string().url("Enter a valid URL").optional().or(z.literal("")),
  linkedin: z.string().url("Enter a valid URL").optional().or(z.literal("")),
  teamSize: z.string().min(1, "Team size is required"),
})

export const startupStep2Schema = z.object({
  sectors: z.array(z.string()).min(1, "Select at least one sector").max(3, "Maximum 3 sectors"),
  devStage: z.string().min(1, "Development stage is required"),
  fundingNeed: z.string().min(1, "Funding need is required"),
  needs: z.array(z.string()).optional(),
  hasProduct: z.boolean(),
  mrr: z.string().optional(),
  activeUsers: z.string().optional(),
})

export const startupStep3Schema = z.object({
  pitch: z.string().min(20, "Pitch must be at least 20 characters").max(200, "Pitch must be 200 characters or less"),
  traction: z.string().optional(),
  pitchDeck: z.any().optional(),
})

export type StartupStep1Data = z.infer<typeof startupStep1Schema>
export type StartupStep2Data = z.infer<typeof startupStep2Schema>
export type StartupStep3Data = z.infer<typeof startupStep3Schema>

export type StartupFormData = StartupStep1Data & StartupStep2Data & StartupStep3Data
