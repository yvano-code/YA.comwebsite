import { NextResponse } from "next/server"
import { writeFile, mkdir } from "fs/promises"
import path from "path"

export async function POST(req: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Only available in development" }, { status: 403 })
  }

  try {
    const formData = await req.formData()
    const file = formData.get("file") as File | null

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    const extMatch = file.name.match(/\.(png|jpe?g|webp|gif|avif)$/i)
    const ext = extMatch ? extMatch[1].toLowerCase() : "jpg"
    const filename = `about-custom.${ext}`

    const targetDir = path.resolve(process.cwd(), ...["public", "projects"])
    await mkdir(targetDir, { recursive: true })
    await writeFile(/* turbopackIgnore: true */ path.join(targetDir, filename), buffer)

    return NextResponse.json({
      url: `/projects/${filename}?v=${Date.now()}`,
    })
  } catch (err) {
    console.error("Upload failed:", err)
    return NextResponse.json({ error: "Upload failed" }, { status: 500 })
  }
}
