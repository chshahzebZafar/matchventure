"use client"
import React, { useRef, useEffect, useState } from "react"
import { motion, useInView } from "framer-motion"
import { CheckCircle2, Lightbulb, RefreshCw, Zap } from "lucide-react"
import { useCountUpRef } from "@/hooks/useCountUp"
import Button from "@/components/ui/Button"

const dimensions = [
  { label: "Sector Match", score: 98, status: "full" },
  { label: "Stage Fit", score: 90, status: "full" },
  { label: "Check Size", score: 95, status: "full" },
  { label: "Geography", score: 88, status: "full" },
  { label: "Involvement", score: 78, status: "partial" },
  { label: "Behavioral", score: 85, status: "full" },
]

const bullets = [
  {
    icon: <Lightbulb size={16} />,
    text: "Explainable scores — no black box, see why each match was made",
  },
  {
    icon: <RefreshCw size={16} />,
    text: "Learns from feedback — improves with every accept or decline",
  },
  {
    icon: <Zap size={16} />,
    text: "Real-time — new matches surface within minutes of joining",
  },
]

const CIRCUMFERENCE = 2 * Math.PI * 88

function ScoreRing({ isInView }: { isInView: boolean }) {
  const [offset, setOffset] = useState(CIRCUMFERENCE)
  const { value: countValue, containerRef } = useCountUpRef(94, 2000, 0)

  useEffect(() => {
    if (!isInView) return
    const target = CIRCUMFERENCE * (1 - 0.94)
    const duration = 2000
    const startTime = performance.now()
    const start = CIRCUMFERENCE

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 4)
      setOffset(start - (start - target) * eased)
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [isInView])

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        width: "200px",
        height: "200px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="200" height="200" viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5B5BD6" />
            <stop offset="100%" stopColor="#00C9A7" />
          </linearGradient>
        </defs>
        {/* Background circle */}
        <circle
          cx="100"
          cy="100"
          r="88"
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="12"
        />
        {/* Foreground arc */}
        <circle
          cx="100"
          cy="100"
          r="88"
          fill="none"
          stroke="url(#scoreGradient)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          transform="rotate(-90 100 100)"
          style={{ transition: "stroke-dashoffset 0.1s linear" }}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-bricolage), Bricolage Grotesque, sans-serif",
            fontSize: "36px",
            fontWeight: 800,
            color: "var(--text-1)",
            lineHeight: 1,
          }}
        >
          {isInView ? countValue : 0}%
        </div>
        <div style={{ fontSize: "12px", color: "var(--text-3)", marginTop: "4px" }}>
          Match Score
        </div>
      </div>
    </div>
  )
}

function DimensionChip({
  label,
  score,
  status,
  isInView,
}: {
  label: string
  score: number
  status: string
  isInView: boolean
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        background: "white",
        border: "1px solid var(--border)",
        borderRadius: "12px",
        padding: "10px 14px",
      }}
    >
      <CheckCircle2
        size={16}
        color={status === "full" ? "var(--teal)" : "var(--amber)"}
        style={{ flexShrink: 0 }}
      />
      <span style={{ fontSize: "13px", fontWeight: 500, color: "var(--text-2)", whiteSpace: "nowrap" }}>
        {label}
      </span>
      <div
        style={{
          flex: 1,
          height: "3px",
          borderRadius: "100px",
          background: "#E2E8F0",
          overflow: "hidden",
          minWidth: "32px",
        }}
      >
        <div
          style={{
            height: "100%",
            background: "var(--grad-cta)",
            borderRadius: "100px",
            width: isInView ? `${score}%` : "0%",
            transition: "width 1.2s ease",
          }}
        />
      </div>
      <span
        style={{
          fontFamily: "var(--font-jetbrains), JetBrains Mono, monospace",
          fontSize: "12px",
          color: "var(--text-3)",
          flexShrink: 0,
        }}
      >
        {score}%
      </span>
    </div>
  )
}

export default function MatchScoreVisual() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef as React.RefObject<Element>, { once: true, margin: "-80px" })

  return (
    <section
      style={{
        padding: "120px 5%",
        background: "var(--bg)",
      }}
    >
      <div
        ref={sectionRef}
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          alignItems: "center",
        }}
        className="match-grid"
      >
        {/* LEFT — Visual */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "32px",
          }}
        >
          <ScoreRing isInView={isInView} />

          {/* Dimension chips */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "10px",
              width: "100%",
            }}
          >
            {dimensions.map((dim) => (
              <DimensionChip key={dim.label} {...dim} isInView={isInView} />
            ))}
          </div>
        </div>

        {/* RIGHT — Copy */}
        <div>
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
            AI-POWERED MATCHING
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.08 }}
            style={{
              fontFamily: "var(--font-bricolage), Bricolage Grotesque, sans-serif",
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 800,
              color: "var(--text-1)",
              marginBottom: "20px",
              lineHeight: 1.12,
            }}
          >
            Compatibility scores that actually make sense
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.16 }}
            style={{
              fontSize: "16px",
              color: "var(--text-2)",
              lineHeight: 1.65,
              marginBottom: "32px",
            }}
          >
            We score every investor-startup pair across 6 dimensions — not just sector
            tags. Every score comes with plain-English explanations so you understand
            exactly why a match was made.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.24 }}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              marginBottom: "32px",
            }}
          >
            {bullets.map((b) => (
              <div
                key={b.text}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    color: "var(--primary)",
                    flexShrink: 0,
                    marginTop: "2px",
                  }}
                >
                  {b.icon}
                </div>
                <span style={{ fontSize: "15px", color: "var(--text-2)", lineHeight: 1.5 }}>
                  {b.text}
                </span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.32 }}
          >
            <Button variant="ghost">Learn how it works →</Button>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .match-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  )
}
