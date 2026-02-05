"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Clock, Target } from "lucide-react"
import { Progress } from "@/components/ui/progress"

interface RevisionCardProps {
  topic: string
  subject: string
  difficulty: "easy" | "medium" | "hard"
  estimatedTime: string
  masteryLevel: number
  recommendationReason: string
  learningSpeed: "fast" | "slow"
}

export function RevisionCard({
  topic,
  subject,
  difficulty,
  estimatedTime,
  masteryLevel,
  recommendationReason,
  learningSpeed,
}: RevisionCardProps) {
  const difficultyColors = {
    easy: "bg-green-100 text-green-700 dark:bg-green-950/20 dark:text-green-400",
    medium: "bg-amber-100 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400",
    hard: "bg-red-100 text-red-700 dark:bg-red-950/20 dark:text-red-400",
  }

  return (
    <Card className="hover-zoom transition-all">
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <CardTitle className="text-lg mb-2">{topic}</CardTitle>
            <p className="text-sm text-muted-foreground">{subject}</p>
          </div>
          <Badge className={difficultyColors[difficulty]}>{difficulty.toUpperCase()}</Badge>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="text-xs">
            <Clock className="h-3 w-3 mr-1" />
            {estimatedTime}
          </Badge>
          <Badge variant="outline" className="text-xs">
            <Target className="h-3 w-3 mr-1" />
            {learningSpeed === "fast" ? "Fast Track" : "Detailed"}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Mastery Level</span>
            <span className="font-semibold">{masteryLevel}%</span>
          </div>
          <Progress value={masteryLevel} className="h-2" />
        </div>

        <div className="p-3 rounded-lg bg-muted/50">
          <p className="text-xs text-muted-foreground leading-relaxed">{recommendationReason}</p>
        </div>

        <Button className="w-full gap-2">
          <BookOpen className="h-4 w-4" />
          Start Revision
        </Button>
      </CardContent>
    </Card>
  )
}
