"use client"

import { NavHeader } from "@/components/dashboard/nav-header"
import { StatsCard } from "@/components/dashboard/stats-card"
import { ProgressChart } from "@/components/dashboard/progress-chart"
import { LearningSpeedIndicator } from "@/components/dashboard/learning-speed-indicator"
import { AttentionMonitor } from "@/components/dashboard/attention-monitor"
import { UpcomingActivities } from "@/components/dashboard/upcoming-activities"
import { CourseCard } from "@/components/courses/course-card"
import { BookOpen, Trophy, Target, TrendingUp, Gamepad2, Zap, Flame } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageSquare, BarChart3 } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { getStudentData, getEnrolledCourses } from "@/lib/mock-database"

export default function StudentDashboard() {
  const { user } = useAuth()
  const studentData = user ? getStudentData(user.id) : null
  const enrolledCourses = user ? getEnrolledCourses(user.id) : []

  return (
    <div className="min-h-screen bg-background particles">
      <NavHeader />

      <main className="container px-4 py-8">
        <div className="space-y-8">
          {/* Welcome Section */}
          <div className="space-y-2 smooth-fade-in">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-primary/20 pulse-glow">
                <Gamepad2 className="h-10 w-10 text-primary" />
              </div>
              <div>
                <h1 className="text-4xl font-black">
                  Welcome back, <span className="neon-text-cyan">{user?.name?.split(" ")[0] || "Player"}</span>!
                </h1>
                <p className="text-lg text-muted-foreground flex items-center gap-2">
                  {studentData?.rank || "Novice Learner"} • Level {studentData?.currentLevel || 1}
                  <span className="flex items-center gap-1 text-primary">
                    <Zap className="h-4 w-4" />
                    {studentData?.xp?.toLocaleString() || 0} XP
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 slide-up">
            <StatsCard
              title="Quests Active"
              value={enrolledCourses.length}
              description="Learning paths"
              icon={BookOpen}
              trend={{ value: 2, isPositive: true }}
            />
            <StatsCard
              title="Current Level"
              value={studentData?.currentLevel || 1}
              description={`${studentData?.currentStage || "beginner"} Stage`}
              icon={Trophy}
              trend={{ value: 8, isPositive: true }}
            />
            <StatsCard
              title="Quiz Score"
              value={`${studentData?.averageScore || 0}%`}
              description="Average performance"
              icon={Target}
              trend={{ value: 5, isPositive: true }}
            />
            <StatsCard
              title="Daily Streak"
              value={`${studentData?.streak || 0} days`}
              description="Keep it going!"
              icon={TrendingUp}
              trend={{ value: 12, isPositive: true }}
            />
          </div>

          {/* Quick Actions */}
          <div className="grid gap-4 sm:grid-cols-3 slide-up" style={{ animationDelay: "0.05s" }}>
            <Link href="/dashboard/student/courses">
              <Card className="hover-zoom cursor-pointer transition-all hover:border-primary/50 border-border/50 bg-card/30 backdrop-blur-sm group">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="rounded-xl bg-primary/20 p-3 group-hover:pulse-glow transition-all">
                    <Gamepad2 className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold">Quest Hub</p>
                    <p className="text-xs text-muted-foreground">Browse all quests</p>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/dashboard/student/ai-help">
              <Card className="hover-zoom cursor-pointer transition-all hover:border-accent/50 border-border/50 bg-card/30 backdrop-blur-sm group">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="rounded-xl bg-accent/20 p-3 group-hover:neon-glow-pink transition-all">
                    <MessageSquare className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-bold">AI Assistant</p>
                    <p className="text-xs text-muted-foreground">Get instant help</p>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/dashboard/student/progress">
              <Card className="hover-zoom cursor-pointer transition-all hover:border-chart-3/50 border-border/50 bg-card/30 backdrop-blur-sm group">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="rounded-xl bg-chart-3/20 p-3 transition-all">
                    <BarChart3 className="h-6 w-6 text-chart-3" />
                  </div>
                  <div>
                    <p className="font-bold">Progress Map</p>
                    <p className="text-xs text-muted-foreground">Track your journey</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>

          {/* Continue Learning Section */}
          {enrolledCourses.length > 0 && (
            <div className="space-y-4 slide-up" style={{ animationDelay: "0.1s" }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Flame className="h-5 w-5 text-accent" />
                  <h2 className="text-xl font-bold">Continue Your Quests</h2>
                </div>
                <Link href="/dashboard/student/courses">
                  <Button variant="ghost" className="text-primary hover:bg-primary/10">
                    View All
                  </Button>
                </Link>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {enrolledCourses.slice(0, 3).map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    isEnrolled
                    progress={studentData?.courseProgress[course.id]?.progress || 0}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Main Content Grid */}
          <div className="grid gap-6 lg:grid-cols-2 slide-up" style={{ animationDelay: "0.15s" }}>
            <ProgressChart />
            <UpcomingActivities />
          </div>

          {/* Performance Metrics */}
          <div className="grid gap-6 lg:grid-cols-2 slide-up" style={{ animationDelay: "0.2s" }}>
            <LearningSpeedIndicator />
            <AttentionMonitor />
          </div>
        </div>
      </main>
    </div>
  )
}
