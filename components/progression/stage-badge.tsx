"use client"

import { cn } from "@/lib/utils"
import { Lock, CheckCircle2, Play } from "lucide-react"

interface StageBadgeProps {
  stage: "beginner" | "intermediate" | "advanced"
  isUnlocked: boolean
  isActive: boolean
  isCurrent: boolean
}

export function StageBadge({ stage, isUnlocked, isActive, isCurrent }: StageBadgeProps) {
  const stageColors = {
    beginner: {
      bg: "from-green-500 to-emerald-600",
      text: "text-green-600",
      ring: "ring-green-500/20",
    },
    intermediate: {
      bg: "from-blue-500 to-indigo-600",
      text: "text-blue-600",
      ring: "ring-blue-500/20",
    },
    advanced: {
      bg: "from-purple-500 to-pink-600",
      text: "text-purple-600",
      ring: "ring-purple-500/20",
    },
  }

  const colors = stageColors[stage]

  return (
    <div
      className={cn(
        "relative flex items-center justify-center w-24 h-24 rounded-full transition-all duration-500",
        isUnlocked ? `bg-gradient-to-br ${colors.bg}` : "bg-muted",
        isCurrent && `ring-8 ${colors.ring} scale-110`,
        isActive && "hover-zoom",
      )}
    >
      {!isUnlocked && <Lock className="h-8 w-8 text-muted-foreground" />}
      {isUnlocked && !isCurrent && <CheckCircle2 className="h-8 w-8 text-white" />}
      {isCurrent && <Play className="h-8 w-8 text-white" />}

      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-center w-32">
        <p className={cn("text-sm font-semibold capitalize", isUnlocked ? colors.text : "text-muted-foreground")}>
          {stage}
        </p>
      </div>
    </div>
  )
}
