"use client"
import React from "react"
import { useFormContext } from "react-hook-form"
import FormInput from "@/components/ui/FormInput"
import { INV_TITLES } from "@/lib/constants/formOptions"

export default function Step1Profile() {
  const { register, formState: { errors }, watch } = useFormContext()

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="two-col">
        <FormInput
          label="Organization / Fund Name"
          name="orgName"
          placeholder="e.g. Falcon Ventures"
          register={register("orgName")}
          error={errors.orgName as any}
          required
          value={watch("orgName")}
        />
        <FormInput
          label="Your Full Name"
          name="fullName"
          placeholder="e.g. James Park"
          register={register("fullName")}
          error={errors.fullName as any}
          required
          value={watch("fullName")}
        />
      </div>

      <FormInput
        label="Designation / Title"
        name="title"
        type="select"
        as="select"
        register={register("title")}
        error={errors.title as any}
        required
        options={INV_TITLES}
        value={watch("title")}
      />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="two-col">
        <FormInput
          label="Professional Email"
          name="email"
          type="email"
          placeholder="you@fund.com"
          register={register("email")}
          error={errors.email as any}
          required
          value={watch("email")}
        />
        <FormInput
          label="Phone Number"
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
          label="Organization Website"
          name="website"
          type="url"
          placeholder="https://fund.com"
          register={register("website")}
          error={errors.website as any}
          value={watch("website")}
        />
        <FormInput
          label="LinkedIn Profile URL"
          name="linkedin"
          type="url"
          placeholder="https://linkedin.com/in/..."
          register={register("linkedin")}
          error={errors.linkedin as any}
          value={watch("linkedin")}
        />
      </div>

      <style>{`
        @media (max-width: 540px) {
          .two-col { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
