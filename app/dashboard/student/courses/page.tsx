"use client"

import { useState, useMemo } from "react"
import { NavHeader } from "@/components/dashboard/nav-header"
import { CourseCard } from "@/components/courses/course-card"
import { CourseFilters } from "@/components/courses/course-filters"
import { LeaderboardMini } from "@/components/courses/leaderboard-mini"
import { getAllCourses, getStudentData } from "@/lib/mock-database"
import { useAuth } from "@/lib/auth-context"
import { Gamepad2, Flame, BookOpen } from "lucide-react"

export default function CoursesPage() {
  const { user } = useAuth()
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  const allCourses = getAllCourses()
  const studentData = user ? getStudentData(user.id) : null

  const filteredCourses = useMemo(() => {
    return allCourses.filter((course) => {
      const matchesCategory = selectedCategory === "all" || course.category === selectedCategory
      const matchesSearch =
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      return matchesCategory && matchesSearch
    })
  }, [allCourses, selectedCategory, searchQuery])

  const enrolledCourses = useMemo(() => {
    if (!studentData) return []
    return allCourses.filter((course) => studentData.enrolledCourses.includes(course.id))
  }, [allCourses, studentData])

  return (
    <div className="min-h-screen bg-background particles">
      <NavHeader />

      <main className="container px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
          {/* Main Content */}
          <div className="space-y-8">
            {/* Header */}
            <div className="space-y-2 smooth-fade-in">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/20 pulse-glow">
                  <Gamepad2 className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h1 className="text-4xl font-black neon-text-cyan">Quest Hub</h1>
                  <p className="text-muted-foreground">Choose your adventure and level up your skills</p>
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="slide-up">
              <CourseFilters
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
              />
            </div>

            {/* Enrolled Courses Section */}
            {enrolledCourses.length > 0 && (
              <div className="space-y-4 slide-up" style={{ animationDelay: "0.1s" }}>
                <div className="flex items-center gap-2">
                  <Flame className="h-5 w-5 text-accent" />
                  <h2 className="text-xl font-bold">Continue Your Quests</h2>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  {enrolledCourses.slice(0, 2).map((course) => (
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

            {/* All Courses */}
            <div className="space-y-4 slide-up" style={{ animationDelay: "0.2s" }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  <h2 className="text-xl font-bold">{selectedCategory === "all" ? "All Quests" : selectedCategory}</h2>
                </div>
                <span className="text-sm text-muted-foreground">{filteredCourses.length} quests available</span>
              </div>

              {filteredCourses.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredCourses.map((course) => (
                    <CourseCard
                      key={course.id}
                      course={course}
                      isEnrolled={studentData?.enrolledCourses.includes(course.id)}
                      progress={studentData?.courseProgress[course.id]?.progress || 0}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No quests found matching your search.</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6 slide-up" style={{ animationDelay: "0.3s" }}>
            <LeaderboardMini />
          </div>
        </div>
      </main>
    </div>
  )
}
