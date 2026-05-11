"use client"
import React from "react"
import { CheckCircle } from "lucide-react"
import { UseFormRegisterReturn, FieldError } from "react-hook-form"

interface FormInputProps {
  label: string
  name: string
  type?: string
  placeholder?: string
  register?: UseFormRegisterReturn
  error?: FieldError
  required?: boolean
  icon?: React.ReactNode
  value?: string
  rows?: number
  options?: string[]
  as?: "input" | "textarea" | "select"
}

export default function FormInput({
  label,
  name,
  type = "text",
  placeholder,
  register,
  error,
  required,
  icon,
  value,
  rows,
  options,
  as = type === "textarea" ? "textarea" : type === "select" ? "select" : "input",
}: FormInputProps) {
  const hasValue = value && value.length > 0
  const isValid = hasValue && !error

  const inputStyle: React.CSSProperties = {
    width: "100%",
    height: as === "textarea" ? undefined : "48px",
    minHeight: as === "textarea" ? `${(rows || 3) * 24 + 16}px` : undefined,
    padding: as === "textarea" ? "12px 16px" : icon ? "0 40px 0 16px" : "0 16px",
    borderRadius: "12px",
    border: error
      ? "1.5px solid #EF4444"
      : "1.5px solid #E2E8F0",
    background: "#FAFBFF",
    fontSize: "14px",
    fontFamily: "inherit",
    transition: "border 0.2s, box-shadow 0.2s",
    outline: "none",
    boxShadow: error
      ? "0 0 0 3px rgba(239,68,68,0.10)"
      : undefined,
    color: "var(--text-1)",
    resize: as === "textarea" ? "vertical" : undefined,
    appearance: as === "select" ? "none" : undefined,
  }

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <label
        htmlFor={name}
        style={{
          fontSize: "13px",
          fontWeight: 600,
          color: "var(--text-2)",
          marginBottom: "6px",
          display: "block",
        }}
      >
        {label}
        {required && <span style={{ color: "var(--primary)", marginLeft: "2px" }}>*</span>}
      </label>
      <div style={{ position: "relative" }}>
        {as === "select" ? (
          <select
            id={name}
            style={{ ...inputStyle, paddingRight: "36px", cursor: "pointer" }}
            {...register}
          >
            <option value="">Select...</option>
            {options?.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        ) : as === "textarea" ? (
          <textarea
            id={name}
            placeholder={placeholder}
            rows={rows || 3}
            style={inputStyle}
            {...register}
          />
        ) : (
          <input
            id={name}
            type={type}
            placeholder={placeholder}
            style={inputStyle}
            {...register}
          />
        )}
        {isValid && as !== "select" && as !== "textarea" && (
          <span
            style={{
              position: "absolute",
              right: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--teal)",
              display: "flex",
            }}
          >
            <CheckCircle size={16} />
          </span>
        )}
        {icon && (
          <span
            style={{
              position: "absolute",
              right: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--text-3)",
              display: "flex",
            }}
          >
            {icon}
          </span>
        )}
      </div>
      {error && (
        <span
          style={{
            fontSize: "12px",
            color: "#EF4444",
            marginTop: "4px",
            display: "flex",
            alignItems: "center",
            gap: "4px",
          }}
        >
          ⚠ {error.message}
        </span>
      )}
      <style>{`
        #${name}:focus {
          border-color: var(--primary) !important;
          box-shadow: 0 0 0 3px rgba(91,91,214,0.12) !important;
        }
      `}</style>
    </div>
  )
}
