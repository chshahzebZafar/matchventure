"use client"
import React from "react"
import { useFormContext } from "react-hook-form"
import PillSelector from "@/components/ui/PillSelector"
import { Lock } from "lucide-react"
import { CHECK_SIZES, OWNERSHIP, INVOLVEMENT } from "@/lib/constants/formOptions"

export default function Step3DealStructure() {
  const { watch, setValue, register, formState: { errors } } = useFormContext()

  const checkSize: string = watch("checkSize") || ""
  const ownership: string = watch("ownership") || ""
  const involvement: string = watch("involvement") || ""

  const sectionLabel = (text: string, required?: boolean) => (
    <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-2)", marginBottom: "10px" }}>
      {text}{required && <span style={{ color: "var(--primary)", marginLeft: "2px" }}>*</span>}
    </div>
  )

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Check Size */}
      <div>
        {sectionLabel("Typical Check Size Per Deal", true)}
        <PillSelector
          options={CHECK_SIZES}
          selected={checkSize}
          onToggle={(v) => setValue("checkSize", v === checkSize ? "" : v, { shouldValidate: true })}
          multi={false}
        />
        {(errors.checkSize as any) && (
          <p style={{ fontSize: "12px", color: "#EF4444", marginTop: "6px" }}>
            ⚠ {(errors.checkSize as any).message}
          </p>
        )}
      </div>

      {/* Ownership */}
      <div>
        {sectionLabel("Preferred Ownership Structure", true)}
        <PillSelector
          options={OWNERSHIP}
          selected={ownership}
          onToggle={(v) => setValue("ownership", v === ownership ? "" : v, { shouldValidate: true })}
          multi={false}
        />
        {(errors.ownership as any) && (
          <p style={{ fontSize: "12px", color: "#EF4444", marginTop: "6px" }}>
            ⚠ {(errors.ownership as any).message}
          </p>
        )}
      </div>

      {/* Involvement */}
      <div>
        {sectionLabel("Level of Involvement", true)}
        <PillSelector
          options={INVOLVEMENT}
          selected={involvement}
          onToggle={(v) => setValue("involvement", v === involvement ? "" : v, { shouldValidate: true })}
          multi={false}
        />
        {(errors.involvement as any) && (
          <p style={{ fontSize: "12px", color: "#EF4444", marginTop: "6px" }}>
            ⚠ {(errors.involvement as any).message}
          </p>
        )}
      </div>

      {/* Additional Notes */}
      <div>
        <label
          htmlFor="additionalInfo"
          style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-2)", marginBottom: "6px", display: "block" }}
        >
          Additional Notes
        </label>
        <textarea
          id="additionalInfo"
          {...register("additionalInfo")}
          placeholder="Your investment thesis, deal preferences, sectors to avoid..."
          style={{
            width: "100%",
            height: "88px",
            padding: "12px 16px",
            borderRadius: "12px",
            border: "1.5px solid #E2E8F0",
            background: "#FAFBFF",
            fontSize: "14px",
            fontFamily: "inherit",
            resize: "vertical",
            color: "var(--text-1)",
            outline: "none",
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = "var(--primary)"
            e.currentTarget.style.boxShadow = "0 0 0 3px rgba(91,91,214,0.12)"
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = "#E2E8F0"
            e.currentTarget.style.boxShadow = "none"
          }}
        />
      </div>

      {/* Trust box */}
      <div
        style={{
          background: "rgba(91,91,214,0.06)",
          border: "1px solid rgba(91,91,214,0.15)",
          borderRadius: "14px",
          padding: "14px 18px",
          display: "flex",
          gap: "10px",
          alignItems: "flex-start",
        }}
      >
        <Lock size={16} color="var(--primary)" style={{ flexShrink: 0, marginTop: "2px" }} />
        <p style={{ fontSize: "13px", color: "var(--text-2)", lineHeight: 1.5, margin: 0 }}>
          Your profile is only shown to verified startups that match your criteria. We never sell or share your data.
        </p>
      </div>
    </div>
  )
}
