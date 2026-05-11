"use client"
import React from "react"
import { motion } from "framer-motion"

const steps = [
  {
    num: "01",
    emoji: "📋",
    label: "STEP 01",
    labelColor: "var(--primary)",
    iconBg: "rgba(91,91,214,0.10)",
    title: "Build your profile",
    body: "Answer smart questions about your goals, sectors, and deal preferences. AI autofills from LinkedIn. Takes under 5 minutes.",
  },
  {
    num: "02",
    emoji: "🤖",
    label: "STEP 02",
    labelColor: "var(--teal)",
    iconBg: "rgba(0,201,167,0.10)",
    title: "AI finds your matches",
    body: "Our algorithm scores compatibility across 6 dimensions and surfaces your top matches with clear, explainable scores.",
  },
  {
    num: "03",
    emoji: "🤝",
    label: "STEP 03",
    labelColor: "var(--amber)",
    iconBg: "rgba(245,158,11,0.10)",
    title: "Connect & close",
    body: "Chat securely, share documents in encrypted deal rooms, and e-sign term sheets — all inside MatchVenture.",
  },
]

const fadeUp = {
  initial: { y: 30, opacity: 0 },
  whileInView: { y: 0, opacity: 1 },
}

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      style={{
        padding: "120px 5%",
        background: "var(--bg)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "72px" }}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            style={{
              textTransform: "uppercase",
              fontSize: "12px",
              letterSpacing: "3px",
              color: "var(--primary)",
              fontWeight: 700,
              marginBottom: "16px",
            }}
          >
            HOW IT WORKS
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
            Three steps to your first match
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
            From profile to matched deal in under 5 minutes.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "32px",
            position: "relative",
          }}
          className="how-grid"
        >
          {steps.map((step, i) => (
            <React.Fragment key={step.num}>
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
                whileHover={{
                  y: -6,
                  boxShadow: "0 16px 48px rgba(91,91,214,0.14)",
                }}
                style={{
                  background: "white",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--r-card)",
                  padding: "40px 32px",
                  position: "relative",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                {/* Big step number decoration */}
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    bottom: "-10px",
                    right: "16px",
                    fontFamily: "var(--font-bricolage), Bricolage Grotesque, sans-serif",
                    fontSize: "120px",
                    fontWeight: 800,
                    color: "var(--primary)",
                    opacity: 0.05,
                    userSelect: "none",
                    lineHeight: 1,
                    pointerEvents: "none",
                  }}
                >
                  {step.num}
                </div>

                {/* Icon */}
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "16px",
                    background: step.iconBg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "26px",
                    marginBottom: "24px",
                  }}
                  aria-hidden="true"
                >
                  {step.emoji}
                </div>

                {/* Step label */}
                <p
                  style={{
                    textTransform: "uppercase",
                    fontSize: "11px",
                    letterSpacing: "2px",
                    fontWeight: 700,
                    color: step.labelColor,
                    marginBottom: "10px",
                  }}
                >
                  {step.label}
                </p>

                {/* Title */}
                <h3
                  style={{
                    fontFamily: "var(--font-bricolage), Bricolage Grotesque, sans-serif",
                    fontSize: "22px",
                    fontWeight: 700,
                    color: "var(--text-1)",
                    marginBottom: "12px",
                  }}
                >
                  {step.title}
                </h3>

                {/* Body */}
                <p
                  style={{
                    fontSize: "15px",
                    color: "var(--text-2)",
                    lineHeight: 1.65,
                  }}
                >
                  {step.body}
                </p>
              </motion.div>

              {/* Connecting arrow between cards */}
              {i < steps.length - 1 && (
                <div
                  className="connecting-arrow"
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: `calc(${(i + 1) * 33.33}% - 16px)`,
                    transform: "translateY(-50%)",
                    display: "flex",
                    alignItems: "center",
                    zIndex: 2,
                    pointerEvents: "none",
                  }}
                >
                  <div
                    style={{
                      width: "24px",
                      height: "1px",
                      borderTop: "1px dashed rgba(91,91,214,0.3)",
                    }}
                  />
                  <div
                    style={{
                      width: 0,
                      height: 0,
                      borderTop: "4px solid transparent",
                      borderBottom: "4px solid transparent",
                      borderLeft: "6px solid rgba(91,91,214,0.3)",
                    }}
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .how-grid {
            grid-template-columns: 1fr !important;
          }
          .connecting-arrow {
            display: none !important;
          }
        }
      `}</style>
    </section>
  )
}
