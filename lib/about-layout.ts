import initialJson from "@/data/about-layout.json"

export type AboutLayoutMode = "spread" | "grouped" | "centered"
export type AboutOrder = "text-first" | "image-first"
export type AboutVerticalAlign = "start" | "center" | "end"
export type AboutImgFit = "cover" | "contain"
export type AboutImgBorder = "none" | "subtle" | "bold" | "frame"

export interface AboutLayoutConfig {
  layoutMode: AboutLayoutMode
  order: AboutOrder
  verticalAlign: AboutVerticalAlign
  gap: number
  containerPr: number
  textX: number
  textY: number
  textW: number
  textH: number
  imgX: number
  imgY: number
  imgW: number
  imgH: number
  imgSrc: string
  imgFit: AboutImgFit
  imgPosX: number
  imgPosY: number
  imgScale: number
  imgRadius: number
  imgBorder: AboutImgBorder
  titleSize: number
  bodySize: number
  eyebrow: string
  heading: string
  p1: string
  p2: string
  meta1Label: string
  meta1Value: string
  meta2Label: string
  meta2Value: string
  meta3Label: string
  meta3Value: string
}

export const DEFAULT_ABOUT_LAYOUT: AboutLayoutConfig = {
  layoutMode: "spread",
  order: "text-first",
  verticalAlign: "center",
  gap: 80,
  containerPr: 96,
  textX: 0,
  textY: 0,
  textW: 780,
  textH: 0,
  imgX: 0,
  imgY: 0,
  imgW: 610,
  imgH: 550,
  imgSrc: "/projects/about-custom.jpg",
  imgFit: "cover",
  imgPosX: 50,
  imgPosY: 50,
  imgScale: 1,
  imgRadius: 28,
  imgBorder: "subtle",
  titleSize: 60,
  bodySize: 16,
  eyebrow: "Toronto, Canada · Filmmaker & Creative Director",
  heading: "Yvano Antonio",
  p1: "Yvano Antonio is a Toronto-based, Canadian Screen Award-winning director, writer, and photojournalist whose work bridges cinematic storytelling, commercial direction, and documentary realism.",
  p2: "Drawing from lived cultural perspectives and sharp visual composition, he crafts narrative series, music television, and brand films that resonate across screen and print.",
  meta1Label: "Focus",
  meta1Value: "Film & Television Director",
  meta2Label: "Based In",
  meta2Value: "Toronto, ON",
  meta3Label: "Recognition",
  meta3Value: "Canadian Screen Awards (2021)",
}

export const INITIAL_ABOUT_LAYOUT: AboutLayoutConfig = sanitizeAboutLayout(initialJson)

function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
  const n = typeof value === "number" ? value : Number(value)
  if (!Number.isFinite(n)) return fallback
  return Math.min(max, Math.max(min, n))
}

function asString(value: unknown, fallback: string): string {
  return typeof value === "string" ? value : fallback
}

function asEnum<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
  return typeof value === "string" && (allowed as readonly string[]).includes(value)
    ? (value as T)
    : fallback
}

/**
 * Normalizes and validates partial or external layout objects against the canonical About schema.
 */
export function sanitizeAboutLayout(raw: unknown): AboutLayoutConfig {
  const input = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {}
  const d = DEFAULT_ABOUT_LAYOUT

  return {
    layoutMode: asEnum(input.layoutMode, ["spread", "grouped", "centered"], d.layoutMode),
    order: asEnum(input.order, ["text-first", "image-first"], d.order),
    verticalAlign: asEnum(input.verticalAlign, ["start", "center", "end"], d.verticalAlign),
    gap: Math.round(clampNumber(input.gap, 16, 200, d.gap)),
    containerPr: Math.round(clampNumber(input.containerPr, 0, 200, d.containerPr)),
    textX: Math.round(clampNumber(input.textX, -800, 800, d.textX)),
    textY: Math.round(clampNumber(input.textY, -600, 600, d.textY)),
    textW: Math.round(clampNumber(input.textW, 280, 1200, d.textW)),
    textH: Math.round(clampNumber(input.textH, 0, 1200, d.textH)),
    imgX: Math.round(clampNumber(input.imgX, -800, 800, d.imgX)),
    imgY: Math.round(clampNumber(input.imgY, -600, 600, d.imgY)),
    imgW: Math.round(clampNumber(input.imgW, 180, 1100, d.imgW)),
    imgH: Math.round(clampNumber(input.imgH, 180, 1100, d.imgH)),
    imgSrc: asString(input.imgSrc, d.imgSrc),
    imgFit: asEnum(input.imgFit, ["cover", "contain"], d.imgFit),
    imgPosX: Math.round(clampNumber(input.imgPosX, 0, 100, d.imgPosX)),
    imgPosY: Math.round(clampNumber(input.imgPosY, 0, 100, d.imgPosY)),
    imgScale: Number(clampNumber(input.imgScale, 1, 2, d.imgScale).toFixed(2)),
    imgRadius: Math.round(clampNumber(input.imgRadius, 0, 80, d.imgRadius)),
    imgBorder: asEnum(input.imgBorder, ["none", "subtle", "bold", "frame"], d.imgBorder),
    titleSize: Math.round(clampNumber(input.titleSize, 24, 96, d.titleSize)),
    bodySize: Math.round(clampNumber(input.bodySize, 12, 26, d.bodySize)),
    eyebrow: asString(input.eyebrow, d.eyebrow),
    heading: asString(input.heading, d.heading),
    p1: asString(input.p1, d.p1),
    p2: asString(input.p2, d.p2),
    meta1Label: asString(input.meta1Label, d.meta1Label),
    meta1Value: asString(input.meta1Value, d.meta1Value),
    meta2Label: asString(input.meta2Label, d.meta2Label),
    meta2Value: asString(input.meta2Value, d.meta2Value),
    meta3Label: asString(input.meta3Label, d.meta3Label),
    meta3Value: asString(input.meta3Value, d.meta3Value),
  }
}
