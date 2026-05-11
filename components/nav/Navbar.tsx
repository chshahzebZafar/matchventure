"use client"
import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { useScrollY } from "@/hooks/useScrollY"
import Button from "@/components/ui/Button"

interface NavbarProps {
  onOpenInvestor: () => void
  onOpenStartup: () => void
}

export default function Navbar({ onOpenInvestor, onOpenStartup }: NavbarProps) {
  const scrollY = useScrollY()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const scrolled = scrollY > 40

  const navLinks = [
    { label: "How it Works", href: "#how-it-works" },
    { label: "For Investors", href: "#investors" },
    { label: "For Startups", href: "#startups" },
  ]

  return (
    <>
      <motion.nav
        animate={
          scrolled
            ? {
                backgroundColor: "rgba(247,249,255,0.88)",
                backdropFilter: "blur(20px) saturate(180%)",
                borderBottom: "1px solid rgba(91,91,214,0.10)",
              }
            : {
                backgroundColor: "rgba(247,249,255,0)",
                backdropFilter: "blur(0px) saturate(100%)",
                borderBottom: "1px solid transparent",
              }
        }
        transition={{ duration: 0.3 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          height: "68px",
          padding: "0 5%",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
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
                background: "var(--grad-cta)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              MatchVenture
            </span>
          </div>

          {/* Desktop nav */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "32px",
            }}
            className="desktop-nav"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  fontSize: "14px",
                  color: "var(--text-2)",
                  fontWeight: 500,
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--primary)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--text-2)")}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA buttons */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }} className="desktop-nav">
            <Button variant="ghost" onClick={onOpenInvestor}>
              Investors →
            </Button>
            <Button variant="primary" onClick={onOpenStartup}>
              Join as Startup
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            className="mobile-nav"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "var(--text-1)",
              display: "flex",
              padding: "4px",
            }}
          >
            <Menu size={24} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 200,
                background: "rgba(13,17,23,0.4)",
              }}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: 320, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 320, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              style={{
                position: "fixed",
                top: 0,
                right: 0,
                bottom: 0,
                zIndex: 201,
                width: "min(80vw, 320px)",
                background: "white",
                padding: "32px 24px",
                display: "flex",
                flexDirection: "column",
                gap: "24px",
              }}
            >
              {/* Drawer header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "8px",
                      background: "var(--grad-cta)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      fontFamily: "var(--font-bricolage), sans-serif",
                      fontWeight: 800,
                      fontSize: "16px",
                    }}
                    aria-hidden="true"
                  >
                    M
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--font-bricolage), sans-serif",
                      fontWeight: 800,
                      fontSize: "16px",
                      background: "var(--grad-cta)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    MatchVenture
                  </span>
                </div>
                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-2)", display: "flex" }}
                >
                  <X size={20} />
                </button>
              </div>

              {/* Drawer nav links */}
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setDrawerOpen(false)}
                    style={{
                      fontSize: "16px",
                      color: "var(--text-1)",
                      fontWeight: 500,
                      textDecoration: "none",
                      padding: "8px 0",
                      borderBottom: "1px solid var(--border)",
                    }}
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              {/* Drawer CTA buttons */}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "auto" }}>
                <Button variant="ghost" onClick={() => { onOpenInvestor(); setDrawerOpen(false) }} fullWidth>
                  Investors →
                </Button>
                <Button variant="primary" onClick={() => { onOpenStartup(); setDrawerOpen(false) }} fullWidth>
                  Join as Startup
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-nav { display: flex !important; }
        }
        @media (min-width: 769px) {
          .mobile-nav { display: none !important; }
          .desktop-nav { display: flex !important; }
        }
      `}</style>
    </>
  )
}
