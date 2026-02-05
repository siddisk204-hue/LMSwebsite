"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StageBadge } from "./stage-badge"
import { Badge } from "@/components/ui/badge"

interface ProgressionMapProps {
  currentStage: "beginner" | "intermediate" | "advanced"
  currentLevel: number
  totalLevelsInStage: number
}

export function ProgressionMap({ currentStage, currentLevel, totalLevelsInStage }: ProgressionMapProps) {
  return (
    <Card className="smooth-fade-in">
      <CardHeader>
        <CardTitle>Your Learning Journey</CardTitle>
        <CardDescription>Progress through stages by completing levels and maintaining performance</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* Stage Progression Visual */}
        <div className="relative">
          <div className="flex items-center justify-between px-8">
            <StageBadge stage="beginner" isUnlocked={true} isActive={true} isCurrent={currentStage === "beginner"} />

            <div className="flex-1 h-1 bg-muted mx-4 relative">
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-r from-green-500 to-blue-500 transition-all duration-1000",
                  currentStage === "beginner"
                    ? "w-1/2"
                    : currentStage === "intermediate"
                      ? "w-full"
                      : currentStage === "advanced"
                        ? "w-full"
                        : "w-0",
                )}
              />
            </div>

            <StageBadge
              stage="intermediate"
              isUnlocked={currentStage === "intermediate" || currentStage === "advanced"}
              isActive={true}
              isCurrent={currentStage === "intermediate"}
            />

            <div className="flex-1 h-1 bg-muted mx-4 relative">
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000",
                  currentStage === "advanced" ? "w-full" : currentStage === "intermediate" ? "w-1/2" : "w-0",
                )}
              />
            </div>

            <StageBadge
              stage="advanced"
              isUnlocked={currentStage === "advanced"}
              isActive={true}
              isCurrent={currentStage === "advanced"}
            />
          </div>
        </div>

        {/* Current Progress Stats */}
        <div className="grid grid-cols-3 gap-4 pt-4">
          <div className="text-center space-y-1">
            <p className="text-3xl font-bold text-primary">{currentLevel}</p>
            <p className="text-xs text-muted-foreground">Current Level</p>
          </div>
          <div className="text-center space-y-1">
            <p className="text-3xl font-bold text-accent">{totalLevelsInStage}</p>
            <p className="text-xs text-muted-foreground">Total Levels</p>
          </div>
          <div className="text-center space-y-1">
            <p className="text-3xl font-bold text-chart-3">{Math.round((currentLevel / totalLevelsInStage) * 100)}%</p>
            <p className="text-xs text-muted-foreground">Stage Progress</p>
          </div>
        </div>

        {/* Unlocking Info */}
        <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
          <div className="flex items-start gap-3">
            <Badge className="mt-0.5 bg-accent text-accent-foreground">Tip</Badge>
            <p className="text-sm text-muted-foreground leading-relaxed">
              To unlock the next stage, maintain a minimum quiz score of 70%, complete all 40-minute focus modules, and
              achieve at least 75% attention consistency.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
