"use client"
import React from "react"
import { motion } from "framer-motion"

const testimonials = [
  {
    quote:
      "We closed our Series A within 6 weeks of joining MatchVenture. The match quality is unlike anything I've seen on other platforms.",
    name: "Sara Al-Qasim",
    role: "CEO, NovaMed AI · $3.2M raised",
    initials: "SA",
    avatarGrad: "var(--grad-primary)",
    quoteGrad: "var(--grad-primary)",
  },
  {
    quote:
      "MatchVenture surfaced 3 portfolio companies I never would have discovered on my own. It's now mandatory for our deal flow process.",
    name: "James Park",
    role: "Partner, Falcon Ventures",
    initials: "JP",
    avatarGrad: "var(--grad-cta)",
    quoteGrad: "var(--grad-cta)",
    elevated: true,
  },
  {
    quote:
      "The deal room and e-sign features saved us weeks of back-and-forth. We went from intro to signed term sheet in 11 days.",
    name: "Rania Khalid",
    role: "Founder, GreenPulse · Seed closed",
    initials: "RK",
    avatarGrad: "var(--grad-teal)",
    quoteGrad: "var(--grad-teal)",
  },
]

export default function Testimonials() {
  return (
    <section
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
              color: "var(--primary)",
              fontWeight: 700,
              marginBottom: "16px",
            }}
          >
            WHAT THEY SAY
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
            Real deals. Real results.
          </motion.h2>
        </div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "24px",
            alignItems: "start",
          }}
          className="testimonials-grid"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              style={{
                background: "white",
                border: "1px solid var(--border)",
                borderRadius: "24px",
                padding: "36px 32px",
                boxShadow: t.elevated
                  ? "0 16px 48px rgba(91,91,214,0.14)"
                  : "var(--shadow-card)",
                transform: t.elevated ? "translateY(-24px)" : undefined,
              }}
              className={t.elevated ? "testimonial-elevated" : ""}
            >
              {/* Quote mark */}
              <div
                aria-hidden="true"
                style={{
                  fontFamily: "var(--font-bricolage), Bricolage Grotesque, sans-serif",
                  fontSize: "72px",
                  fontWeight: 800,
                  lineHeight: 0.8,
                  background: t.quoteGrad,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  userSelect: "none",
                }}
              >
                &ldquo;
              </div>

              {/* Quote text */}
              <p
                style={{
                  fontSize: "15px",
                  lineHeight: 1.7,
                  color: "var(--text-2)",
                  fontStyle: "italic",
                  margin: "16px 0 24px",
                }}
              >
                {t.quote}
              </p>

              {/* Divider */}
              <div
                style={{
                  height: "1px",
                  background: "var(--border)",
                  marginBottom: "20px",
                }}
              />

              {/* Author */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    background: t.avatarGrad,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontWeight: 600,
                    fontSize: "15px",
                    flexShrink: 0,
                  }}
                  aria-hidden="true"
                >
                  {t.initials}
                </div>
                <div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: "14px",
                      color: "var(--text-1)",
                    }}
                  >
                    {t.name}
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--text-3)", marginTop: "2px" }}>
                    {t.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .testimonials-grid {
            grid-template-columns: 1fr !important;
          }
          .testimonial-elevated {
            transform: none !important;
          }
        }
      `}</style>
    </section>
  )
}
