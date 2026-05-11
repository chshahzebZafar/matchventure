"use client"
import React from "react"

const logos = [
  "Falcon Ventures", "Wamda Capital", "500 Global", "Flat6Labs",
  "MEVP", "STV", "Shorooq Partners", "Nuwa Capital",
  "Algebra Ventures", "Sawari Ventures", "Beco Capital",
]

export default function LogoStrip() {
  const doubled = [...logos, ...logos]

  return (
    <section
      style={{
        padding: "32px 0",
        background: "white",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        overflow: "hidden",
      }}
    >
      <p
        style={{
          fontSize: "12px",
          color: "var(--text-3)",
          textAlign: "center",
          textTransform: "uppercase",
          letterSpacing: "2px",
          marginBottom: "20px",
        }}
      >
        Trusted by investors &amp; startups from
      </p>

      <div
        style={{
          overflow: "hidden",
          position: "relative",
          maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div
          className="animate-marquee"
          style={{
            display: "flex",
            gap: "56px",
            whiteSpace: "nowrap",
            width: "max-content",
          }}
        >
          {doubled.map((name, i) => (
            <span
              key={`${name}-${i}`}
              style={{
                fontFamily: "var(--font-bricolage), Bricolage Grotesque, sans-serif",
                fontWeight: 700,
                fontSize: "16px",
                color: "var(--text-3)",
                cursor: "default",
                transition: "color 0.2s",
                display: "inline-block",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLSpanElement).style.color = "var(--primary)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLSpanElement).style.color = "var(--text-3)")}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
