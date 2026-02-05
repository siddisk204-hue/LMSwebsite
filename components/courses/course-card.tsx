"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Clock, Users, Zap, PlayCircle } from "lucide-react"
import type { Course } from "@/lib/mock-database"

interface CourseCardProps {
  course: Course
  isEnrolled?: boolean
  progress?: number
}

export function CourseCard({ course, isEnrolled = false, progress = 0 }: CourseCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const difficultyColors = {
    Beginner: "bg-chart-3/20 text-chart-3 border-chart-3/50",
    Intermediate: "bg-chart-4/20 text-chart-4 border-chart-4/50",
    Advanced: "bg-accent/20 text-accent border-accent/50",
  }

  return (
    <Link href={`/dashboard/student/courses/${course.id}`}>
      <Card
        className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-500 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Animated border glow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.75 0.18 195 / 0.1), oklch(0.7 0.2 320 / 0.1), oklch(0.65 0.22 280 / 0.1))",
          }}
        />

        {/* Course Image */}
        <div className="relative h-44 overflow-hidden">
          <Image
            src={course.thumbnail || "/placeholder.svg"}
            alt={course.title}
            fill
            className={`object-cover transition-transform duration-700 ${isHovered ? "scale-110" : "scale-100"}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />

          {/* XP Badge */}
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-background/80 backdrop-blur-sm border border-primary/30">
            <Zap className="h-3 w-3 text-primary" />
            <span className="text-xs font-bold text-primary">+{course.xpReward} XP</span>
          </div>

          {/* Difficulty Badge */}
          <Badge className={`absolute top-3 left-3 border ${difficultyColors[course.difficulty]}`}>
            {course.difficulty}
          </Badge>

          {/* Play Button Overlay */}
          <div
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`}
          >
            <div className="rounded-full bg-primary/90 p-4 shadow-lg shadow-primary/50 pulse-glow">
              <PlayCircle className="h-8 w-8 text-primary-foreground" />
            </div>
          </div>
        </div>

        <CardContent className="relative p-5 space-y-4">
          {/* Category */}
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="text-xs border-muted-foreground/30">
              {course.category}
            </Badge>
            <div className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-chart-4 text-chart-4" />
              <span className="text-sm font-medium">{course.rating}</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-bold text-lg leading-tight line-clamp-2 group-hover:text-primary transition-colors">
            {course.title}
          </h3>

          {/* Instructor */}
          <p className="text-sm text-muted-foreground">{course.instructor}</p>

          {/* Stats */}
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              <span>{course.duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              <span>{course.studentsEnrolled.toLocaleString()}</span>
            </div>
          </div>

          {/* Progress bar for enrolled courses */}
          {isEnrolled && (
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Progress</span>
                <span className="text-primary font-medium">{progress}%</span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full xp-bar rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Action Button */}
          <Button
            className={`w-full transition-all duration-300 ${
              isEnrolled
                ? "bg-primary/20 text-primary border border-primary/50 hover:bg-primary hover:text-primary-foreground"
                : "bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/30"
            }`}
          >
            {isEnrolled ? "Continue Quest" : "Start Quest"}
          </Button>
        </CardContent>
      </Card>
    </Link>
  )
}
