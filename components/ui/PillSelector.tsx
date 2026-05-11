"use client"
import React from "react"

interface PillSelectorProps {
  options: string[]
  selected: string | string[]
  onToggle: (value: string) => void
  multi?: boolean
  max?: number
  color?: string
  label?: string
}

export default function PillSelector({
  options,
  selected,
  onToggle,
  multi = false,
  max,
  color = "var(--primary)",
  label,
}: PillSelectorProps) {
  const selectedArr = Array.isArray(selected) ? selected : selected ? [selected] : []
  const isSelected = (opt: string) => selectedArr.includes(opt)
  const isMaxReached = multi && max !== undefined && selectedArr.length >= max

  return (
    <div>
      {label && (
        <div
          style={{
            fontSize: "13px",
            fontWeight: 600,
            color: "var(--text-2)",
            marginBottom: "8px",
          }}
        >
          {label}
        </div>
      )}
      {multi && max && (
        <div
          style={{
            display: "inline-block",
            fontSize: "11px",
            color: color,
            background: "rgba(91,91,214,0.08)",
            padding: "2px 10px",
            borderRadius: "100px",
            marginBottom: "10px",
          }}
        >
          {selectedArr.length}/{max} selected
        </div>
      )}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {options.map((opt) => {
          const sel = isSelected(opt)
          const disabled = !sel && isMaxReached

          return (
            <button
              key={opt}
              type="button"
              onClick={() => !disabled && onToggle(opt)}
              aria-pressed={sel}
              style={{
                fontSize: "13px",
                padding: "7px 16px",
                borderRadius: "100px",
                border: sel ? "none" : "1.5px solid #E2E8F0",
                background: sel ? "var(--grad-cta)" : "white",
                color: sel ? "white" : "var(--text-2)",
                fontWeight: sel ? 600 : 400,
                boxShadow: sel ? "0 2px 12px rgba(91,91,214,0.25)" : "none",
                cursor: disabled ? "not-allowed" : "pointer",
                opacity: disabled ? 0.4 : 1,
                transition: "all 0.18s ease",
                fontFamily: "inherit",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                if (!sel && !disabled) {
                  (e.currentTarget as HTMLButtonElement).style.background = "#F0F1FF"
                  ;(e.currentTarget as HTMLButtonElement).style.borderColor = color
                }
              }}
              onMouseLeave={(e) => {
                if (!sel && !disabled) {
                  (e.currentTarget as HTMLButtonElement).style.background = "white"
                  ;(e.currentTarget as HTMLButtonElement).style.borderColor = "#E2E8F0"
                }
              }}
            >
              {opt}
            </button>
          )
        })}
      </div>
    </div>
  )
}
