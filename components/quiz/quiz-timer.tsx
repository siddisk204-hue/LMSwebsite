"use client"

import { useEffect, useState } from "react"
import { Clock } from "lucide-react"
import { cn } from "@/lib/utils"

interface QuizTimerProps {
  onTimeUp: (elapsedTime: number) => void
  isActive: boolean
}

export function QuizTimer({ onTimeUp, isActive }: QuizTimerProps) {
  const [elapsedTime, setElapsedTime] = useState(0)

  useEffect(() => {
    if (!isActive) return

    const interval = setInterval(() => {
      setElapsedTime((prev) => {
        const newTime = prev + 0.1
        return newTime
      })
    }, 100)

    return () => clearInterval(interval)
  }, [isActive])

  const getTimerColor = () => {
    if (elapsedTime <= 5) return "text-green-600"
    if (elapsedTime <= 10) return "text-accent"
    return "text-red-600"
  }

  const getTimerLabel = () => {
    if (elapsedTime <= 10) return "Fast Learner"
    return "Slow Learner"
  }

  return (
    <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
      <div className="flex items-center gap-2">
        <Clock className={cn("h-5 w-5 transition-colors", getTimerColor())} />
        <span className="text-sm font-medium text-muted-foreground">Response Time</span>
      </div>
      <div className="flex items-center gap-3">
        <span className={cn("text-2xl font-bold tabular-nums transition-colors", getTimerColor())}>
          {elapsedTime.toFixed(1)}s
        </span>
        {elapsedTime > 0 && (
          <span
            className={cn(
              "text-xs font-semibold px-2 py-1 rounded-full",
              elapsedTime <= 10 ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700",
            )}
          >
            {getTimerLabel()}
          </span>
        )}
      </div>
    </div>
  )
}
