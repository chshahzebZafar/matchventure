"use client"
import React from "react"
import { motion } from "framer-motion"
import FloatingMatchCard from "./FloatingMatchCard"

interface HeroSectionProps {
  onOpenInvestor: () => void
  onOpenStartup: () => void
}

const fadeUp = {
  initial: { y: 30, opacity: 0 },
  animate: { y: 0, opacity: 1 },
}

const staggerParent = {
  animate: { transition: { staggerChildren: 0.08 } },
}

const cards = [
  { name: "Amir Al-Hassan", subtitle: "VC Partner · Dubai", sector: "HealthTech · $500K–$2M", score: 94, emoji: "💼", delay: 0, marginLeft: "0px" },
  { name: "NovaMed AI", subtitle: "Series A · UAE", sector: "AI + MedTech", score: 88, emoji: "🧬", delay: 1, marginLeft: "20px" },
  { name: "GreenPulse Energy", subtitle: "MVP Stage · Saudi Arabia", sector: "CleanTech", score: 81, emoji: "🌱", delay: 2, marginLeft: "-10px" },
]

const stats = [
  { value: "1,200+", label: "Verified Investors" },
  { value: "3,800+", label: "Startups Listed" },
  { value: "$180M+", label: "Deals Facilitated" },
  { value: "92%", label: "Match Satisfaction" },
]

const avatars = [
  { initials: "AA", color: "linear-gradient(135deg, #5B5BD6, #7B6CF6)" },
  { initials: "NM", color: "linear-gradient(135deg, #00C9A7, #00A896)" },
  { initials: "RK", color: "linear-gradient(135deg, #F59E0B, #EF4444)" },
]

export default function HeroSection({ onOpenInvestor, onOpenStartup }: HeroSectionProps) {
  return (
    <section
      style={{
        minHeight: "100vh",
        paddingTop: "100px",
        paddingBottom: "80px",
        paddingLeft: "5%",
        paddingRight: "5%",
        position: "relative",
        overflow: "hidden",
        backgroundImage: "var(--grad-hero-1), var(--grad-hero-2), var(--grad-hero-3)",
      }}
    >
      {/* Dot grid */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(circle, rgba(91,91,214,0.15) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          opacity: 0.4,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "55% 45%",
          gap: "40px",
          alignItems: "center",
          minHeight: "calc(100vh - 180px)",
          position: "relative",
          zIndex: 1,
        }}
        className="hero-grid"
      >
        {/* Left column */}
        <motion.div
          variants={staggerParent}
          initial="initial"
          animate="animate"
          style={{ display: "flex", flexDirection: "column" }}
        >
          {/* Badge pill */}
          <motion.div variants={fadeUp} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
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
              }}
            >
              <motion.div
                animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#00C9A7",
                  boxShadow: "0 0 8px rgba(0,201,167,0.6)",
                  flexShrink: 0,
                }}
                aria-hidden="true"
              />
              <span style={{ fontSize: "13px", color: "var(--primary)", fontWeight: 600 }}>
                Now live in MENA &amp; South Asia
              </span>
            </div>
          </motion.div>

          {/* H1 */}
          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "var(--font-bricolage), Bricolage Grotesque, sans-serif",
              fontSize: "clamp(42px, 6vw, 74px)",
              fontWeight: 800,
              lineHeight: 1.06,
              color: "var(--text-1)",
              marginBottom: "24px",
            }}
          >
            Where Great{" "}
            <span
              style={{
                background: "var(--grad-cta)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Ideas
            </span>
            <br />
            Meet Smart{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #F59E0B, #EF4444)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Capital
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: "clamp(17px, 2vw, 20px)",
              color: "var(--text-2)",
              lineHeight: 1.65,
              maxWidth: "520px",
              marginBottom: "40px",
            }}
          >
            AI-powered matching for investors, startups &amp; partners across MENA.
            Find your perfect deal — not by browsing, but by being found.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}
          >
            <motion.button
              onClick={onOpenInvestor}
              whileHover={{ y: -3, boxShadow: "0 16px 48px rgba(91,91,214,0.38)" }}
              whileTap={{ y: 0, scale: 0.98 }}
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
              💰 I&apos;m an Investor
            </motion.button>
            <motion.button
              onClick={onOpenStartup}
              whileHover={{ y: -3, boxShadow: "0 16px 48px rgba(0,201,167,0.38)" }}
              whileTap={{ y: 0, scale: 0.98 }}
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
              🚀 I&apos;m a Startup
            </motion.button>
          </motion.div>

          {/* Micro trust */}
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{ fontSize: "12px", color: "var(--text-3)", marginTop: "12px" }}
          >
            No credit card required · Verified profiles only · Setup in 5 min
          </motion.p>

          {/* Social proof */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "40px" }}
          >
            <div style={{ display: "flex" }}>
              {avatars.map((av, i) => (
                <div
                  key={av.initials}
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    border: "2px solid white",
                    background: av.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontSize: "14px",
                    fontWeight: 600,
                    marginLeft: i === 0 ? "0" : "-12px",
                    flexShrink: 0,
                    position: "relative",
                    zIndex: avatars.length - i,
                  }}
                  aria-hidden="true"
                >
                  {av.initials}
                </div>
              ))}
            </div>
            <span style={{ fontSize: "13px", color: "var(--text-2)" }}>
              1,200+ verified investors joined this month
            </span>
          </motion.div>

          {/* Stat strip */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{
              display: "flex",
              gap: "32px",
              marginTop: "40px",
              flexWrap: "wrap",
            }}
            className="stat-strip"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div
                  style={{
                    fontFamily: "var(--font-bricolage), Bricolage Grotesque, sans-serif",
                    fontSize: "26px",
                    fontWeight: 800,
                    color: "var(--text-1)",
                  }}
                >
                  {s.value}
                </div>
                <div style={{ fontSize: "12px", color: "var(--text-3)", marginTop: "2px" }}>{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right column — floating cards */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            alignItems: "flex-end",
            justifyContent: "center",
          }}
          className="hero-cards"
        >
          {cards.map((card) => (
            <FloatingMatchCard key={card.name} {...card} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
          }
          .hero-cards {
            display: none !important;
          }
        }
      `}</style>
    </section>
  )
}
