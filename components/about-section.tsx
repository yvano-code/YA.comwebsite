"use client"

import React, { useState, useEffect, useRef, useCallback } from "react"
import { motion } from "framer-motion"
import {
  DEFAULT_ABOUT_LAYOUT,
  INITIAL_ABOUT_LAYOUT,
  sanitizeAboutLayout,
  type AboutLayoutConfig,
} from "@/lib/about-layout"
import {
  AboutCustomizerToolbar,
  InlineEditableText,
  type SaveStatusState,
} from "@/components/about-customizer"

interface AboutSectionProps {
  isDev: boolean
  isEditingAbout: boolean
  onSetEditingAbout: (v: boolean) => void
  onDirtyChange?: (dirty: boolean) => void
  doneSignal: number
}

type DragType =
  | "text"
  | "textWidth"
  | "textCorner"
  | "img"
  | "imgResizeCorner"
  | "imgResizeRight"
  | "imgResizeBottom"

export function AboutSection({
  isDev,
  isEditingAbout,
  onSetEditingAbout,
  onDirtyChange,
  doneSignal,
}: AboutSectionProps) {
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false)
  const [snapEnabled, setSnapEnabled] = useState(true)
  const [aspectLocked, setAspectLocked] = useState(false)
  const [selectedBlock, setSelectedBlock] = useState<"text" | "img" | null>(null)
  const [hasLegacyDraft, setHasLegacyDraft] = useState(false)

  const [aboutLayout, setAboutLayout] = useState<AboutLayoutConfig>(INITIAL_ABOUT_LAYOUT)
  const [history, setHistory] = useState<AboutLayoutConfig[]>([INITIAL_ABOUT_LAYOUT])
  const [historyIndex, setHistoryIndex] = useState(0)
  const [saveStatus, setSaveStatus] = useState<SaveStatusState>({
    kind: "synced",
    message: "Synced with site",
  })

  const savedLayoutRef = useRef<AboutLayoutConfig>(INITIAL_ABOUT_LAYOUT)
  const layoutRef = useRef<AboutLayoutConfig>(INITIAL_ABOUT_LAYOUT)
  layoutRef.current = aboutLayout

  const fileInputRef = useRef<HTMLInputElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const textBlockRef = useRef<HTMLDivElement>(null)
  const imgBlockRef = useRef<HTMLDivElement>(null)

  // Direct DOM refs for 120fps drag/resize with zero React re-renders
  const textHudRef = useRef<HTMLDivElement>(null)
  const imgHudRef = useRef<HTMLDivElement>(null)
  const guideVLeftRef = useRef<HTMLDivElement>(null)
  const guideVCenterRef = useRef<HTMLDivElement>(null)
  const guideHCenterRef = useRef<HTMLDivElement>(null)
  const guideHTopRef = useRef<HTMLDivElement>(null)
  const guideHBottomRef = useRef<HTMLDivElement>(null)

  const dragState = useRef<{
    type: DragType
    startX: number
    startY: number
    scaleX: number
    scaleY: number
    origX: number
    origY: number
    origW: number
    origH: number
    textActualH: number
    lastPatch: Partial<AboutLayoutConfig>
    snapshotBeforeDrag: string
  } | null>(null)
  const rafIdRef = useRef<number | null>(null)
  const pendingPointerRef = useRef<{ clientX: number; clientY: number; shiftKey: boolean } | null>(
    null
  )

  const areLayoutsEqual = useCallback((a: AboutLayoutConfig, b: AboutLayoutConfig) => {
    return JSON.stringify(a) === JSON.stringify(b)
  }, [])

  const syncDirtyStatus = useCallback(
    (next: AboutLayoutConfig) => {
      const dirty = !areLayoutsEqual(next, savedLayoutRef.current)
      onDirtyChange?.(dirty)
      if (dirty) {
        setSaveStatus({ kind: "dirty", message: "Unsaved changes" })
      } else {
        setSaveStatus({ kind: "synced", message: "Synced with site" })
      }
    },
    [areLayoutsEqual, onDirtyChange]
  )

  const pushHistory = useCallback(
    (next: AboutLayoutConfig) => {
      setHistory((prev) => {
        const sliced = prev.slice(0, historyIndex + 1)
        const last = sliced[sliced.length - 1]
        if (last && areLayoutsEqual(last, next)) return sliced
        const updated = [...sliced, next].slice(-50)
        setHistoryIndex(updated.length - 1)
        return updated
      })
    },
    [historyIndex, areLayoutsEqual]
  )

  const updateAboutLayout = useCallback(
    (patch: Partial<AboutLayoutConfig>, commitHistory = false) => {
      const next = sanitizeAboutLayout({ ...layoutRef.current, ...patch })
      layoutRef.current = next
      setAboutLayout(next)
      syncDirtyStatus(next)
      if (commitHistory) {
        pushHistory(next)
      }
    },
    [pushHistory, syncDirtyStatus]
  )

  const commitSnapshot = useCallback(() => {
    pushHistory(layoutRef.current)
  }, [pushHistory])

  const handleUndo = useCallback(() => {
    if (historyIndex <= 0) return
    const nextIdx = historyIndex - 1
    const target = history[nextIdx]
    if (!target) return
    setHistoryIndex(nextIdx)
    layoutRef.current = target
    setAboutLayout(target)
    syncDirtyStatus(target)
  }, [history, historyIndex, syncDirtyStatus])

  const handleRedo = useCallback(() => {
    if (historyIndex >= history.length - 1) return
    const nextIdx = historyIndex + 1
    const target = history[nextIdx]
    if (!target) return
    setHistoryIndex(nextIdx)
    layoutRef.current = target
    setAboutLayout(target)
    syncDirtyStatus(target)
  }, [history, historyIndex, syncDirtyStatus])

  useEffect(() => {
    if (!isDev) return
    let cancelled = false
    fetch("/api/about-layout", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (cancelled || !payload?.layout) return
        const fresh = sanitizeAboutLayout(payload.layout)
        savedLayoutRef.current = fresh
        layoutRef.current = fresh
        setAboutLayout(fresh)
        setHistory([fresh])
        setHistoryIndex(0)
        onDirtyChange?.(false)
        setSaveStatus({ kind: "synced", message: "Synced with site" })
      })
      .catch(() => {})

    try {
      const oldDraft = localStorage.getItem("ya-about-layout-v1")
      if (oldDraft) setHasLegacyDraft(true)
    } catch {}

    return () => {
      cancelled = true
    }
  }, [isDev, onDirtyChange])

  const handleSaveToRepo = useCallback(async () => {
    setSaveStatus({ kind: "saving", message: "Saving..." })
    try {
      const res = await fetch("/api/about-layout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ layout: layoutRef.current }),
      })
      const payload = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(payload?.error || "Failed to save")
      }
      const saved = sanitizeAboutLayout(payload.layout ?? layoutRef.current)
      savedLayoutRef.current = saved
      layoutRef.current = saved
      setAboutLayout(saved)
      onDirtyChange?.(false)
      setSaveStatus({ kind: "synced", message: "Saved to repo" })
      return true
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Save failed"
      setSaveStatus({ kind: "error", message })
      return false
    }
  }, [onDirtyChange])

  const handlePublishLive = useCallback(async () => {
    setSaveStatus({ kind: "publishing", message: "Publishing..." })
    try {
      const res = await fetch("/api/about-layout/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ layout: layoutRef.current }),
      })
      const payload = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(payload?.error || "Publish failed")
      }
      savedLayoutRef.current = layoutRef.current
      onDirtyChange?.(false)
      setSaveStatus({ kind: "published", message: "Pushed live!" })
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Publish failed"
      setSaveStatus({ kind: "error", message })
    }
  }, [onDirtyChange])

  const handleDiscardChanges = useCallback(() => {
    const saved = savedLayoutRef.current
    layoutRef.current = saved
    setAboutLayout(saved)
    pushHistory(saved)
    onDirtyChange?.(false)
    setSaveStatus({ kind: "synced", message: "Synced with site" })
    onSetEditingAbout(false)
    setSelectedBlock(null)
  }, [pushHistory, onDirtyChange, onSetEditingAbout])

  const handleDoneEditing = useCallback(async () => {
    if (!areLayoutsEqual(layoutRef.current, savedLayoutRef.current)) {
      const ok = await handleSaveToRepo()
      if (!ok) return
    }
    onSetEditingAbout(false)
    setSelectedBlock(null)
  }, [areLayoutsEqual, handleSaveToRepo, onSetEditingAbout])

  // Triggered when parent header "Done Editing" button is clicked
  const prevDoneSignalRef = useRef(doneSignal)
  useEffect(() => {
    if (doneSignal !== prevDoneSignalRef.current) {
      prevDoneSignalRef.current = doneSignal
      void handleDoneEditing()
    }
  }, [doneSignal, handleDoneEditing])

  const handleResetDefault = useCallback(() => {
    const reset = sanitizeAboutLayout(DEFAULT_ABOUT_LAYOUT)
    layoutRef.current = reset
    setAboutLayout(reset)
    pushHistory(reset)
    syncDirtyStatus(reset)
  }, [pushHistory, syncDirtyStatus])

  const handleImportLegacyDraft = useCallback(() => {
    try {
      const raw = localStorage.getItem("ya-about-layout-v1")
      if (!raw) return
      const parsed = sanitizeAboutLayout(JSON.parse(raw))
      layoutRef.current = parsed
      setAboutLayout(parsed)
      pushHistory(parsed)
      syncDirtyStatus(parsed)
      localStorage.removeItem("ya-about-layout-v1")
      setHasLegacyDraft(false)
    } catch {}
  }, [pushHistory, syncDirtyStatus])

  const getStageScale = useCallback(() => {
    const stage = stageRef.current
    if (!stage || !stage.offsetWidth || !stage.offsetHeight) {
      return { scaleX: 1, scaleY: 1 }
    }
    const rect = stage.getBoundingClientRect()
    const sx = rect.width / stage.offsetWidth
    const sy = rect.height / stage.offsetHeight
    return {
      scaleX: sx > 0.2 && sx < 3 ? sx : 1,
      scaleY: sy > 0.2 && sy < 3 ? sy : 1,
    }
  }, [])

  const setGuideVisibility = useCallback(
    (guides: {
      vLeft?: boolean
      vCenter?: boolean
      hCenter?: boolean
      hTop?: boolean
      hBottom?: boolean
      guideY?: number
    }) => {
      if (guideVLeftRef.current) {
        guideVLeftRef.current.style.display = guides.vLeft ? "block" : "none"
      }
      if (guideVCenterRef.current) {
        guideVCenterRef.current.style.display = guides.vCenter ? "block" : "none"
      }
      const ty = `translateY(${guides.guideY ?? 0}px)`
      if (guideHCenterRef.current) {
        guideHCenterRef.current.style.display = guides.hCenter ? "block" : "none"
        guideHCenterRef.current.style.transform = ty
      }
      if (guideHTopRef.current) {
        guideHTopRef.current.style.display = guides.hTop ? "block" : "none"
        guideHTopRef.current.style.transform = ty
      }
      if (guideHBottomRef.current) {
        guideHBottomRef.current.style.display = guides.hBottom ? "block" : "none"
        guideHBottomRef.current.style.transform = ty
      }
    },
    []
  )

  const beginDrag = useCallback(
    (type: DragType, e: React.PointerEvent) => {
      const cur = layoutRef.current
      const { scaleX, scaleY } = getStageScale()
      const textActualH = textBlockRef.current?.offsetHeight || 420
      const imgActualW = imgBlockRef.current?.offsetWidth || cur.imgW
      const imgActualH = imgBlockRef.current?.offsetHeight || cur.imgH

      const isText = type === "text" || type === "textWidth" || type === "textCorner"
      setSelectedBlock(isText ? "text" : "img")

      const origW = isText
        ? Math.min(cur.textW, textBlockRef.current?.offsetWidth || cur.textW)
        : Math.min(cur.imgW, imgActualW)
      const origH =
        type === "textCorner"
          ? cur.textH > 0
            ? cur.textH
            : textActualH
          : isText
            ? cur.textH
            : imgActualH

      dragState.current = {
        type,
        startX: e.clientX,
        startY: e.clientY,
        scaleX,
        scaleY,
        origX: isText ? cur.textX : cur.imgX,
        origY: isText ? cur.textY : cur.imgY,
        origW,
        origH,
        textActualH,
        lastPatch: {},
        snapshotBeforeDrag: JSON.stringify(cur),
      }

      document.body.style.userSelect = "none"
      document.body.style.setProperty("-webkit-user-select", "none")

      if (isText && textHudRef.current) {
        textHudRef.current.style.display = "block"
        textHudRef.current.textContent = `X:${cur.textX} Y:${cur.textY} · ${cur.textW}×${cur.textH > 0 ? cur.textH : "auto"}`
      } else if (!isText && imgHudRef.current) {
        imgHudRef.current.style.display = "block"
        imgHudRef.current.textContent = `X:${cur.imgX} Y:${cur.imgY} · ${cur.imgW}×${cur.imgH}`
      }
    },
    [getStageScale]
  )

  // Keyboard arrow nudging for selected block
  useEffect(() => {
    if (!isEditingAbout || !selectedBlock) return
    const onKeyDown = (e: KeyboardEvent) => {
      const active = document.activeElement as HTMLElement | null
      if (
        active?.isContentEditable ||
        active?.tagName === "INPUT" ||
        active?.tagName === "TEXTAREA"
      ) {
        return
      }
      const step = e.shiftKey ? 10 : 1
      let dx = 0
      let dy = 0
      if (e.key === "ArrowLeft") dx = -step
      else if (e.key === "ArrowRight") dx = step
      else if (e.key === "ArrowUp") dy = -step
      else if (e.key === "ArrowDown") dy = step
      else return

      e.preventDefault()
      const cur = layoutRef.current
      if (selectedBlock === "text") {
        updateAboutLayout({ textX: cur.textX + dx, textY: cur.textY + dy }, true)
      } else {
        updateAboutLayout({ imgX: cur.imgX + dx, imgY: cur.imgY + dy }, true)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isEditingAbout, selectedBlock, updateAboutLayout])

  // Zero-lag rAF pointer loop (direct DOM updates, commits React state on pointerup)
  useEffect(() => {
    if (!isEditingAbout) return

    const flushFrame = () => {
      rafIdRef.current = null
      const d = dragState.current
      const ptr = pendingPointerRef.current
      if (!d || !ptr) return

      const cur = layoutRef.current
      const dx = (ptr.clientX - d.startX) / d.scaleX
      const dy = (ptr.clientY - d.startY) / d.scaleY
      const allowSnap = snapEnabled && !ptr.shiftKey

      if (d.type === "text" && textBlockRef.current) {
        let nextX = Math.max(-800, Math.min(800, Math.round(d.origX + dx)))
        let nextY = Math.max(-600, Math.min(600, Math.round(d.origY + dy)))
        const halfDiff = Math.round((cur.imgH - d.textActualH) / 2)

        let vLeft = false
        let hCenter = false
        let hTop = false
        let hBottom = false

        if (allowSnap) {
          if (Math.abs(nextX) <= 10) {
            nextX = 0
            vLeft = true
          }
          if (Math.abs(nextY - cur.imgY) <= 10) {
            nextY = cur.imgY
            hCenter = true
          } else if (Math.abs(nextY - (cur.imgY - halfDiff)) <= 10) {
            nextY = cur.imgY - halfDiff
            hTop = true
          } else if (Math.abs(nextY - (cur.imgY + halfDiff)) <= 10) {
            nextY = cur.imgY + halfDiff
            hBottom = true
          }
        }

        textBlockRef.current.style.transform = `translate3d(${nextX}px, ${nextY}px, 0)`
        setGuideVisibility({ vLeft, hCenter, hTop, hBottom, guideY: cur.imgY })
        d.lastPatch = { textX: nextX, textY: nextY }
        if (textHudRef.current) {
          textHudRef.current.textContent = `X:${nextX} Y:${nextY} · ${cur.textW}×${cur.textH > 0 ? cur.textH : "auto"}`
        }
      } else if (d.type === "textWidth" && textBlockRef.current) {
        const nextW = Math.max(280, Math.min(1200, Math.round(d.origW + dx)))
        textBlockRef.current.style.width = `${nextW}px`
        d.lastPatch = { textW: nextW }
        if (textHudRef.current) {
          textHudRef.current.textContent = `X:${cur.textX} Y:${cur.textY} · ${nextW}×${cur.textH > 0 ? cur.textH : "auto"}`
        }
      } else if (d.type === "textCorner" && textBlockRef.current) {
        const nextW = Math.max(280, Math.min(1200, Math.round(d.origW + dx)))
        const nextH = Math.max(220, Math.min(1200, Math.round(d.origH + dy)))
        textBlockRef.current.style.width = `${nextW}px`
        textBlockRef.current.style.minHeight = `${nextH}px`
        d.lastPatch = { textW: nextW, textH: nextH }
        if (textHudRef.current) {
          textHudRef.current.textContent = `X:${cur.textX} Y:${cur.textY} · ${nextW}×${nextH}`
        }
      } else if (d.type === "img" && imgBlockRef.current) {
        let nextX = Math.max(-800, Math.min(800, Math.round(d.origX + dx)))
        let nextY = Math.max(-600, Math.min(600, Math.round(d.origY + dy)))
        const halfDiff = Math.round((cur.imgH - d.textActualH) / 2)

        let vCenter = false
        let hCenter = false
        let hTop = false
        let hBottom = false

        if (allowSnap) {
          if (Math.abs(nextX) <= 10) {
            nextX = 0
            vCenter = true
          }
          if (Math.abs(nextY - cur.textY) <= 10) {
            nextY = cur.textY
            hCenter = true
          } else if (Math.abs(nextY - (cur.textY + halfDiff)) <= 10) {
            nextY = cur.textY + halfDiff
            hTop = true
          } else if (Math.abs(nextY - (cur.textY - halfDiff)) <= 10) {
            nextY = cur.textY - halfDiff
            hBottom = true
          }
        }

        imgBlockRef.current.style.transform = `translate3d(${nextX}px, ${nextY}px, 0)`
        setGuideVisibility({ vCenter, hCenter, hTop, hBottom, guideY: nextY })
        d.lastPatch = { imgX: nextX, imgY: nextY }
        if (imgHudRef.current) {
          imgHudRef.current.textContent = `X:${nextX} Y:${nextY} · ${cur.imgW}×${cur.imgH}`
        }
      } else if (
        (d.type === "imgResizeCorner" ||
          d.type === "imgResizeRight" ||
          d.type === "imgResizeBottom") &&
        imgBlockRef.current
      ) {
        let nextW = d.origW
        let nextH = d.origH

        if (d.type === "imgResizeRight") {
          nextW = Math.max(180, Math.min(1100, Math.round(d.origW + dx)))
          if (aspectLocked || ptr.shiftKey) {
            nextH = Math.max(
              180,
              Math.min(1100, Math.round(nextW * (d.origH / Math.max(1, d.origW))))
            )
          }
        } else if (d.type === "imgResizeBottom") {
          nextH = Math.max(180, Math.min(1100, Math.round(d.origH + dy)))
          if (aspectLocked || ptr.shiftKey) {
            nextW = Math.max(
              180,
              Math.min(1100, Math.round(nextH * (d.origW / Math.max(1, d.origH))))
            )
          }
        } else {
          nextW = Math.max(180, Math.min(1100, Math.round(d.origW + dx)))
          nextH =
            aspectLocked || ptr.shiftKey
              ? Math.max(
                  180,
                  Math.min(1100, Math.round(nextW * (d.origH / Math.max(1, d.origW))))
                )
              : Math.max(180, Math.min(1100, Math.round(d.origH + dy)))
        }

        imgBlockRef.current.style.width = `${nextW}px`
        imgBlockRef.current.style.height = `${nextH}px`
        d.lastPatch = { imgW: nextW, imgH: nextH }
        if (imgHudRef.current) {
          imgHudRef.current.textContent = `X:${cur.imgX} Y:${cur.imgY} · ${nextW}×${nextH}`
        }
      }
    }

    const onMove = (e: PointerEvent) => {
      if (!dragState.current) return
      pendingPointerRef.current = {
        clientX: e.clientX,
        clientY: e.clientY,
        shiftKey: e.shiftKey,
      }
      if (rafIdRef.current === null) {
        rafIdRef.current = window.requestAnimationFrame(flushFrame)
      }
    }

    const onUp = () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current)
        rafIdRef.current = null
      }
      const d = dragState.current
      if (!d) return

      // Flush latest pointer position if one was queued
      if (pendingPointerRef.current) {
        flushFrame()
        pendingPointerRef.current = null
      }

      dragState.current = null
      document.body.style.userSelect = ""
      document.body.style.removeProperty("-webkit-user-select")
      setGuideVisibility({})

      if (textHudRef.current) textHudRef.current.style.display = "none"
      if (imgHudRef.current) imgHudRef.current.style.display = "none"

      if (Object.keys(d.lastPatch).length > 0) {
        const next = sanitizeAboutLayout({ ...layoutRef.current, ...d.lastPatch })
        const changed = JSON.stringify(next) !== d.snapshotBeforeDrag
        updateAboutLayout(d.lastPatch, changed)
      }
    }

    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", onUp)
    window.addEventListener("pointercancel", onUp)
    return () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current)
        rafIdRef.current = null
      }
      document.body.style.userSelect = ""
      document.body.style.removeProperty("-webkit-user-select")
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
      window.removeEventListener("pointercancel", onUp)
    }
  }, [isEditingAbout, snapEnabled, aspectLocked, setGuideVisibility, updateAboutLayout])

  return (
    <>
      {isDev && isEditingAbout && (
        <AboutCustomizerToolbar
          layout={aboutLayout}
          onChange={updateAboutLayout}
          onCommitSnapshot={commitSnapshot}
          onUndo={handleUndo}
          onRedo={handleRedo}
          canUndo={historyIndex > 0}
          canRedo={historyIndex < history.length - 1}
          snapEnabled={snapEnabled}
          onToggleSnap={() => setSnapEnabled((v) => !v)}
          aspectLocked={aspectLocked}
          onToggleAspectLock={() => setAspectLocked((v) => !v)}
          onUploadPhotoClick={() => fileInputRef.current?.click()}
          isUploadingPhoto={isUploadingPhoto}
          onSave={handleSaveToRepo}
          onPublish={handlePublishLive}
          onDiscard={handleDiscardChanges}
          onResetDefault={handleResetDefault}
          onDone={() => void handleDoneEditing()}
          hasLegacyDraft={hasLegacyDraft}
          onImportLegacyDraft={handleImportLegacyDraft}
          saveStatus={saveStatus}
        />
      )}

      <motion.div
        key="about-content"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
        className="relative w-full pb-8"
      >
        <div
          ref={stageRef}
          style={{
            gap: `${aboutLayout.gap}px`,
            ["--about-pr" as string]: `${aboutLayout.containerPr}px`,
          }}
          className={`relative w-full flex flex-col pr-0 md:pr-[var(--about-pr)] ${
            aboutLayout.order === "image-first" ? "md:flex-row-reverse" : "md:flex-row"
          } ${
            aboutLayout.verticalAlign === "start"
              ? "md:items-start"
              : aboutLayout.verticalAlign === "end"
                ? "md:items-end"
                : "md:items-center"
          } ${
            aboutLayout.layoutMode === "grouped"
              ? "md:justify-start"
              : aboutLayout.layoutMode === "centered"
                ? "md:justify-center"
                : "md:justify-between"
          }`}
        >
          {/* Live Snapping Guidelines (hidden via display:none until snapped) */}
          {isEditingAbout && (
            <div className="pointer-events-none absolute inset-0 z-30">
              <div className="absolute inset-y-0 left-1/2 w-px border-l border-dashed border-black/15 dark:border-white/15" />

              <div
                ref={guideVLeftRef}
                style={{ display: "none" }}
                className="absolute inset-y-0 left-0 w-[1.5px] bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
              />
              <div
                ref={guideVCenterRef}
                style={{ display: "none" }}
                className="absolute inset-y-0 left-1/2 w-[1.5px] bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
              />
              <div
                ref={guideHCenterRef}
                style={{ display: "none" }}
                className="absolute inset-x-0 top-1/2 h-[1.5px] bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
              />
              <div
                ref={guideHTopRef}
                style={{ display: "none" }}
                className="absolute inset-x-0 top-0 h-[1.5px] bg-fuchsia-400 shadow-[0_0_8px_rgba(232,121,249,0.8)]"
              />
              <div
                ref={guideHBottomRef}
                style={{ display: "none" }}
                className="absolute inset-x-0 bottom-0 h-[1.5px] bg-fuchsia-400 shadow-[0_0_8px_rgba(232,121,249,0.8)]"
              />
            </div>
          )}

          {/* Bio Block (Zero-Shift WYSIWYG) */}
          <div
            ref={textBlockRef}
            onPointerDown={() => {
              if (isEditingAbout) setSelectedBlock("text")
            }}
            style={{
              transform: `translate3d(${aboutLayout.textX}px, ${aboutLayout.textY}px, 0)`,
              width: `${aboutLayout.textW}px`,
              maxWidth: "100%",
              minHeight: aboutLayout.textH > 0 ? `${aboutLayout.textH}px` : undefined,
            }}
            className="relative shrink-0 flex flex-col justify-center space-y-6"
          >
            {isEditingAbout && (
              <div
                className={`pointer-events-none absolute -inset-3 z-20 rounded-2xl border-2 border-dashed ${
                  selectedBlock === "text"
                    ? "border-cyan-400/80 bg-cyan-400/[0.03]"
                    : "border-black/25 dark:border-white/30"
                }`}
              >
                <button
                  type="button"
                  aria-label="Drag text block"
                  onPointerDown={(e) => {
                    e.stopPropagation()
                    beginDrag("text", e)
                  }}
                  style={{ WebkitUserSelect: "none", userSelect: "none", touchAction: "none" }}
                  className="pointer-events-auto absolute -top-9 left-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black text-white dark:bg-white dark:text-black text-[10px] font-mono uppercase tracking-wider shadow-lg cursor-grab active:cursor-grabbing"
                >
                  ⋮⋮ Drag Text
                </button>

                <div
                  ref={textHudRef}
                  style={{ display: "none" }}
                  className="absolute -top-9 right-0 px-2.5 py-1 rounded-full bg-zinc-950/90 text-cyan-200 border border-cyan-400/40 text-[10px] font-mono"
                />

                {/* Right-Edge Width Resize Strip */}
                <div
                  onPointerDown={(e) => {
                    e.stopPropagation()
                    beginDrag("textWidth", e)
                  }}
                  title="Drag edge to resize text width"
                  style={{ touchAction: "none" }}
                  className="pointer-events-auto absolute top-4 bottom-4 -right-2.5 w-4 cursor-ew-resize flex items-center justify-center"
                >
                  <span className="w-1 h-9 rounded-full bg-black/45 dark:bg-white/65" />
                </div>

                {/* Bottom-Right Corner Resize Handle */}
                <button
                  type="button"
                  aria-label="Resize text block"
                  onDoubleClick={(e) => {
                    e.stopPropagation()
                    updateAboutLayout({ textH: 0 }, true)
                  }}
                  onPointerDown={(e) => {
                    e.stopPropagation()
                    beginDrag("textCorner", e)
                  }}
                  style={{ touchAction: "none" }}
                  title="Drag corner to resize (double-click for auto height)"
                  className="pointer-events-auto absolute -bottom-3 -right-3 w-8 h-8 rounded-full bg-white text-black shadow-lg border border-black/20 flex items-center justify-center cursor-nwse-resize text-xs font-bold select-none"
                >
                  ⤡
                </button>
              </div>
            )}

            <InlineEditableText
              as="div"
              label="eyebrow"
              singleLine
              value={aboutLayout.eyebrow}
              isEditing={isEditingAbout}
              onChange={(val) => updateAboutLayout({ eyebrow: val })}
              onCommit={commitSnapshot}
              className="text-[11px] font-mono uppercase tracking-[0.28em] text-black/50 dark:text-white/55"
            />

            <InlineEditableText
              as="h4"
              label="heading"
              singleLine
              value={aboutLayout.heading}
              isEditing={isEditingAbout}
              onChange={(val) => updateAboutLayout({ heading: val })}
              onCommit={commitSnapshot}
              className="font-semibold uppercase tracking-wide leading-[1.08] text-black dark:text-white"
              style={{
                fontFamily: "var(--font-cinzel), serif",
                fontSize: `${aboutLayout.titleSize}px`,
              }}
            />

            <div
              className="space-y-4 leading-relaxed text-black/75 dark:text-white/75 font-medium"
              style={{ fontSize: `${aboutLayout.bodySize}px` }}
            >
              <InlineEditableText
                as="p"
                label="first paragraph"
                value={aboutLayout.p1}
                isEditing={isEditingAbout}
                onChange={(val) => updateAboutLayout({ p1: val })}
                onCommit={commitSnapshot}
              />
              <InlineEditableText
                as="p"
                label="second paragraph"
                value={aboutLayout.p2}
                isEditing={isEditingAbout}
                onChange={(val) => updateAboutLayout({ p2: val })}
                onCommit={commitSnapshot}
              />
            </div>

            <div className="pt-6 border-t border-black/10 dark:border-white/15 grid grid-cols-2 sm:grid-cols-3 gap-6">
              {[
                { lk: "meta1Label" as const, vk: "meta1Value" as const },
                { lk: "meta2Label" as const, vk: "meta2Value" as const },
                { lk: "meta3Label" as const, vk: "meta3Value" as const },
              ].map(({ lk, vk }) => (
                <div key={lk}>
                  <InlineEditableText
                    as="div"
                    label={lk}
                    singleLine
                    value={aboutLayout[lk]}
                    isEditing={isEditingAbout}
                    onChange={(val) => updateAboutLayout({ [lk]: val })}
                    onCommit={commitSnapshot}
                    className="text-[10px] font-mono uppercase tracking-[0.2em] text-black/45 dark:text-white/45 mb-1"
                  />
                  <InlineEditableText
                    as="div"
                    label={vk}
                    singleLine
                    value={aboutLayout[vk]}
                    isEditing={isEditingAbout}
                    onChange={(val) => updateAboutLayout({ [vk]: val })}
                    onCommit={commitSnapshot}
                    className="text-xs font-semibold uppercase tracking-wider text-black dark:text-white"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Editorial Portrait (explicit width & height on flex item so border + photo + handles stay 1:1) */}
          <div
            ref={imgBlockRef}
            className="shrink-0 relative"
            style={{
              width: `${aboutLayout.imgW}px`,
              maxWidth: "100%",
              height: `${aboutLayout.imgH}px`,
              transform: `translate3d(${aboutLayout.imgX}px, ${aboutLayout.imgY}px, 0)`,
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0]
                if (!file) return
                setIsUploadingPhoto(true)
                try {
                  const formData = new FormData()
                  formData.append("file", file)
                  const res = await fetch("/api/upload-about-image", {
                    method: "POST",
                    body: formData,
                  })
                  if (res.ok) {
                    const data = await res.json()
                    if (data.url) {
                      updateAboutLayout({ imgSrc: data.url }, true)
                    }
                  }
                } finally {
                  setIsUploadingPhoto(false)
                  e.target.value = ""
                }
              }}
            />

            <div
              onPointerDown={(e) => {
                if (!isEditingAbout) return
                beginDrag("img", e)
              }}
              style={{
                borderRadius: `${aboutLayout.imgRadius}px`,
                touchAction: isEditingAbout ? "none" : undefined,
              }}
              className={`relative w-full h-full overflow-hidden select-none ${
                isEditingAbout ? "cursor-grab active:cursor-grabbing" : ""
              } ${
                aboutLayout.imgBorder === "none"
                  ? "border-0"
                  : aboutLayout.imgBorder === "bold"
                    ? "border-4 border-black dark:border-white shadow-2xl"
                    : aboutLayout.imgBorder === "frame"
                      ? "p-3 bg-white/75 dark:bg-white/10 backdrop-blur-md border border-black/15 dark:border-white/20 shadow-2xl"
                      : "border border-black/10 dark:border-white/15 shadow-2xl"
              }`}
            >
              <div
                className="relative w-full h-full overflow-hidden"
                style={{
                  borderRadius:
                    aboutLayout.imgBorder === "frame"
                      ? `${Math.max(0, aboutLayout.imgRadius - 6)}px`
                      : undefined,
                }}
              >
                <img
                  src={aboutLayout.imgSrc}
                  alt="Yvano Antonio"
                  style={{
                    objectPosition: `${aboutLayout.imgPosX}% ${aboutLayout.imgPosY}%`,
                    transform:
                      aboutLayout.imgScale !== 1
                        ? `scale(${aboutLayout.imgScale})`
                        : undefined,
                  }}
                  className={`w-full h-full pointer-events-none ${
                    aboutLayout.imgFit === "contain" ? "object-contain" : "object-cover"
                  }`}
                />
              </div>
            </div>

            {isEditingAbout && (
              <div
                style={{ borderRadius: `${aboutLayout.imgRadius + 4}px` }}
                className={`pointer-events-none absolute -inset-1.5 z-20 border-2 border-dashed ${
                  selectedBlock === "img"
                    ? "border-cyan-400/90"
                    : "border-black/40 dark:border-white/50"
                }`}
              >
                <button
                  type="button"
                  aria-label="Drag photo block"
                  onPointerDown={(e) => {
                    e.stopPropagation()
                    beginDrag("img", e)
                  }}
                  style={{ WebkitUserSelect: "none", userSelect: "none", touchAction: "none" }}
                  className="pointer-events-auto absolute -top-9 left-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black text-white dark:bg-white dark:text-black text-[10px] font-mono uppercase tracking-wider shadow-lg cursor-grab active:cursor-grabbing"
                >
                  ⋮⋮ Drag Photo
                </button>

                <div
                  ref={imgHudRef}
                  style={{ display: "none" }}
                  className="absolute -top-9 right-0 px-2.5 py-1 rounded-full bg-zinc-950/90 text-cyan-200 border border-cyan-400/40 text-[10px] font-mono"
                />

                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation()
                    fileInputRef.current?.click()
                  }}
                  className="pointer-events-auto absolute top-4 left-4 px-3 py-1.5 rounded-full bg-black/80 text-white dark:bg-white/90 dark:text-black text-[10px] font-mono uppercase tracking-wider shadow-lg hover:opacity-90 cursor-pointer"
                >
                  {isUploadingPhoto ? "Saving..." : "Upload Photo"}
                </button>

                {/* Right-Edge Width Resize Strip */}
                <div
                  onPointerDown={(e) => {
                    e.stopPropagation()
                    beginDrag("imgResizeRight", e)
                  }}
                  title="Drag edge to resize width"
                  style={{ touchAction: "none" }}
                  className="pointer-events-auto absolute top-6 bottom-6 -right-2.5 w-4 cursor-ew-resize flex items-center justify-center"
                >
                  <span className="w-1 h-10 rounded-full bg-white/85 shadow border border-black/30" />
                </div>

                {/* Bottom-Edge Height Resize Strip */}
                <div
                  onPointerDown={(e) => {
                    e.stopPropagation()
                    beginDrag("imgResizeBottom", e)
                  }}
                  title="Drag edge to resize height"
                  style={{ touchAction: "none" }}
                  className="pointer-events-auto absolute left-6 right-6 -bottom-2.5 h-4 cursor-ns-resize flex items-center justify-center"
                >
                  <span className="h-1 w-10 rounded-full bg-white/85 shadow border border-black/30" />
                </div>

                {/* Corner Resize Handle */}
                <button
                  type="button"
                  aria-label="Resize photo"
                  onPointerDown={(e) => {
                    e.stopPropagation()
                    beginDrag("imgResizeCorner", e)
                  }}
                  style={{ touchAction: "none" }}
                  title="Drag corner to resize (hold Shift to lock aspect ratio)"
                  className="pointer-events-auto absolute -bottom-3 -right-3 w-8 h-8 rounded-full bg-white text-black shadow-lg border border-black/20 flex items-center justify-center cursor-nwse-resize text-xs font-bold select-none"
                >
                  ⤡
                </button>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </>
  )
}
