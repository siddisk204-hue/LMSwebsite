"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { PlayCircle, FileText, HelpCircle, Lock, Check, Zap, ChevronRight } from "lucide-react"
import type { Lesson } from "@/lib/mock-database"

interface LessonSidebarProps {
  lessons: Lesson[]
  currentLessonId: string
  completedLessons: string[]
  onLessonSelect: (lessonId: string) => void
}

export function LessonSidebar({ lessons, currentLessonId, completedLessons, onLessonSelect }: LessonSidebarProps) {
  const getLessonIcon = (type: Lesson["type"]) => {
    switch (type) {
      case "video":
        return PlayCircle
      case "pdf":
        return FileText
      case "quiz":
        return HelpCircle
      default:
        return PlayCircle
    }
  }

  const getLessonTypeColor = (type: Lesson["type"]) => {
    switch (type) {
      case "video":
        return "text-primary"
      case "pdf":
        return "text-accent"
      case "quiz":
        return "text-chart-3"
      default:
        return "text-primary"
    }
  }

  return (
    <Card className="border-border/50 bg-card/30 backdrop-blur-sm h-fit sticky top-24">
      <CardHeader className="pb-3 border-b border-border/30">
        <CardTitle className="text-lg flex items-center justify-between">
          Quest Map
          <Badge variant="outline" className="text-xs">
            {completedLessons.length}/{lessons.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[500px]">
          <div className="p-3 space-y-2">
            {lessons.map((lesson, index) => {
              const Icon = getLessonIcon(lesson.type)
              const isCompleted = completedLessons.includes(lesson.id)
              const isCurrent = lesson.id === currentLessonId
              const isLocked =
                lesson.isLocked && !isCompleted && index > 0 && !completedLessons.includes(lessons[index - 1]?.id)

              return (
                <Button
                  key={lesson.id}
                  variant="ghost"
                  disabled={isLocked}
                  onClick={() => !isLocked && onLessonSelect(lesson.id)}
                  className={`w-full justify-start h-auto p-3 transition-all duration-300 ${
                    isCurrent
                      ? "bg-primary/20 border border-primary/50"
                      : isCompleted
                        ? "bg-chart-3/10 hover:bg-chart-3/20"
                        : isLocked
                          ? "opacity-50"
                          : "hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-start gap-3 w-full">
                    {/* Status Icon */}
                    <div
                      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        isCompleted
                          ? "bg-chart-3/20"
                          : isCurrent
                            ? "bg-primary/20 pulse-glow"
                            : isLocked
                              ? "bg-muted/50"
                              : "bg-muted/30"
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="h-4 w-4 text-chart-3" />
                      ) : isLocked ? (
                        <Lock className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Icon className={`h-4 w-4 ${getLessonTypeColor(lesson.type)}`} />
                      )}
                    </div>

                    {/* Lesson Info */}
                    <div className="flex-1 text-left min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">Lesson {index + 1}</span>
                        {isCurrent && (
                          <Badge className="text-[10px] h-4 bg-primary/20 text-primary border-0">Current</Badge>
                        )}
                      </div>
                      <p className={`text-sm font-medium truncate ${isLocked ? "text-muted-foreground" : ""}`}>
                        {lesson.title}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-muted-foreground">{lesson.duration}</span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <div className="flex items-center gap-1 text-xs text-primary">
                          <Zap className="h-3 w-3" />
                          <span>+{lesson.xpReward} XP</span>
                        </div>
                      </div>
                    </div>

                    {/* Arrow */}
                    {isCurrent && <ChevronRight className="h-4 w-4 text-primary flex-shrink-0" />}
                  </div>
                </Button>
              )
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
