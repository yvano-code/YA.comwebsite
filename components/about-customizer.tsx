"use client"

import React, { useEffect, useRef, useState, useCallback } from "react"
import { createPortal } from "react-dom"
import type {
  AboutImgBorder,
  AboutLayoutConfig,
  AboutLayoutMode,
  AboutVerticalAlign,
} from "@/lib/about-layout"

interface InlineEditableTextProps {
  as?: "div" | "h4" | "p" | "span"
  value: string
  isEditing: boolean
  onChange: (next: string) => void
  onCommit?: () => void
  className?: string
  style?: React.CSSProperties
  label: string
  singleLine?: boolean
}

/**
 * Renders identical typography and box geometry in both view and edit modes.
 * Only outline styling changes during inline editing so exiting edit mode produces zero layout shift.
 */
export function InlineEditableText({
  as = "div",
  value,
  isEditing,
  onChange,
  onCommit,
  className = "",
  style,
  label,
  singleLine = false,
}: InlineEditableTextProps) {
  const elRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = elRef.current
    if (!el) return
    if (document.activeElement !== el && el.textContent !== value) {
      el.textContent = value
    }
  }, [value, isEditing])

  const setRef = useCallback((node: HTMLElement | null) => {
    elRef.current = node
    if (node && document.activeElement !== node && node.textContent !== value) {
      node.textContent = value
    }
  }, [value])

  const Tag = as

  return (
    <Tag
      ref={setRef as React.Ref<never>}
      contentEditable={isEditing ? true : undefined}
      suppressContentEditableWarning={isEditing || undefined}
      aria-label={isEditing ? `Edit ${label}` : undefined}
      onPointerDown={(e) => {
        if (isEditing) e.stopPropagation()
      }}
      onInput={(e) => {
        onChange(e.currentTarget.textContent ?? "")
      }}
      onBlur={() => {
        onCommit?.()
      }}
      onKeyDown={(e) => {
        if (!isEditing) return
        if (
          e.key === "ArrowLeft" ||
          e.key === "ArrowRight" ||
          e.key === "ArrowUp" ||
          e.key === "ArrowDown"
        ) {
          e.stopPropagation()
        }
        if (singleLine && e.key === "Enter") {
          e.preventDefault()
          e.currentTarget.blur()
        } else if (e.key === "Escape") {
          e.preventDefault()
          e.currentTarget.blur()
        }
      }}
      onPaste={(e) => {
        if (!isEditing) return
        e.preventDefault()
        const plain = e.clipboardData.getData("text/plain")
        const sel = window.getSelection()
        if (!sel || sel.rangeCount === 0) return
        const range = sel.getRangeAt(0)
        range.deleteContents()
        const textNode = document.createTextNode(plain)
        range.insertNode(textNode)
        range.setStartAfter(textNode)
        range.collapse(true)
        sel.removeAllRanges()
        sel.addRange(range)
        onChange(e.currentTarget.textContent ?? "")
      }}
      style={style}
      className={`${className} ${
        isEditing
          ? "outline-none hover:outline hover:outline-1 hover:outline-dashed hover:outline-cyan-500/60 focus:outline focus:outline-2 focus:outline-cyan-400 rounded-[2px] cursor-text"
          : ""
      }`}
    >
      {value}
    </Tag>
  )
}

export type SaveStatusState =
  | { kind: "synced"; message: string }
  | { kind: "dirty"; message: string }
  | { kind: "saving"; message: string }
  | { kind: "publishing"; message: string }
  | { kind: "published"; message: string }
  | { kind: "error"; message: string }

interface AboutCustomizerToolbarProps {
  layout: AboutLayoutConfig
  onChange: (patch: Partial<AboutLayoutConfig>, commitHistory?: boolean) => void
  onCommitSnapshot: () => void
  onUndo: () => void
  onRedo: () => void
  canUndo: boolean
  canRedo: boolean
  snapEnabled: boolean
  onToggleSnap: () => void
  aspectLocked: boolean
  onToggleAspectLock: () => void
  onUploadPhotoClick: () => void
  isUploadingPhoto: boolean
  onSave: () => Promise<boolean>
  onPublish: () => Promise<void>
  onDiscard: () => void
  onResetDefault: () => void
  onDone: () => void
  hasLegacyDraft: boolean
  onImportLegacyDraft: () => void
  saveStatus: SaveStatusState
}

