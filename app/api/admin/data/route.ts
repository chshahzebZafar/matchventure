import { NextRequest, NextResponse } from "next/server"
import { readFile } from "fs/promises"
import { existsSync, readdirSync, statSync } from "fs"
import path from "path"

const DATA_DIR = path.join(process.cwd(), "data")
const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads")

function requireAuth(req: NextRequest) {
  const cookie = req.cookies.get("admin_auth")
  return cookie?.value === "authenticated"
}

export async function GET(req: NextRequest) {
  if (!requireAuth(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  let investors: unknown[] = []
  let startups: unknown[] = []
  let uploads: { name: string; url: string; size: number; modified: string }[] = []

  try {
    const invRaw = await readFile(path.join(DATA_DIR, "investors.json"), "utf-8")
    investors = JSON.parse(invRaw)
  } catch { /* no data yet */ }

  try {
    const strRaw = await readFile(path.join(DATA_DIR, "startups.json"), "utf-8")
    startups = JSON.parse(strRaw)
  } catch { /* no data yet */ }

  try {
    if (existsSync(UPLOAD_DIR)) {
      const files = readdirSync(UPLOAD_DIR)
      uploads = files.map((f) => {
        const stat = statSync(path.join(UPLOAD_DIR, f))
        return {
          name: f,
          url: `/uploads/${f}`,
          size: stat.size,
          modified: stat.mtime.toISOString(),
        }
      })
    }
  } catch { /* no uploads yet */ }

  return NextResponse.json({ investors, startups, uploads })
}
