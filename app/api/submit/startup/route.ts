import { NextRequest, NextResponse } from "next/server"
import { writeFile, readFile, mkdir } from "fs/promises"
import { existsSync } from "fs"
import path from "path"

const DATA_DIR = path.join(process.cwd(), "data")
const STARTUPS_FILE = path.join(DATA_DIR, "startups.json")

async function ensureDataDir() {
  if (!existsSync(DATA_DIR)) {
    await mkdir(DATA_DIR, { recursive: true })
  }
}

async function readStartups() {
  try {
    const raw = await readFile(STARTUPS_FILE, "utf-8")
    return JSON.parse(raw)
  } catch {
    return []
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDataDir()
    const body = await req.json()

    const startups = await readStartups()
    const entry = {
      id: `str_${Date.now()}`,
      submittedAt: new Date().toISOString(),
      ...body,
    }
    startups.push(entry)
    await writeFile(STARTUPS_FILE, JSON.stringify(startups, null, 2))

    return NextResponse.json({ success: true, id: entry.id })
  } catch (err) {
    console.error("Startup submit error:", err)
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 })
  }
}

export async function GET() {
  try {
    await ensureDataDir()
    const startups = await readStartups()
    return NextResponse.json(startups)
  } catch {
    return NextResponse.json([], { status: 200 })
  }
}
