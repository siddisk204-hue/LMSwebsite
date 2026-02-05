"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Gauge, Zap, TrendingUp } from "lucide-react"

export function LearningSpeedIndicator() {
  const speed = "Fast" // This would come from actual data
  const averageTime = 8.5 // seconds
  const speedScore = 85

  return (
    <Card className="hover-zoom">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-accent" />
          Learning Speed
        </CardTitle>
        <CardDescription>Your average response time in quizzes</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-center">
          <div className="relative w-32 h-32">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-muted"
                opacity="0.2"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray={`${speedScore * 2.51} 251`}
                strokeLinecap="round"
                className="text-accent transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <Gauge className="h-6 w-6 text-accent mb-1" />
              <span className="text-2xl font-bold">{speed}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1 text-center">
            <p className="text-2xl font-bold text-accent">{averageTime}s</p>
            <p className="text-xs text-muted-foreground">Avg. Response</p>
          </div>
          <div className="space-y-1 text-center">
            <p className="text-2xl font-bold text-primary">{speedScore}%</p>
            <p className="text-xs text-muted-foreground">Speed Score</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 dark:bg-green-950/20 p-3 rounded-lg">
          <TrendingUp className="h-4 w-4" />
          <span>15% faster than last week</span>
        </div>
      </CardContent>
    </Card>
  )
}
