"use client"
import React from "react"
import { motion } from "framer-motion"

interface CTASectionProps {
  onOpenInvestor: () => void
  onOpenStartup: () => void
}

export default function CTASection({ onOpenInvestor, onOpenStartup }: CTASectionProps) {
  return (
    <section
      style={{
        padding: "120px 5%",
        background: "var(--bg)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          maxWidth: "860px",
          margin: "0 auto",
          background: "white",
          borderRadius: "32px",
          border: "1px solid var(--border)",
          padding: "72px 64px",
          boxShadow: "0 24px 80px rgba(91,91,214,0.10)",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
        className="cta-card"
      >
        {/* Background decorations */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "-40px",
            right: "-40px",
            width: "200px",
            height: "200px",
            borderRadius: "50%",
            background: "rgba(91,91,214,0.06)",
            filter: "blur(60px)",
            pointerEvents: "none",
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: "-40px",
            left: "-40px",
            width: "180px",
            height: "180px",
            borderRadius: "50%",
            background: "rgba(0,201,167,0.06)",
            filter: "blur(60px)",
            pointerEvents: "none",
          }}
        />

        {/* Content */}
        <div style={{ position: "relative", zIndex: 1 }}>
          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(91,91,214,0.08)",
              border: "1px solid rgba(91,91,214,0.20)",
              borderRadius: "100px",
              padding: "8px 18px",
              marginBottom: "28px",
              fontSize: "13px",
              color: "var(--primary)",
              fontWeight: 600,
            }}
          >
            🚀 Join 5,000+ members
          </div>

          {/* H2 */}
          <h2
            style={{
              fontFamily: "var(--font-bricolage), Bricolage Grotesque, sans-serif",
              fontSize: "clamp(32px, 5vw, 54px)",
              fontWeight: 800,
              color: "var(--text-1)",
              lineHeight: 1.1,
              marginBottom: "16px",
            }}
          >
            Ready to find{" "}
            <span
              style={{
                background: "var(--grad-cta)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              your match?
            </span>
          </h2>

          {/* Subtext */}
          <p
            style={{
              fontSize: "17px",
              color: "var(--text-2)",
              margin: "16px 0 40px",
              lineHeight: 1.6,
            }}
          >
            Free to join. Verified profiles only. First matches within 24 hours.
          </p>

          {/* Button row */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "16px",
              flexWrap: "wrap",
            }}
          >
            <motion.button
              onClick={onOpenInvestor}
              whileHover={{ y: -3, boxShadow: "0 16px 48px rgba(91,91,214,0.38)" }}
              whileTap={{ scale: 0.98 }}
              style={{
                height: "52px",
                padding: "0 36px",
                borderRadius: "100px",
                background: "var(--grad-primary)",
                color: "white",
                fontWeight: 700,
                fontSize: "16px",
                border: "none",
                cursor: "pointer",
                boxShadow: "var(--shadow-glow)",
                fontFamily: "inherit",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              💰 Join as Investor
            </motion.button>
            <motion.button
              onClick={onOpenStartup}
              whileHover={{ y: -3, boxShadow: "0 16px 48px rgba(0,201,167,0.38)" }}
              whileTap={{ scale: 0.98 }}
              style={{
                height: "52px",
                padding: "0 36px",
                borderRadius: "100px",
                background: "var(--grad-teal)",
                color: "white",
                fontWeight: 700,
                fontSize: "16px",
                border: "none",
                cursor: "pointer",
                boxShadow: "var(--shadow-teal)",
                fontFamily: "inherit",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              🚀 Join as Startup
            </motion.button>
          </div>

          {/* Micro text */}
          <p
            style={{
              fontSize: "12px",
              color: "var(--text-3)",
              marginTop: "20px",
            }}
          >
            No credit card required · GDPR compliant · MENA-focused
          </p>
        </div>
      </motion.div>

      <style>{`
        @media (max-width: 768px) {
          .cta-card {
            padding: 48px 32px !important;
          }
        }
      `}</style>
    </section>
  )
}
