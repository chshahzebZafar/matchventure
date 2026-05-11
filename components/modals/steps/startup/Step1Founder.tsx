"use client"
import React from "react"
import { useFormContext } from "react-hook-form"
import FormInput from "@/components/ui/FormInput"
import PillSelector from "@/components/ui/PillSelector"
import { FOUNDER_ROLES, TEAM_SIZES } from "@/lib/constants/formOptions"

export default function Step1Founder() {
  const { register, formState: { errors }, watch, setValue } = useFormContext()

  const teamSize: string = watch("teamSize") || ""

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="two-col">
        <FormInput
          label="Startup / Project Name"
          name="startupName"
          placeholder="e.g. NovaMed AI"
          register={register("startupName")}
          error={errors.startupName as any}
          required
          value={watch("startupName")}
        />
        <FormInput
          label="Founder Full Name"
          name="founderName"
          placeholder="e.g. Sara Al-Qasim"
          register={register("founderName")}
          error={errors.founderName as any}
          required
          value={watch("founderName")}
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="two-col">
        <FormInput
          label="Role / Title"
          name="role"
          type="select"
          as="select"
          register={register("role")}
          error={errors.role as any}
          required
          options={FOUNDER_ROLES}
          value={watch("role")}
        />
        <FormInput
          label="Country / Region"
          name="country"
          placeholder="e.g. UAE, Saudi Arabia"
          register={register("country")}
          error={errors.country as any}
          required
          value={watch("country")}
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="two-col">
        <FormInput
          label="Email"
          name="email"
          type="email"
          placeholder="you@startup.com"
          register={register("email")}
          error={errors.email as any}
          required
          value={watch("email")}
        />
        <FormInput
          label="Phone"
          name="phone"
          type="tel"
          placeholder="+971 50 000 0000"
          register={register("phone")}
          error={errors.phone as any}
          value={watch("phone")}
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="two-col">
        <FormInput
          label="Website / Demo URL"
          name="website"
          type="url"
          placeholder="https://startup.com"
          register={register("website")}
          error={errors.website as any}
          value={watch("website")}
        />
        <FormInput
          label="LinkedIn / Pitch Deck URL"
          name="linkedin"
          type="url"
          placeholder="https://linkedin.com/in/..."
          register={register("linkedin")}
          error={errors.linkedin as any}
          value={watch("linkedin")}
        />
      </div>

      {/* Team Size */}
      <div>
        <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-2)", marginBottom: "10px" }}>
          Team Size<span style={{ color: "var(--primary)", marginLeft: "2px" }}>*</span>
        </div>
        <PillSelector
          options={TEAM_SIZES}
          selected={teamSize}
          onToggle={(v) => setValue("teamSize", v === teamSize ? "" : v, { shouldValidate: true })}
          multi={false}
        />
        {(errors.teamSize as any) && (
          <p style={{ fontSize: "12px", color: "#EF4444", marginTop: "6px" }}>
            ⚠ {(errors.teamSize as any).message}
          </p>
        )}
      </div>

      <style>{`
        @media (max-width: 540px) {
          .two-col { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
