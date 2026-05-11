"use client"
import React from "react"
import { useFormContext } from "react-hook-form"
import PillSelector from "@/components/ui/PillSelector"
import { INVESTOR_TYPES, INV_STAGES, GEOGRAPHIES } from "@/lib/constants/formOptions"
import { SECTORS } from "@/lib/constants/sectors"

export default function Step2Preferences() {
  const { watch, setValue, formState: { errors } } = useFormContext()

  const invTypes: string[] = watch("invTypes") || []
  const sectors: string[] = watch("sectors") || []
  const targetStages: string[] = watch("targetStages") || []
  const geographies: string[] = watch("geographies") || []

  const toggle = (field: string, current: string[], val: string) => {
    if (current.includes(val)) {
      setValue(field, current.filter((v) => v !== val), { shouldValidate: true })
    } else {
      setValue(field, [...current, val], { shouldValidate: true })
    }
  }

  const sectionLabel = (text: string, required?: boolean) => (
    <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-2)", marginBottom: "10px" }}>
      {text}{required && <span style={{ color: "var(--primary)", marginLeft: "2px" }}>*</span>}
    </div>
  )

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
      {/* Investor Type */}
      <div>
        {sectionLabel("Investor Type", true)}
        <PillSelector
          options={INVESTOR_TYPES}
          selected={invTypes}
          onToggle={(v) => toggle("invTypes", invTypes, v)}
          multi
        />
        {(errors.invTypes as any) && (
          <p style={{ fontSize: "12px", color: "#EF4444", marginTop: "6px" }}>
            ⚠ {(errors.invTypes as any).message}
          </p>
        )}
      </div>

      {/* Sectors */}
      <div>
        {sectionLabel("Sectors of Interest", true)}
        <p style={{ fontSize: "12px", color: "var(--text-3)", marginBottom: "10px" }}>
          Select up to 5 sectors
        </p>
        <PillSelector
          options={SECTORS}
          selected={sectors}
          onToggle={(v) => toggle("sectors", sectors, v)}
          multi
          max={5}
        />
        {(errors.sectors as any) && (
          <p style={{ fontSize: "12px", color: "#EF4444", marginTop: "6px" }}>
            ⚠ {(errors.sectors as any).message}
          </p>
        )}
      </div>

      {/* Investment Stages */}
      <div>
        {sectionLabel("Preferred Investment Stages")}
        <PillSelector
          options={INV_STAGES}
          selected={targetStages}
          onToggle={(v) => toggle("targetStages", targetStages, v)}
          multi
        />
      </div>

      {/* Geographies */}
      <div>
        {sectionLabel("Target Geographies")}
        <PillSelector
          options={GEOGRAPHIES}
          selected={geographies}
          onToggle={(v) => toggle("geographies", geographies, v)}
          multi
        />
      </div>
    </div>
  )
}
