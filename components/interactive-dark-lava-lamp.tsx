"use client"

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

interface DarkLavaLampProps {
  mode?: 'deep-neon' | 'midnight-subtle' | 'amber-ember' | 'soft-charcoal'
  intensity?: number
}

export function InteractiveDarkLavaLamp({
  mode = 'deep-neon',
  intensity = 1
}: DarkLavaLampProps) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 100, stiffness: 40, mass: 5 }
  const smoothMouseX = useSpring(mouseX, springConfig)
  const smoothMouseY = useSpring(mouseY, springConfig)

  const shiftX1 = useTransform(smoothMouseX, (v) => v * 0.12)
  const shiftY1 = useTransform(smoothMouseY, (v) => v * 0.12)

  const shiftX2 = useTransform(smoothMouseX, (v) => v * -0.09)
  const shiftY2 = useTransform(smoothMouseY, (v) => v * -0.09)

  const shiftX3 = useTransform(smoothMouseX, (v) => v * 0.07)
  const shiftY3 = useTransform(smoothMouseY, (v) => v * 0.07)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      mouseX.set(window.innerWidth / 2)
      mouseY.set(window.innerHeight / 2)

      const handleMouseMove = (e: MouseEvent) => {
        mouseX.set(e.clientX)
        mouseY.set(e.clientY)
      }
      window.addEventListener("mousemove", handleMouseMove)
      return () => window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [mouseX, mouseY])

  // Preset themes tailored for dark mode cinematic aesthetics
  const themes = {
    'deep-neon': {
      bg: 'bg-[#06070a]',
      blob1: 'bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.7)_0%,rgba(6,182,212,0.35)_40%,transparent_70%)]',
      blob2: 'bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.65)_0%,rgba(244,63,94,0.35)_40%,transparent_70%)]',
      blob3: 'bg-[radial-gradient(circle_at_center,rgba(217,70,239,0.5)_0%,rgba(99,102,241,0.3)_50%,transparent_70%)]',
      op1: 0.45 * intensity,
      op2: 0.4 * intensity,
      op3: 0.35 * intensity,
    },
    'midnight-subtle': {
      bg: 'bg-[#030407]',
      blob1: 'bg-[radial-gradient(circle_at_center,rgba(30,58,138,0.7)_0%,rgba(14,116,144,0.35)_40%,transparent_70%)]',
      blob2: 'bg-[radial-gradient(circle_at_center,rgba(88,28,135,0.6)_0%,rgba(67,56,202,0.3)_40%,transparent_70%)]',
      blob3: 'bg-[radial-gradient(circle_at_center,rgba(15,23,42,0.8)_0%,rgba(30,41,59,0.5)_50%,transparent_70%)]',
      op1: 0.4 * intensity,
      op2: 0.35 * intensity,
      op3: 0.3 * intensity,
    },
    'amber-ember': {
      bg: 'bg-[#070605]',
      blob1: 'bg-[radial-gradient(circle_at_center,rgba(234,88,12,0.6)_0%,rgba(225,29,72,0.35)_40%,transparent_70%)]',
      blob2: 'bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.55)_0%,rgba(180,83,9,0.35)_40%,transparent_70%)]',
      blob3: 'bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.5)_0%,rgba(220,38,38,0.3)_50%,transparent_70%)]',
      op1: 0.45 * intensity,
      op2: 0.4 * intensity,
      op3: 0.35 * intensity,
    },
    'soft-charcoal': {
      bg: 'bg-[#121318]',
      blob1: 'bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.32)_0%,rgba(56,189,248,0.16)_45%,transparent_72%)]',
      blob2: 'bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.28)_0%,rgba(148,163,184,0.15)_45%,transparent_72%)]',
      blob3: 'bg-[radial-gradient(circle_at_center,rgba(100,116,139,0.28)_0%,rgba(71,85,105,0.16)_50%,transparent_72%)]',
      op1: 0.42 * intensity,
      op2: 0.38 * intensity,
      op3: 0.35 * intensity,
    }
  }

  const activeTheme = themes[mode] || themes['deep-neon']

  return (
    <div className={`fixed inset-0 pointer-events-none z-0 overflow-hidden transition-colors duration-700 ${activeTheme.bg}`}>
      {/* Blob 1 - Top Left */}
      <motion.div
        style={{ x: shiftX1, y: shiftY1, willChange: 'transform' }}
        className="absolute inset-0 transition-opacity duration-500"
        animate={{ opacity: activeTheme.op1 }}
      >
        <motion.div
          className={`absolute -top-[10%] -left-[10%] w-[105vw] h-[105vw] md:w-[85vw] md:h-[85vw] rounded-full blur-[70px] md:blur-[130px] ${activeTheme.blob1}`}
          style={{ willChange: 'transform' }}
          animate={{
            scale: [1, 1.3, 1],
            x: ["0%", "30%", "0%"],
            y: ["0%", "20%", "0%"],
            rotate: [0, 90, 0]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Blob 2 - Bottom Right */}
      <motion.div
        style={{ x: shiftX2, y: shiftY2, willChange: 'transform' }}
        className="absolute inset-0 transition-opacity duration-500"
        animate={{ opacity: activeTheme.op2 }}
      >
        <motion.div
          className={`absolute -bottom-[10%] -right-[10%] w-[115vw] h-[115vw] md:w-[95vw] md:h-[95vw] rounded-full blur-[80px] md:blur-[150px] ${activeTheme.blob2}`}
          style={{ willChange: 'transform' }}
          animate={{
            scale: [1, 1.4, 1],
            x: ["0%", "-40%", "0%"],
            y: ["0%", "-30%", "0%"],
            rotate: [0, -90, 0]
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Blob 3 - Center */}
      <motion.div
        style={{ x: shiftX3, y: shiftY3, willChange: 'transform' }}
        className="absolute inset-0 transition-opacity duration-500"
        animate={{ opacity: activeTheme.op3 }}
      >
        <motion.div
          className={`absolute top-[10%] left-[10%] w-[125vw] h-[105vw] md:w-[105vw] md:h-[85vw] rounded-full blur-[90px] md:blur-[170px] ${activeTheme.blob3}`}
          style={{ willChange: 'transform' }}
          animate={{
            scale: [1, 1.2, 1.3, 1],
            x: ["0%", "25%", "-25%", "0%"],
            y: ["0%", "-25%", "25%", "0%"],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Subtle Film Grain / Vignette Overlay for rich cinematic dark mode */}
      <div className={`absolute inset-0 pointer-events-none ${mode === 'soft-charcoal' ? 'bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.32)_100%)]' : 'bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.65)_100%)]'}`} />
    </div>
  )
}
