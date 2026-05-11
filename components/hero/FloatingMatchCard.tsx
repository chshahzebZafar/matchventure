"use client"
import React from "react"
import { motion } from "framer-motion"

interface FloatingMatchCardProps {
  name: string
  subtitle: string
  sector: string
  score: number
  emoji: string
  delay: number
  marginLeft?: string
}

export default function FloatingMatchCard({
  name,
  subtitle,
  sector,
  score,
  emoji,
  delay,
  marginLeft = "0px",
}: FloatingMatchCardProps) {
  const scoreBg =
    score >= 90
      ? "rgba(0,201,167,0.15)"
      : score >= 70
      ? "rgba(245,158,11,0.15)"
      : "rgba(91,91,214,0.12)"

  const scoreColor =
    score >= 90
      ? "#00A896"
      : score >= 70
      ? "#D97706"
      : "var(--primary)"

  return (
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{
        duration: 3 + delay * 0.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        background: "rgba(255,255,255,0.80)",
        backdropFilter: "blur(24px) saturate(160%)",
        WebkitBackdropFilter: "blur(24px) saturate(160%)",
        border: "1px solid rgba(255,255,255,0.90)",
        borderRadius: "20px",
        padding: "16px 20px",
        boxShadow: "0 8px 32px rgba(91,91,214,0.10)",
        minWidth: "260px",
        display: "flex",
        alignItems: "center",
        gap: "14px",
        marginLeft,
      }}
    >
      {/* Emoji icon */}
      <div
        style={{
          width: "48px",
          height: "48px",
          borderRadius: "14px",
          background: delay === 0
            ? "rgba(91,91,214,0.10)"
            : delay === 1
            ? "rgba(0,201,167,0.10)"
            : "rgba(245,158,11,0.10)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "22px",
          flexShrink: 0,
        }}
        aria-hidden="true"
      >
        {emoji}
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontWeight: 700,
            fontSize: "14px",
            color: "var(--text-1)",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {name}
        </div>
        <div style={{ fontSize: "12px", color: "var(--text-3)", marginTop: "2px" }}>{subtitle}</div>
        <div style={{ fontSize: "11px", color: "var(--text-3)", marginTop: "1px" }}>{sector}</div>
      </div>

      {/* Score badge */}
      <div
        style={{
          borderRadius: "100px",
          padding: "5px 12px",
          fontSize: "13px",
          fontWeight: 700,
          background: scoreBg,
          color: scoreColor,
          flexShrink: 0,
        }}
      >
        {score}%
      </div>
    </motion.div>
  )
}
