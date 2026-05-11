"use client"
import React from "react"
const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
)
const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.736-8.847L1.254 2.25H8.08l4.258 5.63 5.906-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
)

const productLinks = ["How it Works", "AI Matching", "Deal Rooms", "Pricing"]
const platformLinks = ["For Investors", "For Startups", "Dev Partners", "Impl. Partners"]
const companyLinks = ["About", "Blog", "Careers", "Contact"]

function FooterLink({ label }: { label: string }) {
  return (
    <a
      href="#"
      style={{
        fontSize: "14px",
        color: "#64748B",
        display: "block",
        marginBottom: "10px",
        textDecoration: "none",
        transition: "color 0.2s",
      }}
      onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "white")}
      onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#64748B")}
    >
      {label}
    </a>
  )
}

function FooterColumn({ heading, links }: { heading: string; links: string[] }) {
  return (
    <div>
      <h4
        style={{
          fontSize: "12px",
          fontWeight: 700,
          color: "white",
          textTransform: "uppercase",
          letterSpacing: "2px",
          marginBottom: "20px",
        }}
      >
        {heading}
      </h4>
      {links.map((l) => (
        <FooterLink key={l} label={l} />
      ))}
    </div>
  )
}

export default function Footer() {
  return (
    <footer
      style={{
        background: "#0D1117",
        padding: "72px 5% 40px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Top grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.6fr 1fr 1fr 1fr",
            gap: "48px",
            marginBottom: "0",
          }}
          className="footer-grid"
        >
          {/* Brand column */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "0" }}>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  background: "var(--grad-cta)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontFamily: "var(--font-bricolage), Bricolage Grotesque, sans-serif",
                  fontWeight: 800,
                  fontSize: "18px",
                  flexShrink: 0,
                }}
                aria-hidden="true"
              >
                M
              </div>
              <span
                style={{
                  fontFamily: "var(--font-bricolage), Bricolage Grotesque, sans-serif",
                  fontWeight: 800,
                  fontSize: "18px",
                  color: "white",
                }}
              >
                MatchVenture
              </span>
            </div>
            <p
              style={{
                fontSize: "14px",
                color: "#64748B",
                lineHeight: 1.65,
                maxWidth: "240px",
                margin: "16px 0 24px",
              }}
            >
              Connecting investors, startups &amp; partners across MENA and beyond.
            </p>
            {/* Social icons */}
            <div style={{ display: "flex", gap: "8px" }}>
              <a
                href="#"
                aria-label="LinkedIn"
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.10)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#94A3B8",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "white")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#94A3B8")}
              >
                <LinkedInIcon />
              </a>
              <a
                href="#"
                aria-label="Twitter / X"
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.10)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#94A3B8",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "white")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#94A3B8")}
              >
                <XIcon />
              </a>
            </div>
          </div>

          <FooterColumn heading="Product" links={productLinks} />
          <FooterColumn heading="Platform" links={platformLinks} />
          <FooterColumn heading="Company" links={companyLinks} />
        </div>

        {/* Divider */}
        <div
          style={{
            height: "1px",
            background: "rgba(255,255,255,0.08)",
            margin: "40px 0 24px",
          }}
        />

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <span style={{ fontSize: "13px", color: "#475569" }}>
            © 2025 MatchVenture. All rights reserved.
          </span>
          <div style={{ display: "flex", gap: "8px" }}>
            {["Privacy Policy", "Terms of Service", "Cookie Settings"].map((item, i) => (
              <React.Fragment key={item}>
                {i > 0 && (
                  <span style={{ fontSize: "13px", color: "#475569" }}>·</span>
                )}
                <a
                  href="#"
                  style={{
                    fontSize: "13px",
                    color: "#475569",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "white")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#475569")}
                >
                  {item}
                </a>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  )
}
