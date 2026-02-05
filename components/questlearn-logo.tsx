"use client"

import { useEffect, useState } from "react"

export function QuestLearnLogo({
  className = "",
  size = "default",
}: { className?: string; size?: "small" | "default" | "large" }) {
  const [glowIntensity, setGlowIntensity] = useState(1)

  useEffect(() => {
    const interval = setInterval(() => {
      setGlowIntensity((prev) => (prev === 1 ? 1.2 : 1))
    }, 1500)
    return () => clearInterval(interval)
  }, [])

  const dimensions = {
    small: { width: 40, height: 40, text: "text-xl" },
    default: { width: 56, height: 56, text: "text-3xl" },
    large: { width: 80, height: 80, text: "text-5xl" },
  }

  const { width, height, text } = dimensions[size]

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div className="relative">
        {/* Glow effect behind logo */}
        <div
          className="absolute inset-0 blur-xl opacity-60 transition-opacity duration-1000"
          style={{
            background: "linear-gradient(135deg, oklch(0.75 0.18 195), oklch(0.7 0.2 320))",
            transform: `scale(${glowIntensity})`,
            borderRadius: "50%",
          }}
        />
        <svg
          width={width}
          height={height}
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10 drop-shadow-2xl"
        >
          {/* Outer hexagon with gradient */}
          <defs>
            <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00f0ff" />
              <stop offset="50%" stopColor="#ff00ff" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
            <linearGradient id="innerGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#ff00ff" stopOpacity="0.8" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background hexagon */}
          <path
            d="M40 5L70 22.5V57.5L40 75L10 57.5V22.5L40 5Z"
            fill="url(#neonGradient)"
            fillOpacity="0.15"
            stroke="url(#neonGradient)"
            strokeWidth="2"
            filter="url(#glow)"
          />

          {/* Inner shield/quest marker */}
          <path
            d="M40 15L58 26V54L40 65L22 54V26L40 15Z"
            fill="oklch(0.18 0.025 270)"
            stroke="url(#innerGlow)"
            strokeWidth="2"
          />

          {/* Q letter stylized as quest marker */}
          <path
            d="M40 25C33.37 25 28 30.37 28 37C28 43.63 33.37 49 40 49C43.5 49 46.65 47.55 48.85 45.2L52 48L55 45L51.5 41.5C51.82 40.05 52 38.55 52 37C52 30.37 46.63 25 40 25ZM40 31C43.31 31 46 33.69 46 37C46 40.31 43.31 43 40 43C36.69 43 34 40.31 34 37C34 33.69 36.69 31 40 31Z"
            fill="url(#neonGradient)"
            filter="url(#glow)"
          />

          {/* Decorative corner accents */}
          <circle cx="40" cy="10" r="3" fill="#00f0ff" filter="url(#glow)" />
          <circle cx="65" cy="25" r="2" fill="#ff00ff" filter="url(#glow)" />
          <circle cx="65" cy="55" r="2" fill="#8b5cf6" filter="url(#glow)" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span
          className={`font-black tracking-tight ${text} bg-gradient-to-r from-primary via-accent to-chart-5 bg-clip-text text-transparent`}
        >
          QuestLearn
        </span>
        <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Level Up Your Mind</span>
      </div>
    </div>
  )
}
