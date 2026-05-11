"use client"
import React from "react"
import { useFormContext } from "react-hook-form"
import { motion, AnimatePresence } from "framer-motion"
import PillSelector from "@/components/ui/PillSelector"
import Toggle from "@/components/ui/Toggle"
import FormInput from "@/components/ui/FormInput"
import { DEV_STAGES, FUNDING_NEEDS, STARTUP_NEEDS } from "@/lib/constants/formOptions"
import { SECTORS } from "@/lib/constants/sectors"

export default function Step2Details() {
  const { watch, setValue, register, formState: { errors } } = useFormContext()

  const sectors: string[] = watch("sectors") || []
  const devStage: string = watch("devStage") || ""
  const fundingNeed: string = watch("fundingNeed") || ""
  const needs: string[] = watch("needs") || []
  const hasProduct: boolean = watch("hasProduct") || false

  const toggle = (field: string, current: string[], val: string) => {
    if (current.includes(val)) {
      setValue(field, current.filter((v) => v !== val), { shouldValidate: true })
    } else {
      setValue(field, [...current, val], { shouldValidate: true })
    }
  }

  const sectionLabel = (text: string, required?: boolean) => (
    <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-2)", marginBottom: "10px" }}>
      {text}{required && <span style={{ color: "var(--teal)", marginLeft: "2px" }}>*</span>}
    </div>
  )

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Sectors */}
      <div>
        {sectionLabel("Sectors", true)}
        <p style={{ fontSize: "12px", color: "var(--text-3)", marginBottom: "10px" }}>
          Select up to 3 sectors
        </p>
        <PillSelector
          options={SECTORS}
          selected={sectors}
          onToggle={(v) => toggle("sectors", sectors, v)}
          multi
          max={3}
          color="var(--teal)"
        />
        {(errors.sectors as any) && (
          <p style={{ fontSize: "12px", color: "#EF4444", marginTop: "6px" }}>
            ⚠ {(errors.sectors as any).message}
          </p>
        )}
      </div>

      {/* Development Stage */}
      <div>
        {sectionLabel("Development Stage", true)}
        <PillSelector
          options={DEV_STAGES}
          selected={devStage}
          onToggle={(v) => setValue("devStage", v === devStage ? "" : v, { shouldValidate: true })}
          multi={false}
          color="var(--teal)"
        />
        {(errors.devStage as any) && (
          <p style={{ fontSize: "12px", color: "#EF4444", marginTop: "6px" }}>
            ⚠ {(errors.devStage as any).message}
          </p>
        )}
      </div>

      {/* Funding Need */}
      <div>
        {sectionLabel("Funding Required", true)}
        <PillSelector
          options={FUNDING_NEEDS}
          selected={fundingNeed}
          onToggle={(v) => setValue("fundingNeed", v === fundingNeed ? "" : v, { shouldValidate: true })}
          multi={false}
          color="var(--teal)"
        />
        {(errors.fundingNeed as any) && (
          <p style={{ fontSize: "12px", color: "#EF4444", marginTop: "6px" }}>
            ⚠ {(errors.fundingNeed as any).message}
          </p>
        )}
      </div>

      {/* What do you need? */}
      <div>
        {sectionLabel("What do you need?")}
        <PillSelector
          options={STARTUP_NEEDS}
          selected={needs}
          onToggle={(v) => toggle("needs", needs, v)}
          multi
          color="var(--teal)"
        />
      </div>

      {/* Has product toggle */}
      <div>
        <Toggle
          id="hasProduct"
          checked={hasProduct}
          onChange={(val) => setValue("hasProduct", val)}
          label="We have a working product / MVP"
        />

        <AnimatePresence>
          {hasProduct && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              style={{ overflow: "hidden" }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "16px",
                  marginTop: "16px",
                  paddingTop: "4px",
                }}
                className="two-col"
              >
                <FormInput
                  label="Current MRR"
                  name="mrr"
                  type="number"
                  placeholder="$___/month"
                  register={register("mrr")}
                  value={watch("mrr")}
                />
                <FormInput
                  label="Active Users"
                  name="activeUsers"
                  type="number"
                  placeholder="e.g. 500"
                  register={register("activeUsers")}
                  value={watch("activeUsers")}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        @media (max-width: 540px) {
          .two-col { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
