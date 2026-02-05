"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Lock, Star, CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface LevelCardProps {
  level: number
  title: string
  description: string
  progress: number
  totalModules: number
  completedModules: number
  isLocked: boolean
  isCompleted: boolean
  minQuizScore?: number
  requiredAttention?: number
}

export function LevelCard({
  level,
  title,
  description,
  progress,
  totalModules,
  completedModules,
  isLocked,
  isCompleted,
  minQuizScore,
  requiredAttention,
}: LevelCardProps) {
  return (
    <Card
      className={cn(
        "hover-zoom transition-all duration-300",
        isLocked && "opacity-60",
        isCompleted && "border-primary bg-primary/5",
      )}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "flex items-center justify-center w-12 h-12 rounded-full font-bold text-lg",
                isCompleted
                  ? "bg-primary text-primary-foreground"
                  : isLocked
                    ? "bg-muted text-muted-foreground"
                    : "bg-accent text-accent-foreground",
              )}
            >
              {isLocked ? <Lock className="h-5 w-5" /> : isCompleted ? <CheckCircle className="h-5 w-5" /> : level}
            </div>
            <div>
              <h3 className="font-semibold text-lg">{title}</h3>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
          </div>

          {isCompleted && (
            <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
              <Star className="h-3 w-3 mr-1 fill-current" />
              Completed
            </Badge>
          )}
        </div>

        {!isLocked && (
          <>
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium">
                  {completedModules}/{totalModules} modules
                </span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            {!isCompleted && (minQuizScore || requiredAttention) && (
              <div className="flex flex-wrap gap-2 mb-4">
                {minQuizScore && (
                  <Badge variant="outline" className="text-xs">
                    Min. Quiz Score: {minQuizScore}%
                  </Badge>
                )}
                {requiredAttention && (
                  <Badge variant="outline" className="text-xs">
                    Min. Attention: {requiredAttention}%
                  </Badge>
                )}
              </div>
            )}

            <Button className="w-full" variant={isCompleted ? "outline" : "default"} disabled={isLocked}>
              {isCompleted ? "Review Level" : "Continue Learning"}
            </Button>
          </>
        )}

        {isLocked && (
          <div className="mt-4 p-3 rounded-lg bg-muted/50 text-center">
            <p className="text-sm text-muted-foreground">Complete previous levels to unlock</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
