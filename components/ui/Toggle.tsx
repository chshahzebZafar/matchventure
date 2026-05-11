"use client"
import React from "react"
import { motion } from "framer-motion"

interface ToggleProps {
  checked: boolean
  onChange: (value: boolean) => void
  label?: string
  id?: string
}

export default function Toggle({ checked, onChange, label, id }: ToggleProps) {
  const toggleId = id || "toggle"

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        id={toggleId}
        onClick={() => onChange(!checked)}
        style={{
          width: "44px",
          height: "24px",
          borderRadius: "100px",
          background: checked ? "var(--grad-cta)" : "#E2E8F0",
          border: "none",
          cursor: "pointer",
          padding: "2px",
          display: "flex",
          alignItems: "center",
          justifyContent: checked ? "flex-end" : "flex-start",
          flexShrink: 0,
          transition: "background 0.2s",
          outline: "none",
        }}
      >
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          style={{
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            background: "white",
            boxShadow: "0 1px 4px rgba(0,0,0,0.15)",
          }}
        />
      </button>
      {label && (
        <label
          htmlFor={toggleId}
          style={{
            fontSize: "14px",
            color: "var(--text-2)",
            cursor: "pointer",
          }}
        >
          {label}
        </label>
      )}
    </div>
  )
}
