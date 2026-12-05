"use client"

import { usePathname } from "next/navigation"
import { InteractiveLavaLamp } from "@/components/interactive-lava-lamp"
import { InteractiveDarkLavaLamp } from "@/components/interactive-dark-lava-lamp"
import { useTheme } from "@/components/theme-provider"

export function GlobalBackgroundWrapper() {
  const pathname = usePathname()
  const { theme } = useTheme()

  // On the test page, suppress the global background
  // so the test page can render its own isolated dark mode background
  if (pathname === "/about-test" || pathname.startsWith("/about-test/")) {
    return null
  }

  if (theme === "dark") {
    return (
      <>
        <InteractiveDarkLavaLamp mode="soft-charcoal" intensity={0.85} />
        <div className="fixed inset-0 bg-zinc-950/20 backdrop-blur-[60px] pointer-events-none z-[0]" />
      </>
    )
  }

  return (
    <>
      {/* Dynamic Liquid Glass Background Elements */}
      <InteractiveLavaLamp />

      {/* Global Glass Overlay */}
      <div className="fixed inset-0 bg-white/20 backdrop-blur-[60px] pointer-events-none z-[0] border-b border-white/40" />
    </>
  )
}
