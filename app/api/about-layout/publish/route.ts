import { NextResponse } from "next/server"
import { execFile } from "child_process"
import { promisify } from "util"
import { writeFile, mkdir } from "fs/promises"
import path from "path"
import { sanitizeAboutLayout } from "@/lib/about-layout"

const execFileAsync = promisify(execFile)

export async function POST(req: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Only available in development" }, { status: 403 })
  }

  try {
    const layoutFile = path.resolve(process.cwd(), "data", "about-layout.json")
    const body = await req.json().catch(() => null)
    if (body && (body.layout || body.heading !== undefined)) {
      const layout = sanitizeAboutLayout(body.layout ?? body)
      await mkdir(path.dirname(layoutFile), { recursive: true })
      await writeFile(layoutFile, `${JSON.stringify(layout, null, 2)}\n`, "utf8")
    }

    await execFileAsync(
      "git",
      ["add", "--", "data/about-layout.json", ":(glob)public/projects/about-custom.*"],
      { cwd: process.cwd() }
    )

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
