"use client"
import React, { useEffect, useState, useCallback } from "react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import {
  Users, TrendingUp, FileText, Upload, LogOut, RefreshCw,
  Building2, Rocket, Download, ChevronDown, ChevronUp, Search, X
} from "lucide-react"

/* ─────────────────── Types ─────────────────── */
interface InvestorEntry {
  id: string; submittedAt: string; orgName: string; fullName: string
  title: string; email: string; phone?: string; website?: string
  linkedin?: string; invTypes: string[]; sectors: string[]
  targetStages?: string[]; geographies?: string[]
  checkSize: string; ownership: string; involvement: string
  additionalInfo?: string
}
interface StartupEntry {
  id: string; submittedAt: string; startupName: string; founderName: string
  role: string; email: string; phone?: string; country: string
  website?: string; linkedin?: string; teamSize: string
  sectors: string[]; devStage: string; fundingNeed: string
  needs?: string[]; hasProduct: boolean; mrr?: string; activeUsers?: string
  pitch: string; traction?: string; pitchDeckUrl?: string
}
interface UploadFile {
  name: string; url: string; size: number; modified: string
}
interface AdminData {
  investors: InvestorEntry[]
  startups: StartupEntry[]
  uploads: UploadFile[]
}

/* ─────────────────── Stat Card ─────────────────── */
function StatCard({ icon, label, value, color, sub }: { icon: React.ReactNode; label: string; value: number | string; color: string; sub?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        background: "white", borderRadius: "16px", padding: "24px",
        border: "1px solid var(--border)", boxShadow: "var(--shadow-card)",
        display: "flex", alignItems: "center", gap: "16px",
      }}
    >
      <div style={{ width: "48px", height: "48px", borderRadius: "14px", background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center", color, flexShrink: 0 }}>
        {icon}
      </div>
      <div>
        <div style={{ fontFamily: "var(--font-bricolage), sans-serif", fontSize: "28px", fontWeight: 800, color: "var(--text-1)", lineHeight: 1 }}>{value}</div>
        <div style={{ fontSize: "13px", color: "var(--text-3)", marginTop: "4px" }}>{label}</div>
        {sub && <div style={{ fontSize: "11px", color: "var(--teal)", marginTop: "2px", fontWeight: 600 }}>{sub}</div>}
      </div>
    </motion.div>
  )
}

/* ─────────────────── Tag Pills ─────────────────── */
function Tags({ items }: { items?: string[] }) {
  if (!items?.length) return <span style={{ color: "var(--text-3)", fontSize: "12px" }}>—</span>
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
      {items.map((t) => (
        <span key={t} style={{ fontSize: "11px", padding: "2px 8px", borderRadius: "100px", background: "rgba(91,91,214,0.08)", color: "var(--primary)", fontWeight: 500 }}>{t}</span>
      ))}
    </div>
  )
}

