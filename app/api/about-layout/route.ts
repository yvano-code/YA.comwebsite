import { NextResponse } from "next/server"
import { readFile, writeFile, mkdir } from "fs/promises"
import path from "path"
import { sanitizeAboutLayout } from "@/lib/about-layout"

const LAYOUT_FILE = path.join(process.cwd(), "data", "about-layout.json")

export async function GET() {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Only available in development" }, { status: 403 })
  }

  try {
    const raw = await readFile(LAYOUT_FILE, "utf8")
    const layout = sanitizeAboutLayout(JSON.parse(raw))
    return NextResponse.json(
      { layout },
      { headers: { "Cache-Control": "no-store" } }
    )
  } catch (err) {
    console.error("Failed to read about layout:", err)
    return NextResponse.json({ error: "Failed to read layout" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Only available in development" }, { status: 403 })
  }

  try {
    const body = await req.json()
    const layout = sanitizeAboutLayout(body?.layout ?? body)

    await mkdir(path.dirname(LAYOUT_FILE), { recursive: true })
    await writeFile(LAYOUT_FILE, `${JSON.stringify(layout, null, 2)}\n`, "utf8")

    return NextResponse.json({ success: true, layout })
  } catch (err) {
    console.error("Failed to save about layout:", err)
    return NextResponse.json({ error: "Failed to save layout" }, { status: 500 })
  }
}
