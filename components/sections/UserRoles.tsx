"use client"
import React from "react"
import { motion } from "framer-motion"

interface UserRolesProps {
  onOpenInvestor: () => void
  onOpenStartup: () => void
}

const getRoles = (onOpenInvestor: () => void, onOpenStartup: () => void) => [
  {
    emoji: "💰",
    title: "Investors",
    desc: "Angels, VCs, Family Offices & CVCs",
    cta: "Get Matched",
    color: "#5B5BD6",
    onClick: onOpenInvestor,
  },
  {
    emoji: "💡",
    title: "Idea-Stage",
    desc: "Vision & concept, need team & funding",
    cta: "Apply Now",
    color: "#8B5CF6",
    onClick: onOpenStartup,
  },
  {
    emoji: "🚀",
    title: "Product Owners",
    desc: "MVP ready, seeking investment",
    cta: "List Startup",
    color: "#00C9A7",
    onClick: onOpenStartup,
  },
  {
    emoji: "🔧",
    title: "Dev Partners",
    desc: "Software studios & freelance builders",
    cta: "Join Network",
    color: "#F59E0B",
    onClick: () => {},
  },
  {
    emoji: "📊",
    title: "Impl. Partners",
    desc: "Marketing, Ops & Go-to-Market experts",
    cta: "Join Network",
    color: "#EF4444",
    onClick: () => {},
  },
]

function hexToRgba(hex: string, alpha: number): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  if (!result) return `rgba(91,91,214,${alpha})`
  return `rgba(${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)},${alpha})`
}

export default function UserRoles({ onOpenInvestor, onOpenStartup }: UserRolesProps) {
  const roles = getRoles(onOpenInvestor, onOpenStartup)

  return (
    <section
      id="investors"
      style={{
        padding: "120px 5%",
        background: "white",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            style={{
              textTransform: "uppercase",
              fontSize: "12px",
              letterSpacing: "3px",
              color: "var(--teal)",
              fontWeight: 700,
              marginBottom: "16px",
            }}
          >
            WHO WE SERVE
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.08 }}
            style={{
              fontFamily: "var(--font-bricolage), Bricolage Grotesque, sans-serif",
              fontSize: "clamp(30px, 4vw, 48px)",
              fontWeight: 800,
              color: "var(--text-1)",
            }}
          >
            Every role. One intelligent platform.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.16 }}
            style={{
              fontSize: "17px",
              color: "var(--text-2)",
              marginTop: "12px",
            }}
          >
            Five distinct user types. One unified ecosystem.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
          }}
        >
          {roles.map((role, i) => (
            <motion.div
              key={role.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              whileHover={{
                y: -5,
                borderColor: hexToRgba(role.color, 0.5),
                boxShadow: `0 12px 40px ${hexToRgba(role.color, 0.18)}`,
              }}
              onClick={role.onClick}
              style={{
                background: "white",
                borderRadius: "var(--r-card)",
                border: `1.5px solid ${hexToRgba(role.color, 0.15)}`,
                padding: "28px 24px",
                textAlign: "center",
                cursor: "pointer",
                transition: "all 0.25s",
                boxShadow: `0 4px 20px ${hexToRgba(role.color, 0.08)}`,
              }}
            >
              <span
                style={{ fontSize: "40px", display: "block", marginBottom: "16px" }}
                aria-hidden="true"
              >
                {role.emoji}
              </span>
              <h3
                style={{
                  fontFamily: "var(--font-bricolage), Bricolage Grotesque, sans-serif",
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "var(--text-1)",
                  marginBottom: "8px",
                }}
              >
                {role.title}
              </h3>
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--text-3)",
                  lineHeight: 1.5,
                  marginBottom: "18px",
                }}
              >
                {role.desc}
              </p>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: role.color,
                  background: hexToRgba(role.color, 0.12),
                  padding: "5px 16px",
                  borderRadius: "100px",
                  display: "inline-block",
                }}
              >
                {role.cta}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
