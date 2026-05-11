import { NextRequest, NextResponse } from "next/server"
import { writeFile, readFile, mkdir } from "fs/promises"
import { existsSync } from "fs"
import path from "path"

const DATA_DIR = path.join(process.cwd(), "data")
const INVESTORS_FILE = path.join(DATA_DIR, "investors.json")

async function ensureDataDir() {
  if (!existsSync(DATA_DIR)) {
    await mkdir(DATA_DIR, { recursive: true })
  }
}

async function readInvestors() {
  try {
    const raw = await readFile(INVESTORS_FILE, "utf-8")
    return JSON.parse(raw)
  } catch {
    return []
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDataDir()
    const body = await req.json()

    const investors = await readInvestors()
    const entry = {
      id: `inv_${Date.now()}`,
      submittedAt: new Date().toISOString(),
      ...body,
    }
    investors.push(entry)
    await writeFile(INVESTORS_FILE, JSON.stringify(investors, null, 2))

    return NextResponse.json({ success: true, id: entry.id })
  } catch (err) {
    console.error("Investor submit error:", err)
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 })
  }
}

export async function GET() {
  try {
    await ensureDataDir()
    const investors = await readInvestors()
    return NextResponse.json(investors)
  } catch {
    return NextResponse.json([], { status: 200 })
  }
}
