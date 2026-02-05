"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Eye, Clock, Target } from "lucide-react"
import { Progress } from "@/components/ui/progress"

export function AttentionMonitor() {
  const attentionScore = 82
  const focusTime = 35 // minutes
  const totalTime = 40

  return (
    <Card className="hover-zoom">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Eye className="h-5 w-5 text-chart-3" />
          Attention Tracking
        </CardTitle>
        <CardDescription>Your focus during learning sessions</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">Overall Attention Score</span>
            <span className="text-2xl font-bold text-chart-3">{attentionScore}%</span>
          </div>
          <Progress value={attentionScore} className="h-3" />
          <p className="text-xs text-muted-foreground">Excellent focus maintained throughout session</p>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="flex items-start gap-3">
            <div className="rounded-full bg-chart-3/10 p-2">
              <Clock className="h-4 w-4 text-chart-3" />
            </div>
            <div>
              <p className="text-sm font-medium">
                {focusTime}/{totalTime}min
              </p>
              <p className="text-xs text-muted-foreground">Active Time</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="rounded-full bg-primary/10 p-2">
              <Target className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium">5 sessions</p>
              <p className="text-xs text-muted-foreground">This Week</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
