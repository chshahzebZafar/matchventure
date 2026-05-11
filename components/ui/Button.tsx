"use client"
import React from "react"
import { motion } from "framer-motion"

interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost"
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  loading?: boolean
  fullWidth?: boolean
  type?: "button" | "submit" | "reset"
  className?: string
}

const Spinner = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="inline-block">
    <circle
      cx="10" cy="10" r="8"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeDasharray="32"
      strokeDashoffset="16"
      style={{ animation: "spin 0.75s linear infinite" }}
    />
    <style>{`@keyframes spin { to { transform: rotate(360deg); transform-origin: center; } }`}</style>
  </svg>
)

const baseStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  height: "48px",
  padding: "0 28px",
  borderRadius: "100px",
  fontFamily: "inherit",
  fontSize: "14px",
  fontWeight: 600,
  cursor: "pointer",
  border: "none",
  transition: "box-shadow 0.2s",
  whiteSpace: "nowrap",
}

export default function Button({
  variant = "primary",
  children,
  onClick,
  disabled,
  loading,
  fullWidth,
  type = "button",
  className,
}: ButtonProps) {
  const isDisabled = disabled || loading

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          background: "var(--grad-primary)",
          color: "white",
          boxShadow: isDisabled ? "none" : "var(--shadow-glow)",
          opacity: isDisabled ? 0.5 : 1,
        }
      : variant === "secondary"
      ? {
          background: "var(--grad-teal)",
          color: "white",
          boxShadow: isDisabled ? "none" : "var(--shadow-teal)",
          opacity: isDisabled ? 0.5 : 1,
        }
      : {
          background: "transparent",
          color: "var(--primary)",
          border: "1.5px solid rgba(91,91,214,0.3)",
          opacity: isDisabled ? 0.5 : 1,
        }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      whileHover={
        !isDisabled
          ? variant === "ghost"
            ? { backgroundColor: "rgba(91,91,214,0.06)" }
            : { y: -2, boxShadow: variant === "secondary" ? "0 12px 40px rgba(0,201,167,0.38)" : "0 12px 40px rgba(91,91,214,0.38)" }
          : {}
      }
      whileTap={!isDisabled ? { y: 0, scale: 0.98 } : {}}
      style={{
        ...baseStyle,
        ...variantStyle,
        width: fullWidth ? "100%" : undefined,
        pointerEvents: isDisabled ? "none" : "auto",
      }}
      className={className}
    >
      {loading ? <Spinner /> : children}
    </motion.button>
  )
}