export function AboutCustomizerToolbar({
  layout,
  onChange,
  onCommitSnapshot,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  snapEnabled,
  onToggleSnap,
  aspectLocked,
  onToggleAspectLock,
  onUploadPhotoClick,
  isUploadingPhoto,
  onSave,
  onPublish,
  onDiscard,
  onResetDefault,
  onDone,
  hasLegacyDraft,
  onImportLegacyDraft,
  saveStatus,
}: AboutCustomizerToolbarProps) {
  const [mounted, setMounted] = useState(false)
  const [showInspector, setShowInspector] = useState(true)
  const [confirmReset, setConfirmReset] = useState(false)
  const [confirmPublish, setConfirmPublish] = useState(false)
  const [isDraggingDock, setIsDraggingDock] = useState(false)
  const [dockPos, setDockPos] = useState<{ left: number; top: number } | null>(null)
  const [liveMsg, setLiveMsg] = useState("")

  const dockRef = useRef<HTMLDivElement>(null)
  const handleRef = useRef<HTMLButtonElement>(null)
  const toolbarRef = useRef<HTMLDivElement>(null)
  const dragOffsetRef = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const clampAndSetDockPos = useCallback((left: number, top: number) => {
    const dock = dockRef.current
    const width = dock ? dock.offsetWidth : 780
    const height = dock ? dock.offsetHeight : 140
    const maxLeft = Math.max(8, window.innerWidth - width - 8)
    const maxTop = Math.max(8, window.innerHeight - height - 8)
    setDockPos({
      left: Math.round(Math.max(8, Math.min(left, maxLeft))),
      top: Math.round(Math.max(8, Math.min(top, maxTop))),
    })
  }, [])

  // Position toolbar near top-center initially and keep clamped on viewport resize
  useEffect(() => {
    if (!mounted) return
    const initTimer = window.requestAnimationFrame(() => {
      const dock = dockRef.current
      if (!dock) return
      const initialLeft = Math.round((window.innerWidth - dock.offsetWidth) / 2)
      clampAndSetDockPos(initialLeft, 20)
    })
    const onResize = () => {
      setDockPos((prev) => {
        if (!prev || !dockRef.current) return prev
        const maxLeft = Math.max(8, window.innerWidth - dockRef.current.offsetWidth - 8)
        const maxTop = Math.max(8, window.innerHeight - dockRef.current.offsetHeight - 8)
        return {
          left: Math.max(8, Math.min(prev.left, maxLeft)),
          top: Math.max(8, Math.min(prev.top, maxTop)),
        }
      })
    }
    window.addEventListener("resize", onResize)
    return () => {
      window.cancelAnimationFrame(initTimer)
      window.removeEventListener("resize", onResize)
    }
  }, [mounted, clampAndSetDockPos])

  // Roving tabindex fallback when native focusgroup is unavailable
  useEffect(() => {
    const bar = toolbarRef.current
    if (!bar || "focusGroup" in HTMLElement.prototype) return

    const getItems = () =>
      Array.from(bar.querySelectorAll<HTMLButtonElement>("button:not([data-skip-roving])"))

    const initItems = getItems()
    initItems.forEach((b, i) => {
      b.tabIndex = i === 0 ? 0 : -1
    })

    const onFocusIn = (e: FocusEvent) => {
      const items = getItems()
      const target = e.target as HTMLButtonElement
      if (!items.includes(target)) return
      items.forEach((b) => {
        b.tabIndex = b === target ? 0 : -1
      })
    }

    const onKeyDown = (e: KeyboardEvent) => {
      const items = getItems()
      const idx = items.indexOf(document.activeElement as HTMLButtonElement)
      if (idx === -1) return
      const rtl = getComputedStyle(bar).direction === "rtl"
      let nextIdx: number | null = null
      if (e.key === "ArrowRight") nextIdx = (idx + (rtl ? -1 : 1) + items.length) % items.length
      else if (e.key === "ArrowLeft") nextIdx = (idx + (rtl ? 1 : -1) + items.length) % items.length
      else if (e.key === "Home") nextIdx = 0
      else if (e.key === "End") nextIdx = items.length - 1

      if (nextIdx !== null) {
        e.preventDefault()
        items[nextIdx]?.focus()
      }
    }

    bar.addEventListener("focusin", onFocusIn)
    bar.addEventListener("keydown", onKeyDown)
    return () => {
      bar.removeEventListener("focusin", onFocusIn)
      bar.removeEventListener("keydown", onKeyDown)
    }
  }, [mounted])

  // Keyboard shortcuts (Cmd/Ctrl+Z, Cmd/Ctrl+Shift+Z, Cmd/Ctrl+S)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const isMod = e.metaKey || e.ctrlKey
      if (!isMod) return
      if (e.key.toLowerCase() === "z") {
        const active = document.activeElement as HTMLElement | null
        if (active?.isContentEditable) return
        e.preventDefault()
        if (e.shiftKey) onRedo()
        else onUndo()
      } else if (e.key.toLowerCase() === "s") {
        e.preventDefault()
        void onSave()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [onUndo, onRedo, onSave])

  useEffect(() => {
    if (saveStatus.message) {
      setLiveMsg(saveStatus.message)
    }
  }, [saveStatus.message])

  if (!mounted) return null

  const badgeTone =
    saveStatus.kind === "error"
      ? "bg-red-500/15 text-red-300 border-red-400/30"
      : saveStatus.kind === "dirty"
        ? "bg-amber-500/15 text-amber-200 border-amber-400/35"
        : saveStatus.kind === "published"
          ? "bg-emerald-500/20 text-emerald-200 border-emerald-400/40"
          : "bg-white/10 text-white/80 border-white/20"

  const dockContent = (
    <div
      ref={dockRef}
      style={
        dockPos
          ? { left: `${dockPos.left}px`, top: `${dockPos.top}px` }
          : { left: "50%", top: "20px", transform: "translateX(-50%)" }
      }
      className="fixed z-[9999] max-w-[calc(100vw-16px)] w-max rounded-2xl bg-zinc-950/95 text-white border border-white/20 backdrop-blur-md shadow-[0_24px_60px_rgba(0,0,0,0.55)] font-mono text-[11px]"
    >
      <p role="status" className="sr-only">
        {liveMsg}
      </p>

      {/* Primary Action Toolbar */}
      <div
        ref={toolbarRef}
        role="toolbar"
        aria-label="About layout editor"
        {...({ focusgroup: "toolbar wrap" } as Record<string, string>)}
        className="flex flex-wrap items-center gap-1.5 px-3 py-2 border-b border-white/10"
      >
        <button
          ref={handleRef}
          type="button"
          aria-label="Toolbar handle. Use arrow keys to move."
          title="Drag toolbar (or focus and use arrow keys)"
          onPointerDown={(e) => {
            if (e.button !== 0 || !dockRef.current) return
            const rect = dockRef.current.getBoundingClientRect()
            dragOffsetRef.current = {
              x: e.clientX - rect.left,
              y: e.clientY - rect.top,
            }
            setIsDraggingDock(true)
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerMove={(e) => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId) || !dragOffsetRef.current) return
            clampAndSetDockPos(
              e.clientX - dragOffsetRef.current.x,
              e.clientY - dragOffsetRef.current.y
            )
          }}
          onLostPointerCapture={() => {
            dragOffsetRef.current = null
            setIsDraggingDock(false)
          }}
          onKeyDown={(e) => {
            const step = e.shiftKey ? 45 : 15
            if (!dockRef.current) return
            const rect = dockRef.current.getBoundingClientRect()
            if (e.key === "ArrowLeft") {
              e.preventDefault()
              clampAndSetDockPos(rect.left - step, rect.top)
              setLiveMsg("Toolbar moved left")
            } else if (e.key === "ArrowRight") {
              e.preventDefault()
              clampAndSetDockPos(rect.left + step, rect.top)
              setLiveMsg("Toolbar moved right")
            } else if (e.key === "ArrowUp") {
              e.preventDefault()
              clampAndSetDockPos(rect.left, rect.top - step)
              setLiveMsg("Toolbar moved up")
            } else if (e.key === "ArrowDown") {
              e.preventDefault()
              clampAndSetDockPos(rect.left, rect.top + step)
              setLiveMsg("Toolbar moved down")
            }
          }}
          style={{
            WebkitUserSelect: "none",
            userSelect: "none",
            touchAction: "none",
          }}
          className={`px-2.5 py-1.5 rounded-lg bg-white text-black text-[10px] font-bold uppercase tracking-wider min-h-[28px] flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
            isDraggingDock ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          ⋮⋮ Move
        </button>

        <span role="separator" aria-orientation="vertical" className="w-px h-5 bg-white/15 mx-0.5" />

        {/* History */}
        <div role="group" aria-label="History" className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Undo"
            title="Undo (Cmd+Z)"
            aria-disabled={!canUndo}
            onClick={() => canUndo && onUndo()}
            className="px-2 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 aria-disabled:opacity-35 aria-disabled:cursor-not-allowed min-h-[28px] cursor-pointer"
          >
            ↶ Undo
          </button>
          <button
            type="button"
            aria-label="Redo"
            title="Redo (Cmd+Shift+Z)"
            aria-disabled={!canRedo}
            onClick={() => canRedo && onRedo()}
            className="px-2 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 aria-disabled:opacity-35 aria-disabled:cursor-not-allowed min-h-[28px] cursor-pointer"
          >
            ↷ Redo
          </button>
        </div>

        <span role="separator" aria-orientation="vertical" className="w-px h-5 bg-white/15 mx-0.5" />

        {/* Layout Mode */}
        <div role="group" aria-label="Layout alignment mode" className="flex items-center gap-1">
          {(["spread", "grouped", "centered"] as AboutLayoutMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={layout.layoutMode === mode}
              onClick={() => onChange({ layoutMode: mode }, true)}
              className="px-2 py-1.5 rounded-lg uppercase text-[10px] min-h-[28px] cursor-pointer transition-colors bg-white/5 hover:bg-white/15 aria-[pressed=true]:bg-white aria-[pressed=true]:text-black aria-[pressed=true]:font-bold"
            >
              {mode}
            </button>
          ))}
        </div>

        <span role="separator" aria-orientation="vertical" className="w-px h-5 bg-white/15 mx-0.5" />

        {/* Snapping + Swap + Inspector Toggle */}
        <div role="group" aria-label="Canvas aids" className="flex items-center gap-1">
          <button
            type="button"
            aria-pressed={snapEnabled}
            onClick={onToggleSnap}
            title="Toggle magnetic alignment guides (hold Shift while dragging to bypass)"
            className="px-2 py-1.5 rounded-lg uppercase text-[10px] min-h-[28px] cursor-pointer bg-white/5 hover:bg-white/15 aria-[pressed=true]:bg-cyan-400/25 aria-[pressed=true]:text-cyan-200 aria-[pressed=true]:border aria-[pressed=true]:border-cyan-400/50"
          >
            Snap
          </button>
          <button
            type="button"
            onClick={() =>
              onChange(
                { order: layout.order === "text-first" ? "image-first" : "text-first" },
                true
              )
            }
            title="Swap text and photo sides"
            className="px-2 py-1.5 rounded-lg uppercase text-[10px] min-h-[28px] cursor-pointer bg-white/10 hover:bg-white/20"
          >
            ⇄ Swap
          </button>
          <button
            type="button"
            aria-pressed={showInspector}
            onClick={() => setShowInspector((v) => !v)}
            className="px-2 py-1.5 rounded-lg uppercase text-[10px] min-h-[28px] cursor-pointer bg-white/10 hover:bg-white/20 aria-[pressed=true]:bg-white/20"
          >
            {showInspector ? "Hide Controls" : "Controls"}
          </button>
        </div>

        <span role="separator" aria-orientation="vertical" className="w-px h-5 bg-white/15 mx-0.5" />

        {/* Persistence Actions */}
        <div role="group" aria-label="Save and publish" className="flex items-center gap-1.5">
          <span className={`px-2 py-1 rounded-md border text-[10px] ${badgeTone}`}>
            {saveStatus.message}
          </span>

          {saveStatus.kind === "dirty" && (
            <button
              type="button"
              onClick={onDiscard}
              className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 uppercase text-[10px] min-h-[28px] cursor-pointer"
            >
              Discard
            </button>
          )}

          <button
            type="button"
            aria-disabled={saveStatus.kind === "saving" || saveStatus.kind === "publishing"}
            onClick={() => {
              if (saveStatus.kind !== "saving" && saveStatus.kind !== "publishing") {
                void onSave()
              }
            }}
            className="px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-black font-bold uppercase text-[10px] min-h-[28px] cursor-pointer aria-disabled:opacity-50"
          >
            {saveStatus.kind === "saving" ? "Saving..." : "Save"}
          </button>

          {confirmPublish ? (
            <div className="flex items-center gap-1 bg-emerald-950/90 border border-emerald-400/50 rounded-lg px-2 py-0.5">
              <span className="text-[10px] text-emerald-200">Push live?</span>
              <button
                type="button"
                onClick={() => {
                  setConfirmPublish(false)
                  void onPublish()
                }}
                className="px-2 py-1 rounded bg-emerald-400 text-black font-bold uppercase text-[10px] cursor-pointer"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmPublish(false)}
                className="px-1.5 py-1 rounded text-white/70 hover:text-white uppercase text-[10px] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              aria-disabled={saveStatus.kind === "publishing"}
              onClick={() => {
                if (saveStatus.kind !== "publishing") {
                  setConfirmPublish(true)
                }
              }}
              title="Commit saved layout & portrait and push to live site"
              className="px-3 py-1.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-black font-bold uppercase text-[10px] min-h-[28px] cursor-pointer aria-disabled:opacity-50"
            >
              {saveStatus.kind === "publishing" ? "Publishing..." : "Publish Live"}
            </button>
          )}

          <button
            type="button"
            onClick={onDone}
            className="px-3 py-1.5 rounded-lg bg-white text-black hover:bg-white/90 font-bold uppercase text-[10px] min-h-[28px] cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>

      {/* Property Inspector */}
      {showInspector && (
        <div
          role="region"
          aria-label="Layout and portrait controls"
          className="px-3.5 py-2.5 flex flex-wrap items-center gap-x-5 gap-y-2.5 max-w-[1040px]"
        >
          {/* Typography */}
          <label className="flex items-center gap-2">
            <span className="text-white/55 uppercase text-[10px]">Title {layout.titleSize}px</span>
            <input
              type="range"
              min={28}
              max={84}
              value={layout.titleSize}
              onChange={(e) => onChange({ titleSize: Number(e.target.value) })}
              onPointerUp={onCommitSnapshot}
              className="w-16 accent-white cursor-pointer"
            />
          </label>

          <label className="flex items-center gap-2">
            <span className="text-white/55 uppercase text-[10px]">Body {layout.bodySize}px</span>
            <input
              type="range"
              min={12}
              max={24}
              value={layout.bodySize}
              onChange={(e) => onChange({ bodySize: Number(e.target.value) })}
              onPointerUp={onCommitSnapshot}
              className="w-16 accent-white cursor-pointer"
            />
          </label>

          {/* Spacing & Align */}
          <label className="flex items-center gap-2">
            <span className="text-white/55 uppercase text-[10px]">Gap {layout.gap}px</span>
            <input
              type="range"
              min={16}
              max={180}
              value={layout.gap}
              onChange={(e) => onChange({ gap: Number(e.target.value) })}
              onPointerUp={onCommitSnapshot}
              className="w-16 accent-white cursor-pointer"
            />
          </label>

          <label className="flex items-center gap-2">
            <span className="text-white/55 uppercase text-[10px]">R-Pad {layout.containerPr}px</span>
            <input
              type="range"
              min={0}
              max={180}
              value={layout.containerPr}
              onChange={(e) => onChange({ containerPr: Number(e.target.value) })}
              onPointerUp={onCommitSnapshot}
              className="w-16 accent-white cursor-pointer"
            />
          </label>

          <div className="flex items-center gap-1">
            <span className="text-white/55 uppercase text-[10px] mr-1">V-Align</span>
            {(["start", "center", "end"] as AboutVerticalAlign[]).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={layout.verticalAlign === v}
                onClick={() => onChange({ verticalAlign: v }, true)}
                className="px-2 py-0.5 rounded uppercase text-[10px] cursor-pointer bg-white/5 hover:bg-white/15 aria-[pressed=true]:bg-white aria-[pressed=true]:text-black aria-[pressed=true]:font-bold"
              >
                {v === "start" ? "Top" : v === "center" ? "Mid" : "Bot"}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onChange({ textX: 0, textY: 0, imgX: 0, imgY: 0 }, true)}
            className="px-2 py-0.5 rounded border border-white/20 text-white/80 hover:bg-white/10 uppercase text-[10px] cursor-pointer"
          >
            Zero Offsets
          </button>

          <div className="w-full h-px bg-white/10" />

          {/* Photo Controls */}
          <button
            type="button"
            onClick={onUploadPhotoClick}
            className="px-2.5 py-1 rounded-md bg-white/15 hover:bg-white/25 text-white uppercase text-[10px] font-bold cursor-pointer"
          >
            {isUploadingPhoto ? "Uploading..." : "Upload Photo"}
          </button>

          <button
            type="button"
            onClick={() =>
              onChange({ imgFit: layout.imgFit === "cover" ? "contain" : "cover" }, true)
            }
            className="px-2 py-0.5 rounded border border-white/20 text-white/85 uppercase text-[10px] cursor-pointer"
          >
            Fit: {layout.imgFit}
          </button>

          <button
            type="button"
            aria-pressed={aspectLocked}
            onClick={onToggleAspectLock}
            className="px-2 py-0.5 rounded border border-white/20 uppercase text-[10px] cursor-pointer text-white/75 aria-[pressed=true]:bg-white aria-[pressed=true]:text-black aria-[pressed=true]:font-bold"
          >
            {aspectLocked ? "Ratio Locked" : "Free Resize"}
          </button>

          <label className="flex items-center gap-2">
            <span className="text-white/55 uppercase text-[10px]">
              Zoom {layout.imgScale.toFixed(2)}x
            </span>
            <input
              type="range"
              min={1}
              max={2}
              step={0.05}
              value={layout.imgScale}
              onChange={(e) => onChange({ imgScale: Number(e.target.value) })}
              onPointerUp={onCommitSnapshot}
              className="w-16 accent-white cursor-pointer"
            />
          </label>

          <label className="flex items-center gap-2">
            <span className="text-white/55 uppercase text-[10px]">Focus X</span>
            <input
              type="range"
              min={0}
              max={100}
              value={layout.imgPosX}
              onChange={(e) => onChange({ imgPosX: Number(e.target.value) })}
              onPointerUp={onCommitSnapshot}
              className="w-14 accent-white cursor-pointer"
            />
          </label>

          <label className="flex items-center gap-2">
            <span className="text-white/55 uppercase text-[10px]">Focus Y</span>
            <input
              type="range"
              min={0}
              max={100}
              value={layout.imgPosY}
              onChange={(e) => onChange({ imgPosY: Number(e.target.value) })}
              onPointerUp={onCommitSnapshot}
              className="w-14 accent-white cursor-pointer"
            />
          </label>

          <label className="flex items-center gap-2">
            <span className="text-white/55 uppercase text-[10px]">Corners {layout.imgRadius}px</span>
            <input
              type="range"
              min={0}
              max={64}
              value={layout.imgRadius}
              onChange={(e) => onChange({ imgRadius: Number(e.target.value) })}
              onPointerUp={onCommitSnapshot}
              className="w-16 accent-white cursor-pointer"
            />
          </label>

          <div className="flex items-center gap-1">
            <span className="text-white/55 uppercase text-[10px] mr-1">Border</span>
            {(["none", "subtle", "bold", "frame"] as AboutImgBorder[]).map((b) => (
              <button
                key={b}
                type="button"
                aria-pressed={layout.imgBorder === b}
                onClick={() => onChange({ imgBorder: b }, true)}
                className="px-2 py-0.5 rounded uppercase text-[10px] cursor-pointer bg-white/5 hover:bg-white/15 aria-[pressed=true]:bg-white aria-[pressed=true]:text-black aria-[pressed=true]:font-bold"
              >
                {b}
              </button>
            ))}
          </div>

          {hasLegacyDraft && (
            <button
              type="button"
              onClick={onImportLegacyDraft}
              className="px-2 py-0.5 rounded border border-amber-400/40 text-amber-200 hover:bg-amber-400/15 uppercase text-[10px] cursor-pointer"
            >
              Restore Old Draft
            </button>
          )}

          {confirmReset ? (
            <div className="flex items-center gap-1 ml-auto">
              <span className="text-[10px] text-red-300">Reset all?</span>
              <button
                type="button"
                onClick={() => {
                  setConfirmReset(false)
                  onResetDefault()
                }}
                className="px-2 py-0.5 rounded bg-red-500 text-white font-bold uppercase text-[10px] cursor-pointer"
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-1.5 py-0.5 rounded text-white/70 uppercase text-[10px] cursor-pointer"
              >
                No
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="ml-auto text-red-400 hover:text-red-300 uppercase text-[10px] font-bold cursor-pointer"
            >
              Reset Default
            </button>
          )}
        </div>
      )}
    </div>
  )

  return createPortal(dockContent, document.body)
}
