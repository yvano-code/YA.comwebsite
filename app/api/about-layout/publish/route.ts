import { NextResponse } from "next/server"
import { execFile } from "child_process"
import { promisify } from "util"
import { readdir, writeFile, mkdir } from "fs/promises"
import path from "path"
import { sanitizeAboutLayout } from "@/lib/about-layout"

const execFileAsync = promisify(execFile)
const LAYOUT_FILE = path.join(process.cwd(), "data", "about-layout.json")
const PROJECTS_DIR = path.join(process.cwd(), "public", "projects")

export async function POST(req: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Only available in development" }, { status: 403 })
  }

  try {
    const body = await req.json().catch(() => null)
    if (body && (body.layout || body.heading !== undefined)) {
      const layout = sanitizeAboutLayout(body.layout ?? body)
      await mkdir(path.dirname(LAYOUT_FILE), { recursive: true })
      await writeFile(LAYOUT_FILE, `${JSON.stringify(layout, null, 2)}\n`, "utf8")
    }

    const filesToStage = ["data/about-layout.json"]
    try {
      const entries = await readdir(PROJECTS_DIR)
      for (const entry of entries) {
        if (entry.startsWith("about-custom.")) {
          filesToStage.push(path.join("public", "projects", entry))
        }
      }
    } catch {
      // Ignore missing projects directory
    }

    await execFileAsync("git", ["add", "--", ...filesToStage], { cwd: process.cwd() })

    let committed = false
    try {
      await execFileAsync("git", ["diff", "--cached", "--quiet"], { cwd: process.cwd() })
    } catch {
      await execFileAsync(
        "git",
        ["commit", "-m", "Update About layout via visual editor"],
        { cwd: process.cwd() }
      )
      committed = true
    }

    await execFileAsync("git", ["push"], { cwd: process.cwd() })

    return NextResponse.json({
      success: true,
      committed,
      pushed: true,
      message: committed
        ? "Saved, committed, and pushed to live site."
        : "Pushed latest layout commits to live site.",
    })
  } catch (err: unknown) {
    const errorObj = err as { stderr?: string; message?: string }
    const detail = errorObj?.stderr?.trim() || errorObj?.message || "Failed to publish"
    console.error("Failed to publish about layout:", detail)
    return NextResponse.json({ error: detail }, { status: 500 })
  }
}
