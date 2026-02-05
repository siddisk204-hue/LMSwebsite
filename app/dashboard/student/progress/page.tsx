"use client"

import { NavHeader } from "@/components/dashboard/nav-header"
import { ProgressionMap } from "@/components/progression/progression-map"
import { LevelCard } from "@/components/progression/level-card"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

const levels = [
  {
    level: 1,
    title: "Introduction to Basics",
    description: "Core fundamentals and concepts",
    progress: 100,
    totalModules: 8,
    completedModules: 8,
    isLocked: false,
    isCompleted: true,
  },
  {
    level: 2,
    title: "Building Foundations",
    description: "Essential skills and techniques",
    progress: 100,
    totalModules: 10,
    completedModules: 10,
    isLocked: false,
    isCompleted: true,
  },
  {
    level: 3,
    title: "Practical Applications",
    description: "Apply what you've learned",
    progress: 65,
    totalModules: 12,
    completedModules: 8,
    isLocked: false,
    isCompleted: false,
    minQuizScore: 70,
    requiredAttention: 75,
  },
  {
    level: 4,
    title: "Advanced Concepts",
    description: "Deeper understanding and mastery",
    progress: 0,
    totalModules: 15,
    completedModules: 0,
    isLocked: true,
    isCompleted: false,
    minQuizScore: 75,
    requiredAttention: 80,
  },
  {
    level: 5,
    title: "Expert Challenges",
    description: "Test your complete knowledge",
    progress: 0,
    totalModules: 20,
    completedModules: 0,
    isLocked: true,
    isCompleted: false,
    minQuizScore: 80,
    requiredAttention: 85,
  },
]

export default function ProgressPage() {
  return (
    <div className="min-h-screen bg-background">
      <NavHeader />

      <main className="container px-4 py-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between smooth-fade-in">
            <div className="space-y-2">
              <Link href="/dashboard/student">
                <Button variant="ghost" size="sm" className="gap-2 -ml-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Dashboard
                </Button>
              </Link>
              <h1 className="text-4xl font-bold text-balance">Learning Path Progress</h1>
              <p className="text-lg text-muted-foreground">Track your journey through stages and levels</p>
            </div>
          </div>

          {/* Progression Map */}
          <ProgressionMap currentStage="beginner" currentLevel={3} totalLevelsInStage={5} />

          {/* Levels Grid */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Beginner Stage Levels</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {levels.map((level) => (
                <LevelCard key={level.level} {...level} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
