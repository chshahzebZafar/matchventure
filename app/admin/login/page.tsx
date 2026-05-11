"use client"
import React, { useState, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { motion } from "framer-motion"
import { Lock, Eye, EyeOff, AlertCircle } from "lucide-react"

function LoginForm() {
  const [password, setPassword] = useState("")
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const searchParams = useSearchParams()
  const from = searchParams.get("from") || "/admin"

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      })
      const data = await res.json()
      if (data.success) {
        router.push(from)
      } else {
        setError("Incorrect password. Please try again.")
      }
    } catch {
      setError("Connection error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0D1117 0%, #1a1f2e 50%, #0D1117 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow orbs */}
      <div aria-hidden="true" style={{ position: "absolute", top: "20%", left: "10%", width: "300px", height: "300px", borderRadius: "50%", background: "rgba(91,91,214,0.08)", filter: "blur(80px)", pointerEvents: "none" }} />
      <div aria-hidden="true" style={{ position: "absolute", bottom: "20%", right: "10%", width: "280px", height: "280px", borderRadius: "50%", background: "rgba(0,201,167,0.06)", filter: "blur(80px)", pointerEvents: "none" }} />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background: "rgba(255,255,255,0.04)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.10)",
          borderRadius: "24px",
          padding: "48px 40px",
          width: "100%",
          maxWidth: "420px",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "32px", justifyContent: "center" }}>
          <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "var(--grad-cta)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontFamily: "var(--font-bricolage), sans-serif", fontWeight: 800, fontSize: "20px" }}>
            M
          </div>
          <span style={{ fontFamily: "var(--font-bricolage), sans-serif", fontWeight: 800, fontSize: "20px", background: "var(--grad-cta)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            MatchVenture
          </span>
        </div>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ width: "56px", height: "56px", borderRadius: "16px", background: "rgba(91,91,214,0.15)", border: "1px solid rgba(91,91,214,0.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
            <Lock size={24} color="#7B6CF6" />
          </div>
          <h1 style={{ fontFamily: "var(--font-bricolage), sans-serif", fontSize: "24px", fontWeight: 800, color: "white", marginBottom: "8px" }}>
            Admin Access
          </h1>
          <p style={{ fontSize: "14px", color: "#64748B" }}>
            Enter the admin password to continue
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "20px" }}>
            <label htmlFor="password" style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#94A3B8", marginBottom: "8px" }}>
              Password
            </label>
            <div style={{ position: "relative" }}>
              <input
                id="password"
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                required
                style={{
                  width: "100%",
                  height: "48px",
                  padding: "0 48px 0 16px",
                  borderRadius: "12px",
                  border: error ? "1.5px solid #EF4444" : "1.5px solid rgba(255,255,255,0.12)",
                  background: "rgba(255,255,255,0.06)",
                  color: "white",
                  fontSize: "14px",
                  fontFamily: "inherit",
                  outline: "none",
                  boxSizing: "border-box",
                  transition: "border 0.2s",
                }}
                onFocus={(e) => { if (!error) e.currentTarget.style.borderColor = "rgba(91,91,214,0.6)" }}
                onBlur={(e) => { if (!error) e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)" }}
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                aria-label={show ? "Hide password" : "Show password"}
                style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#64748B", display: "flex" }}
              >
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {error && (
              <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "8px", fontSize: "13px", color: "#EF4444" }}>
                <AlertCircle size={14} />
                {error}
              </div>
            )}
          </div>

          <motion.button
            type="submit"
            disabled={loading || !password}
            whileHover={!loading ? { y: -2 } : {}}
            whileTap={!loading ? { scale: 0.98 } : {}}
            style={{
              width: "100%",
              height: "48px",
              borderRadius: "100px",
              background: loading || !password ? "rgba(91,91,214,0.4)" : "var(--grad-primary)",
              color: "white",
              fontWeight: 700,
              fontSize: "15px",
              border: "none",
              cursor: loading || !password ? "not-allowed" : "pointer",
              fontFamily: "inherit",
              boxShadow: !loading && password ? "var(--shadow-glow)" : "none",
              transition: "all 0.2s",
            }}
          >
            {loading ? "Verifying…" : "Enter Dashboard →"}
          </motion.button>
        </form>

        <p style={{ textAlign: "center", fontSize: "12px", color: "#334155", marginTop: "24px" }}>
          Default password: <code style={{ color: "#64748B" }}>matchventure2025</code>
          <br />
          Set <code style={{ color: "#64748B" }}>ADMIN_PASSWORD</code> env var to change it.
        </p>
      </motion.div>
    </div>
  )
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  )
}
