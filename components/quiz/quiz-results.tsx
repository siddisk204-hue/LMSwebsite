"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Trophy, Clock, TrendingUp, Home, RotateCcw } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

interface QuizResultsProps {
  score: number
  totalQuestions: number
  averageTime: number
  learningSpeed: "Fast" | "Slow"
  correctAnswers: number
  onRetake?: () => void
}

export function QuizResults({
  score,
  totalQuestions,
  averageTime,
  learningSpeed,
  correctAnswers,
  onRetake,
}: QuizResultsProps) {
  const percentage = Math.round((correctAnswers / totalQuestions) * 100)
  const isPassing = percentage >= 70

  return (
    <Card className="w-full max-w-3xl smooth-fade-in shadow-lg">
      <CardHeader className="text-center space-y-4 pb-8">
        <div className="mx-auto w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
          <Trophy className={`h-10 w-10 ${isPassing ? "text-accent" : "text-primary"}`} />
        </div>
        <CardTitle className="text-3xl font-bold">Quiz Complete!</CardTitle>
        <p className="text-muted-foreground">Here's how you performed</p>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Score Display */}
        <div className="text-center space-y-3 p-6 rounded-lg bg-muted/50">
          <p className="text-sm font-medium text-muted-foreground">Your Score</p>
          <p className="text-5xl font-bold text-primary">{percentage}%</p>
          <p className="text-sm text-muted-foreground">
            {correctAnswers} out of {totalQuestions} questions correct
          </p>
          <Progress value={percentage} className="h-3 mt-4" />
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="border-2">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="rounded-full bg-accent/10 p-3">
                <Clock className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold">{averageTime.toFixed(1)}s</p>
                <p className="text-xs text-muted-foreground">Avg. Time</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="rounded-full bg-primary/10 p-3">
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{learningSpeed}</p>
                <p className="text-xs text-muted-foreground">Learning Speed</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Badge */}
        <div
          className={`p-4 rounded-lg border-2 ${
            isPassing
              ? "border-green-500 bg-green-50 dark:bg-green-950/20"
              : "border-amber-500 bg-amber-50 dark:bg-amber-950/20"
          }`}
        >
          <div className="flex items-center gap-3">
            <Badge className={isPassing ? "bg-green-600" : "bg-amber-600"}>
              {isPassing ? "PASSED" : "NEEDS IMPROVEMENT"}
            </Badge>
            <p className="text-sm">
              {isPassing
                ? "Great job! You've mastered this topic."
                : "Keep practicing! Review the material and try again."}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Link href="/dashboard/student" className="flex-1">
            <Button variant="outline" className="w-full h-12 gap-2 bg-transparent">
              <Home className="h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
          {onRetake && (
            <Button onClick={onRetake} className="flex-1 h-12 gap-2">
              <RotateCcw className="h-4 w-4" />
              Retake Quiz
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
