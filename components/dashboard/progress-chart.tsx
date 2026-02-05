"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

interface ProgressItem {
  subject: string
  progress: number
  color: string
}

const progressData: ProgressItem[] = [
  { subject: "Mathematics", progress: 75, color: "bg-primary" },
  { subject: "Physics", progress: 60, color: "bg-accent" },
  { subject: "Chemistry", progress: 85, color: "bg-chart-3" },
  { subject: "Computer Science", progress: 90, color: "bg-chart-4" },
]

export function ProgressChart() {
  return (
    <Card className="hover-zoom">
      <CardHeader>
        <CardTitle>Subject Progress</CardTitle>
        <CardDescription>Your learning progress across all subjects</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {progressData.map((item) => (
          <div key={item.subject} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{item.subject}</span>
              <span className="text-muted-foreground">{item.progress}%</span>
            </div>
            <Progress value={item.progress} className="h-2" />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
