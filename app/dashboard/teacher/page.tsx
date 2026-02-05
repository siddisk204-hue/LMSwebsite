"use client"

import { NavHeader } from "@/components/dashboard/nav-header"
import { StatsCard } from "@/components/dashboard/stats-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Users, Star, TrendingUp, Plus, FileText, BarChart3, Settings } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

export default function TeacherDashboard() {
  const { user, teacherData } = useAuth()

  return (
    <div className="min-h-screen bg-background">
      <NavHeader />

      <main className="container px-4 py-8">
        <div className="space-y-8">
          {/* Welcome Section */}
          <div className="flex items-center justify-between smooth-fade-in">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold text-balance">Welcome, {user?.name || "Professor"}!</h1>
              <p className="text-lg text-muted-foreground">Manage your courses and track student progress</p>
            </div>
            <Button className="hover-zoom">
              <Plus className="mr-2 h-4 w-4" />
              Create Course
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 slide-up">
            <StatsCard
              title="Total Courses"
              value={teacherData?.coursesCreated || 8}
              description="Active courses"
              icon={BookOpen}
              trend={{ value: 2, isPositive: true }}
            />
            <StatsCard
              title="Total Students"
              value={teacherData?.totalStudents || 245}
              description="Enrolled students"
              icon={Users}
              trend={{ value: 12, isPositive: true }}
            />
            <StatsCard
              title="Average Rating"
              value={`${teacherData?.averageRating || 4.8}/5`}
              description="From student reviews"
              icon={Star}
              trend={{ value: 0.2, isPositive: true }}
            />
            <StatsCard
              title="Completion Rate"
              value="78%"
              description="Course completion"
              icon={TrendingUp}
              trend={{ value: 5, isPositive: true }}
            />
          </div>

          {/* Quick Actions */}
          <div className="grid gap-4 sm:grid-cols-4 slide-up" style={{ animationDelay: "0.05s" }}>
            <Card className="hover-zoom cursor-pointer transition-all hover:border-primary">
              <CardContent className="p-6 flex flex-col items-center gap-3 text-center">
                <div className="rounded-full bg-primary/10 p-3">
                  <Plus className="h-6 w-6 text-primary" />
                </div>
                <p className="font-semibold">New Course</p>
              </CardContent>
            </Card>

            <Card className="hover-zoom cursor-pointer transition-all hover:border-primary">
              <CardContent className="p-6 flex flex-col items-center gap-3 text-center">
                <div className="rounded-full bg-accent/10 p-3">
                  <FileText className="h-6 w-6 text-accent" />
                </div>
                <p className="font-semibold">Create Quiz</p>
              </CardContent>
            </Card>

            <Card className="hover-zoom cursor-pointer transition-all hover:border-primary">
              <CardContent className="p-6 flex flex-col items-center gap-3 text-center">
                <div className="rounded-full bg-chart-3/10 p-3">
                  <BarChart3 className="h-6 w-6 text-chart-3" />
                </div>
                <p className="font-semibold">Analytics</p>
              </CardContent>
            </Card>

            <Card className="hover-zoom cursor-pointer transition-all hover:border-primary">
              <CardContent className="p-6 flex flex-col items-center gap-3 text-center">
                <div className="rounded-full bg-chart-4/10 p-3">
                  <Settings className="h-6 w-6 text-chart-4" />
                </div>
                <p className="font-semibold">Settings</p>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Grid */}
          <div className="grid gap-6 lg:grid-cols-2 slide-up" style={{ animationDelay: "0.1s" }}>
            {/* Recent Courses */}
            <Card>
              <CardHeader>
                <CardTitle>Your Courses</CardTitle>
                <CardDescription>Manage and monitor your active courses</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { name: "Introduction to Programming", students: 87, progress: 65 },
                  { name: "Advanced Data Structures", students: 45, progress: 42 },
                  { name: "Web Development Fundamentals", students: 62, progress: 78 },
                  { name: "Database Management", students: 51, progress: 55 },
                ].map((course, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="space-y-1">
                      <p className="font-medium">{course.name}</p>
                      <p className="text-sm text-muted-foreground">{course.students} students enrolled</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-primary">{course.progress}%</p>
                      <p className="text-xs text-muted-foreground">avg. progress</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Student Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest student submissions and progress</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { student: "John Smith", action: "Completed Quiz 5", course: "Intro to Programming", time: "2h ago" },
                  {
                    student: "Sarah Johnson",
                    action: "Submitted Assignment",
                    course: "Data Structures",
                    time: "3h ago",
                  },
                  { student: "Mike Davis", action: "Reached Level 7", course: "Web Development", time: "5h ago" },
                  {
                    student: "Emily Chen",
                    action: "Started New Module",
                    course: "Database Management",
                    time: "6h ago",
                  },
                ].map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-semibold text-primary">
                        {activity.student
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="font-medium">{activity.student}</p>
                      <p className="text-sm text-muted-foreground">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.course}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Performance Overview */}
          <Card className="slide-up" style={{ animationDelay: "0.2s" }}>
            <CardHeader>
              <CardTitle>Student Performance Overview</CardTitle>
              <CardDescription>Aggregate performance metrics across all courses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <div className="text-center p-4 rounded-lg bg-primary/5">
                  <p className="text-3xl font-bold text-primary">87%</p>
                  <p className="text-sm text-muted-foreground">Average Quiz Score</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-accent/5">
                  <p className="text-3xl font-bold text-accent">156</p>
                  <p className="text-sm text-muted-foreground">Quizzes Completed Today</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-chart-3/5">
                  <p className="text-3xl font-bold text-chart-3">92%</p>
                  <p className="text-sm text-muted-foreground">Attention Rate</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-chart-4/5">
                  <p className="text-3xl font-bold text-chart-4">4.2h</p>
                  <p className="text-sm text-muted-foreground">Avg. Study Time</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