/* ─────────────────── Expandable Row ─────────────────── */
function ExpandableRow({ children, summary }: { children: React.ReactNode; summary: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <tr onClick={() => setOpen(!open)} style={{ cursor: "pointer", background: open ? "rgba(91,91,214,0.03)" : "white", transition: "background 0.15s" }}>
        {summary}
        <td style={{ padding: "14px 16px", textAlign: "center" }}>
          <span style={{ color: "var(--text-3)", display: "flex", justifyContent: "center" }}>
            {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </span>
        </td>
      </tr>
      {open && (
        <tr style={{ background: "#F8FAFF" }}>
          <td colSpan={99} style={{ padding: "16px 24px 20px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "12px 24px" }}>
              {children}
            </div>
          </td>
        </tr>
      )}
    </>
  )
}

function DetailField({ label, value }: { label: string; value?: React.ReactNode }) {
  return (
    <div>
      <div style={{ fontSize: "11px", fontWeight: 600, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "4px" }}>{label}</div>
      <div style={{ fontSize: "13px", color: "var(--text-1)" }}>{value || "—"}</div>
    </div>
  )
}

/* ─────────────────── Main Component ─────────────────── */
export default function AdminDashboard() {
  const [data, setData] = useState<AdminData | null>(null)
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<"overview" | "investors" | "startups" | "uploads">("overview")
  const [search, setSearch] = useState("")
  const [loggingOut, setLoggingOut] = useState(false)
  const router = useRouter()

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/admin/data")
      if (res.status === 401) { router.push("/admin/login"); return }
      const json = await res.json()
      setData(json)
    } catch {
      // keep existing data
    } finally {
      setLoading(false)
    }
  }, [router])

  useEffect(() => { fetchData() }, [fetchData])

  const handleLogout = async () => {
    setLoggingOut(true)
    await fetch("/api/admin/login", { method: "DELETE" })
    router.push("/admin/login")
  }

  const formatDate = (iso: string) => new Date(iso).toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
  const formatSize = (b: number) => b < 1048576 ? `${(b / 1024).toFixed(0)} KB` : `${(b / 1048576).toFixed(1)} MB`

  const investors = data?.investors || []
  const startups = data?.startups || []
  const uploads = data?.uploads || []

  const filteredInvestors = investors.filter(i =>
    [i.orgName, i.fullName, i.email, i.title].join(" ").toLowerCase().includes(search.toLowerCase())
  )
  const filteredStartups = startups.filter(s =>
    [s.startupName, s.founderName, s.email, s.country].join(" ").toLowerCase().includes(search.toLowerCase())
  )

  const navTabs = [
    { key: "overview", label: "Overview", icon: <TrendingUp size={15} /> },
    { key: "investors", label: `Investors (${investors.length})`, icon: <Building2 size={15} /> },
    { key: "startups", label: `Startups (${startups.length})`, icon: <Rocket size={15} /> },
    { key: "uploads", label: `Uploads (${uploads.length})`, icon: <Upload size={15} /> },
  ] as const

  return (
    <div style={{ minHeight: "100vh", background: "#F7F9FF", fontFamily: "var(--font-jakarta), sans-serif" }}>

      {/* Top Nav */}
      <header style={{ background: "white", borderBottom: "1px solid var(--border)", position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 24px", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "var(--grad-cta)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontFamily: "var(--font-bricolage), sans-serif", fontWeight: 800, fontSize: "16px" }}>M</div>
            <div>
              <span style={{ fontFamily: "var(--font-bricolage), sans-serif", fontWeight: 800, fontSize: "16px", background: "var(--grad-cta)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>MatchVenture</span>
              <span style={{ fontSize: "12px", marginLeft: "8px", background: "rgba(91,91,214,0.08)", padding: "2px 8px", borderRadius: "100px", fontWeight: 600, color: "var(--primary)" }}>Admin</span>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button onClick={fetchData} aria-label="Refresh data" style={{ width: "36px", height: "36px", borderRadius: "10px", border: "1px solid var(--border)", background: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-2)" }}>
              <RefreshCw size={15} className={loading ? "spin" : ""} />
            </button>
            <button onClick={handleLogout} disabled={loggingOut} style={{ display: "flex", alignItems: "center", gap: "6px", height: "36px", padding: "0 16px", borderRadius: "100px", border: "1.5px solid rgba(239,68,68,0.25)", background: "rgba(239,68,68,0.04)", color: "#EF4444", cursor: "pointer", fontWeight: 600, fontSize: "13px", fontFamily: "inherit" }}>
              <LogOut size={14} />{loggingOut ? "Logging out…" : "Logout"}
            </button>
          </div>
        </div>
      </header>

      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "24px" }}>

        {/* Tab bar */}
        <div style={{ display: "flex", gap: "4px", background: "white", border: "1px solid var(--border)", borderRadius: "14px", padding: "4px", marginBottom: "24px", width: "fit-content" }}>
          {navTabs.map((t) => (
            <button key={t.key} onClick={() => setTab(t.key)}
              style={{
                display: "flex", alignItems: "center", gap: "6px",
                padding: "8px 18px", borderRadius: "10px", border: "none",
                cursor: "pointer", fontSize: "13px", fontWeight: tab === t.key ? 700 : 500,
                fontFamily: "inherit", transition: "all 0.15s",
                background: tab === t.key ? "var(--grad-primary)" : "transparent",
                color: tab === t.key ? "white" : "var(--text-2)",
                boxShadow: tab === t.key ? "var(--shadow-glow)" : "none",
              }}
            >
              {t.icon}{t.label}
            </button>
          ))}
        </div>

        {/* Search bar (investors + startups tabs) */}
        {(tab === "investors" || tab === "startups") && (
          <div style={{ position: "relative", maxWidth: "400px", marginBottom: "20px" }}>
            <Search size={15} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "var(--text-3)", pointerEvents: "none" }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${tab}…`}
              style={{ width: "100%", height: "40px", padding: "0 40px 0 38px", borderRadius: "10px", border: "1.5px solid #E2E8F0", background: "white", fontSize: "13px", fontFamily: "inherit", outline: "none", color: "var(--text-1)" }}
              onFocus={(e) => { e.currentTarget.style.borderColor = "var(--primary)"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(91,91,214,0.12)" }}
              onBlur={(e) => { e.currentTarget.style.borderColor = "#E2E8F0"; e.currentTarget.style.boxShadow = "none" }}
            />
            {search && <button onClick={() => setSearch("")} style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--text-3)", display: "flex" }}><X size={14} /></button>}
          </div>
        )}

        {loading && !data && (
          <div style={{ textAlign: "center", padding: "80px", color: "var(--text-3)", fontSize: "15px" }}>Loading dashboard data…</div>
        )}

        {/* ── OVERVIEW ── */}
        {tab === "overview" && data && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px", marginBottom: "32px" }}>
              <StatCard icon={<Users size={22} />} label="Total Submissions" value={investors.length + startups.length} color="#5B5BD6" sub={`+${investors.length + startups.length} all time`} />
              <StatCard icon={<Building2 size={22} />} label="Investors Registered" value={investors.length} color="#7B6CF6" />
              <StatCard icon={<Rocket size={22} />} label="Startups Listed" value={startups.length} color="#00C9A7" />
              <StatCard icon={<Upload size={22} />} label="Files Uploaded" value={uploads.length} color="#F59E0B" />
            </div>

            {/* Recent activity split */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }} className="overview-grid">
              {/* Recent investors */}
              <div style={{ background: "white", borderRadius: "16px", border: "1px solid var(--border)", overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontWeight: 700, fontSize: "14px", color: "var(--text-1)", display: "flex", alignItems: "center", gap: "8px" }}><Building2 size={15} color="var(--primary)" />Recent Investors</span>
                  <button onClick={() => setTab("investors")} style={{ fontSize: "12px", color: "var(--primary)", fontWeight: 600, background: "none", border: "none", cursor: "pointer" }}>View all →</button>
                </div>
                {investors.length === 0 ? (
                  <div style={{ padding: "32px", textAlign: "center", color: "var(--text-3)", fontSize: "13px" }}>No investors yet</div>
                ) : (
                  investors.slice(-5).reverse().map((inv) => (
                    <div key={inv.id} style={{ padding: "12px 20px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "var(--grad-primary)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: "13px", flexShrink: 0 }}>
                        {inv.fullName?.charAt(0) || "I"}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: "13px", color: "var(--text-1)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{inv.fullName}</div>
                        <div style={{ fontSize: "11px", color: "var(--text-3)" }}>{inv.orgName} · {formatDate(inv.submittedAt)}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Recent startups */}
              <div style={{ background: "white", borderRadius: "16px", border: "1px solid var(--border)", overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontWeight: 700, fontSize: "14px", color: "var(--text-1)", display: "flex", alignItems: "center", gap: "8px" }}><Rocket size={15} color="var(--teal)" />Recent Startups</span>
                  <button onClick={() => setTab("startups")} style={{ fontSize: "12px", color: "var(--teal)", fontWeight: 600, background: "none", border: "none", cursor: "pointer" }}>View all →</button>
                </div>
                {startups.length === 0 ? (
                  <div style={{ padding: "32px", textAlign: "center", color: "var(--text-3)", fontSize: "13px" }}>No startups yet</div>
                ) : (
                  startups.slice(-5).reverse().map((s) => (
                    <div key={s.id} style={{ padding: "12px 20px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "var(--grad-teal)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: "13px", flexShrink: 0 }}>
                        {s.startupName?.charAt(0) || "S"}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: "13px", color: "var(--text-1)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.startupName}</div>
                        <div style={{ fontSize: "11px", color: "var(--text-3)" }}>{s.country} · {s.devStage} · {formatDate(s.submittedAt)}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── INVESTORS TABLE ── */}
        {tab === "investors" && (
          <div style={{ background: "white", borderRadius: "16px", border: "1px solid var(--border)", overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
              <span style={{ fontWeight: 700, fontSize: "15px", color: "var(--text-1)" }}>
                {filteredInvestors.length} investor{filteredInvestors.length !== 1 ? "s" : ""}
                {search && ` matching "${search}"`}
              </span>
            </div>
            {filteredInvestors.length === 0 ? (
              <div style={{ padding: "48px", textAlign: "center", color: "var(--text-3)" }}>No investors found</div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
                  <thead>
                    <tr style={{ background: "#F8FAFF" }}>
                      {["Name", "Organization", "Email", "Type", "Sectors", "Check Size", "Submitted", ""].map((h) => (
                        <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: "11px", fontWeight: 700, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "1px", whiteSpace: "nowrap" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredInvestors.map((inv) => (
                      <ExpandableRow
                        key={inv.id}
                        summary={
                          <>
                            <td style={{ padding: "14px 16px" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "var(--grad-primary)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: "12px", flexShrink: 0 }}>{inv.fullName?.charAt(0) || "I"}</div>
                                <div>
                                  <div style={{ fontWeight: 600, color: "var(--text-1)" }}>{inv.fullName}</div>
                                  <div style={{ fontSize: "11px", color: "var(--text-3)" }}>{inv.title}</div>
                                </div>
                              </div>
                            </td>
                            <td style={{ padding: "14px 16px", color: "var(--text-2)", fontWeight: 500 }}>{inv.orgName}</td>
                            <td style={{ padding: "14px 16px" }}>
                              <a href={`mailto:${inv.email}`} style={{ color: "var(--primary)", textDecoration: "none" }}>{inv.email}</a>
                            </td>
                            <td style={{ padding: "14px 16px" }}><Tags items={inv.invTypes?.slice(0, 2)} /></td>
                            <td style={{ padding: "14px 16px" }}><Tags items={inv.sectors?.slice(0, 2)} /></td>
                            <td style={{ padding: "14px 16px" }}>
                              <span style={{ fontSize: "12px", padding: "3px 10px", borderRadius: "100px", background: "rgba(0,201,167,0.10)", color: "var(--teal-dark)", fontWeight: 600 }}>{inv.checkSize || "—"}</span>
                            </td>
                            <td style={{ padding: "14px 16px", color: "var(--text-3)", fontSize: "12px", whiteSpace: "nowrap" }}>{formatDate(inv.submittedAt)}</td>
                          </>
                        }
                      >
                        <DetailField label="Phone" value={inv.phone} />
                        <DetailField label="Website" value={inv.website && <a href={inv.website} target="_blank" rel="noreferrer" style={{ color: "var(--primary)" }}>{inv.website}</a>} />
                        <DetailField label="LinkedIn" value={inv.linkedin && <a href={inv.linkedin} target="_blank" rel="noreferrer" style={{ color: "var(--primary)" }}>Profile</a>} />
                        <DetailField label="All Investor Types" value={<Tags items={inv.invTypes} />} />
                        <DetailField label="All Sectors" value={<Tags items={inv.sectors} />} />
                        <DetailField label="Target Stages" value={<Tags items={inv.targetStages} />} />
                        <DetailField label="Geographies" value={<Tags items={inv.geographies} />} />
                        <DetailField label="Ownership" value={inv.ownership} />
                        <DetailField label="Involvement" value={inv.involvement} />
                        {inv.additionalInfo && <DetailField label="Notes" value={<span style={{ fontStyle: "italic", color: "var(--text-2)" }}>{inv.additionalInfo}</span>} />}
                      </ExpandableRow>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ── STARTUPS TABLE ── */}
        {tab === "startups" && (
          <div style={{ background: "white", borderRadius: "16px", border: "1px solid var(--border)", overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
              <span style={{ fontWeight: 700, fontSize: "15px", color: "var(--text-1)" }}>
                {filteredStartups.length} startup{filteredStartups.length !== 1 ? "s" : ""}
                {search && ` matching "${search}"`}
              </span>
            </div>
            {filteredStartups.length === 0 ? (
              <div style={{ padding: "48px", textAlign: "center", color: "var(--text-3)" }}>No startups found</div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
                  <thead>
                    <tr style={{ background: "#F8FAFF" }}>
                      {["Startup", "Founder", "Email", "Country", "Stage", "Funding", "Sectors", "Submitted", ""].map((h) => (
                        <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: "11px", fontWeight: 700, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "1px", whiteSpace: "nowrap" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStartups.map((s) => (
                      <ExpandableRow
                        key={s.id}
                        summary={
                          <>
                            <td style={{ padding: "14px 16px" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "var(--grad-teal)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: "12px", flexShrink: 0 }}>{s.startupName?.charAt(0) || "S"}</div>
                                <div style={{ fontWeight: 600, color: "var(--text-1)" }}>{s.startupName}</div>
                              </div>
                            </td>
                            <td style={{ padding: "14px 16px", color: "var(--text-2)" }}>
                              <div style={{ fontWeight: 500 }}>{s.founderName}</div>
                              <div style={{ fontSize: "11px", color: "var(--text-3)" }}>{s.role}</div>
                            </td>
                            <td style={{ padding: "14px 16px" }}><a href={`mailto:${s.email}`} style={{ color: "var(--teal)", textDecoration: "none" }}>{s.email}</a></td>
                            <td style={{ padding: "14px 16px", color: "var(--text-2)" }}>{s.country}</td>
                            <td style={{ padding: "14px 16px" }}>
                              <span style={{ fontSize: "12px", padding: "3px 10px", borderRadius: "100px", background: "rgba(91,91,214,0.08)", color: "var(--primary)", fontWeight: 600 }}>{s.devStage}</span>
                            </td>
                            <td style={{ padding: "14px 16px" }}>
                              <span style={{ fontSize: "12px", padding: "3px 10px", borderRadius: "100px", background: "rgba(0,201,167,0.10)", color: "var(--teal-dark)", fontWeight: 600 }}>{s.fundingNeed}</span>
                            </td>
                            <td style={{ padding: "14px 16px" }}><Tags items={s.sectors?.slice(0, 2)} /></td>
                            <td style={{ padding: "14px 16px", color: "var(--text-3)", fontSize: "12px", whiteSpace: "nowrap" }}>{formatDate(s.submittedAt)}</td>
                          </>
                        }
                      >
                        <DetailField label="Team Size" value={s.teamSize} />
                        <DetailField label="Has Product" value={s.hasProduct ? "✅ Yes" : "❌ No"} />
                        <DetailField label="MRR" value={s.mrr ? `$${s.mrr}/mo` : undefined} />
                        <DetailField label="Active Users" value={s.activeUsers} />
                        <DetailField label="Phone" value={s.phone} />
                        <DetailField label="Website" value={s.website && <a href={s.website} target="_blank" rel="noreferrer" style={{ color: "var(--teal)" }}>{s.website}</a>} />
                        <DetailField label="LinkedIn" value={s.linkedin && <a href={s.linkedin} target="_blank" rel="noreferrer" style={{ color: "var(--teal)" }}>Profile</a>} />
                        <DetailField label="Needs" value={<Tags items={s.needs} />} />
                        <div style={{ gridColumn: "1 / -1" }}>
                          <DetailField label="One-Liner Pitch" value={<em style={{ color: "var(--text-2)" }}>{s.pitch}</em>} />
                        </div>
                        {s.traction && (
                          <div style={{ gridColumn: "1 / -1" }}>
                            <DetailField label="Traction" value={<span style={{ color: "var(--text-2)" }}>{s.traction}</span>} />
                          </div>
                        )}
                        {s.pitchDeckUrl && (
                          <div style={{ gridColumn: "1 / -1" }}>
                            <DetailField label="Pitch Deck" value={
                              <a href={s.pitchDeckUrl} target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "var(--primary)", fontWeight: 600 }}>
                                <FileText size={14} /> View PDF
                              </a>
                            } />
                          </div>
                        )}
                      </ExpandableRow>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ── UPLOADS ── */}
        {tab === "uploads" && (
          <div>
            {uploads.length === 0 ? (
              <div style={{ background: "white", borderRadius: "16px", border: "1px solid var(--border)", padding: "64px", textAlign: "center", color: "var(--text-3)" }}>
                <Upload size={40} style={{ margin: "0 auto 16px", display: "block", opacity: 0.3 }} />
                <p>No files uploaded yet</p>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
                {uploads.map((f) => (
                  <motion.div
                    key={f.name}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ background: "white", borderRadius: "14px", border: "1px solid var(--border)", padding: "16px 20px", display: "flex", alignItems: "center", gap: "14px" }}
                  >
                    <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "rgba(239,68,68,0.08)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <FileText size={20} color="#EF4444" />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-1)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.name}</div>
                      <div style={{ fontSize: "11px", color: "var(--text-3)", marginTop: "2px" }}>{formatSize(f.size)} · {formatDate(f.modified)}</div>
                    </div>
                    <a
                      href={f.url}
                      target="_blank"
                      rel="noreferrer"
                      download
                      aria-label="Download file"
                      style={{ width: "32px", height: "32px", borderRadius: "8px", border: "1px solid var(--border)", background: "white", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-2)", textDecoration: "none", flexShrink: 0 }}
                    >
                      <Download size={14} />
                    </a>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        .spin { animation: spin 1s linear infinite; transform-origin: center; }
        @media (max-width: 768px) {
          .overview-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
