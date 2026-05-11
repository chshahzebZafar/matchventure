"use client"
import React from "react"
import { useCountUpRef } from "@/hooks/useCountUp"

const statsData = [
  { value: 1200, suffix: "+", label: "Verified Investors" },
  { value: 180, prefix: "$", suffix: "M+", label: "Deals Facilitated" },
  { value: 3800, suffix: "+", label: "Startups Listed" },
  { value: 92, suffix: "%", label: "Match Satisfaction" },
]

function StatBlock({
  value,
  prefix = "",
  suffix = "",
  label,
}: {
  value: number
  prefix?: string
  suffix?: string
  label: string
}) {
  const { value: count, containerRef } = useCountUpRef(value, 2000, 0)

  return (
    <div
      ref={containerRef}
      style={{ textAlign: "center", padding: "0 24px" }}
    >
      <div
        style={{
          fontFamily: "var(--font-bricolage), Bricolage Grotesque, sans-serif",
          fontSize: "48px",
          fontWeight: 800,
          background: "var(--grad-cta)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          lineHeight: 1,
        }}
      >
        {prefix}{count}{suffix}
      </div>
      <div
        style={{
          fontSize: "14px",
          color: "var(--text-3)",
          marginTop: "6px",
        }}
      >
        {label}
      </div>
    </div>
  )
}

export default function StatsSection() {
  return (
    <section
      style={{
        padding: "80px 5%",
        background: "linear-gradient(135deg, #EEF2FF 0%, #F0FDF9 50%, #F7F9FF 100%)",
        borderTop: "1px solid rgba(91,91,214,0.10)",
        borderBottom: "1px solid rgba(91,91,214,0.10)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "40px",
        }}
        className="stats-row"
      >
        {statsData.map((stat, i) => (
          <React.Fragment key={stat.label}>
            <StatBlock {...stat} />
            {i < statsData.length - 1 && (
              <div
                aria-hidden="true"
                style={{
                  width: "1px",
                  height: "60px",
                  background: "rgba(91,91,214,0.12)",
                }}
                className="stat-divider"
              />
            )}
          </React.Fragment>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .stats-row {
            display: grid !important;
            grid-template-columns: 1fr 1fr !important;
            gap: 32px !important;
          }
          .stat-divider {
            display: none !important;
          }
        }
      `}</style>
    </section>
  )
}
