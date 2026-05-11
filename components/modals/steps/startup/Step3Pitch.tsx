"use client"
import React from "react"
import { useFormContext } from "react-hook-form"
import FileUpload from "@/components/ui/FileUpload"
import { ShieldCheck } from "lucide-react"

export default function Step3Pitch() {
  const { register, formState: { errors }, watch, setValue } = useFormContext()

  const pitch: string = watch("pitch") || ""
  const charCount = pitch.length

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* One-Liner Pitch */}
      <div>
        <label
          htmlFor="pitch"
          style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-2)", marginBottom: "6px", display: "block" }}
        >
          Your One-Liner Pitch<span style={{ color: "var(--teal)", marginLeft: "2px" }}>*</span>
        </label>
        <div style={{ position: "relative" }}>
          <textarea
            id="pitch"
            {...register("pitch")}
            maxLength={200}
            placeholder="We help [target customer] to [solve problem] using [solution]."
            style={{
              width: "100%",
              height: "96px",
              padding: "12px 16px",
              borderRadius: "12px",
              border: errors.pitch ? "1.5px solid #EF4444" : "1.5px solid #E2E8F0",
              background: "#FAFBFF",
              fontSize: "14px",
              fontFamily: "inherit",
              resize: "none",
              color: "var(--text-1)",
              outline: "none",
              boxShadow: errors.pitch ? "0 0 0 3px rgba(239,68,68,0.10)" : undefined,
            }}
            onFocus={(e) => {
              if (!errors.pitch) {
                e.currentTarget.style.borderColor = "var(--teal)"
                e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,201,167,0.12)"
              }
            }}
            onBlur={(e) => {
              if (!errors.pitch) {
                e.currentTarget.style.borderColor = "#E2E8F0"
                e.currentTarget.style.boxShadow = "none"
              }
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "8px",
              right: "12px",
              fontSize: "12px",
              color: charCount > 180 ? "#EF4444" : "var(--text-3)",
            }}
          >
            {charCount}/200
          </div>
        </div>
        {(errors.pitch as any) && (
          <p style={{ fontSize: "12px", color: "#EF4444", marginTop: "4px" }}>
            ⚠ {(errors.pitch as any).message}
          </p>
        )}
      </div>

      {/* Traction */}
      <div>
        <label
          htmlFor="traction"
          style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-2)", marginBottom: "6px", display: "block" }}
        >
          Traction &amp; Key Metrics
        </label>
        <textarea
          id="traction"
          {...register("traction")}
          placeholder="MRR, monthly growth %, active users, notable customers, patents, awards, press coverage..."
          style={{
            width: "100%",
            height: "80px",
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
            e.currentTarget.style.borderColor = "var(--teal)"
            e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,201,167,0.12)"
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = "#E2E8F0"
            e.currentTarget.style.boxShadow = "none"
          }}
        />
      </div>

      {/* File Upload */}
      <FileUpload
        label="Upload Pitch Deck (optional)"
        onChange={(file) => setValue("pitchDeck", file)}
      />

      {/* Trust box */}
      <div
        style={{
          background: "rgba(0,201,167,0.06)",
          border: "1px solid rgba(0,201,167,0.20)",
          borderRadius: "14px",
          padding: "14px 18px",
          display: "flex",
          gap: "10px",
          alignItems: "flex-start",
        }}
      >
        <ShieldCheck size={16} color="var(--teal)" style={{ flexShrink: 0, marginTop: "2px" }} />
        <p style={{ fontSize: "13px", color: "var(--text-2)", lineHeight: 1.5, margin: 0 }}>
          Your pitch is only shared with investors after a mutual match. All documents are end-to-end encrypted.
        </p>
      </div>
    </div>
  )
}
