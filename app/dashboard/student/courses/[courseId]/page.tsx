"use client"

import { useState, useEffect, use } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { NavHeader } from "@/components/dashboard/nav-header"
import { VideoPlayer } from "@/components/courses/video-player"
import { PDFViewer } from "@/components/courses/pdf-viewer"
import { LessonSidebar } from "@/components/courses/lesson-sidebar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  getCourseById,
  getStudentData,
  enrollInCourse,
  completeLessonForStudent,
  type Course,
  type Lesson,
} from "@/lib/mock-database"
import { useAuth } from "@/lib/auth-context"
import { ArrowLeft, Star, Clock, Users, Zap, CheckCircle, Trophy, BookOpen, ChevronRight, Sparkles } from "lucide-react"

export default function CourseDetailPage({ params }: { params: Promise<{ courseId: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const { user } = useAuth()
  const [course, setCourse] = useState<Course | null>(null)
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null)
  const [completedLessons, setCompletedLessons] = useState<string[]>([])
  const [isEnrolled, setIsEnrolled] = useState(false)
  const [xpEarned, setXpEarned] = useState(0)
  const [showXpAnimation, setShowXpAnimation] = useState(false)

  useEffect(() => {
    const courseData = getCourseById(resolvedParams.courseId)
    if (courseData) {
      setCourse(courseData)
      setCurrentLesson(courseData.lessons[0] || null)

      if (user) {
        const studentData = getStudentData(user.id)
        if (studentData) {
          setIsEnrolled(studentData.enrolledCourses.includes(resolvedParams.courseId))
          const progress = studentData.courseProgress[resolvedParams.courseId]
          if (progress) {
            setCompletedLessons(progress.oddsompletedLessons)
            const current = courseData.lessons.find((l) => l.id === progress.oddsurrentLesson)
            if (current) setCurrentLesson(current)
          }
        }
      }
    }
  }, [resolvedParams.courseId, user])

  const handleEnroll = () => {
    if (user && course) {
      const success = enrollInCourse(user.id, course.id)
      if (success) {
        setIsEnrolled(true)
      }
    }
  }

  const handleLessonSelect = (lessonId: string) => {
    const lesson = course?.lessons.find((l) => l.id === lessonId)
    if (lesson) setCurrentLesson(lesson)
  }

  const handleCompleteLesson = () => {
    if (user && course && currentLesson) {
      const result = completeLessonForStudent(user.id, course.id, currentLesson.id)

      const advance = () => {
        const currentIndex = course.lessons.findIndex((l) => l.id === currentLesson.id)
        if (currentIndex < course.lessons.length - 1) {
          setCurrentLesson(course.lessons[currentIndex + 1])
        }
      }

      if (result.xpEarned > 0) {
        setXpEarned(result.xpEarned)
        setShowXpAnimation(true)
        setCompletedLessons((prev) => [...prev, currentLesson.id])

        setTimeout(() => {
          setShowXpAnimation(false)
          advance()
        }, 2000)
      } else {
        advance()
      }
    }
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading quest...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <NavHeader />

      {/* XP Animation Overlay */}
      {showXpAnimation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="text-center smooth-fade-in">
            <div className="relative">
              <Sparkles className="h-20 w-20 text-primary animate-pulse mx-auto" />
              <div className="absolute inset-0 blur-xl bg-primary/30 rounded-full" />
            </div>
            <h2 className="text-4xl font-black mt-6 neon-text-cyan">+{xpEarned} XP</h2>
            <p className="text-muted-foreground mt-2">Quest Progress Saved!</p>
          </div>
        </div>
      )}

      <main className="container px-4 py-6">
        {/* Back Button */}
        <Button variant="ghost" onClick={() => router.back()} className="mb-6 gap-2 hover:bg-primary/10">
          <ArrowLeft className="h-4 w-4" />
          Back to Quests
        </Button>

        {!isEnrolled ? (
          /* Course Overview (Not Enrolled) */
          <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
            {/* Main Content */}
            <div className="space-y-6">
              {/* Hero Section */}
              <div className="relative rounded-2xl overflow-hidden">
                <div className="aspect-video relative">
                  <Image
                    src={course.thumbnail || "/placeholder.svg"}
                    alt={course.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <Badge className="mb-4">{course.category}</Badge>
                  <h1 className="text-4xl font-black mb-4">{course.title}</h1>
                  <p className="text-muted-foreground max-w-2xl">{course.description}</p>
                </div>
              </div>

              {/* Course Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="border-border/50 bg-card/30">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-chart-4/20">
                      <Star className="h-5 w-5 text-chart-4" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{course.rating}</p>
                      <p className="text-xs text-muted-foreground">Rating</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-border/50 bg-card/30">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/20">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{course.duration}</p>
                      <p className="text-xs text-muted-foreground">Duration</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-border/50 bg-card/30">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-accent/20">
                      <Users className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{course.studentsEnrolled.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">Players</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-border/50 bg-card/30">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-chart-3/20">
                      <BookOpen className="h-5 w-5 text-chart-3" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{course.totalLessons}</p>
                      <p className="text-xs text-muted-foreground">Lessons</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Lessons Preview */}
              <Card className="border-border/50 bg-card/30">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Quest Chapters</h3>
                  <div className="space-y-3">
                    {course.lessons.map((lesson, index) => (
                      <div
                        key={lesson.id}
                        className="flex items-center gap-4 p-3 rounded-lg bg-muted/20 border border-border/30"
                      >
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                          <span className="font-bold text-primary">{index + 1}</span>
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{lesson.title}</p>
                          <p className="text-xs text-muted-foreground">{lesson.duration}</p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {lesson.type}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar - Enroll Card */}
            <div className="lg:sticky lg:top-24 h-fit">
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
                <div className="h-2 xp-bar" />
                <CardContent className="p-6 space-y-6">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 text-primary mb-2">
                      <Zap className="h-6 w-6" />
                      <span className="text-3xl font-black">+{course.xpReward} XP</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Complete this quest to earn XP</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Difficulty</span>
                      <Badge
                        className={
                          course.difficulty === "Beginner"
                            ? "bg-chart-3/20 text-chart-3"
                            : course.difficulty === "Intermediate"
                              ? "bg-chart-4/20 text-chart-4"
                              : "bg-accent/20 text-accent"
                        }
                      >
                        {course.difficulty}
                      </Badge>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Instructor</span>
                      <span className="font-medium">{course.instructor}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Lessons</span>
                      <span className="font-medium">{course.totalLessons} chapters</span>
                    </div>
                  </div>

                  <Button
                    onClick={handleEnroll}
                    className="w-full h-12 text-lg font-bold bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/30 transition-all"
                  >
                    <Trophy className="h-5 w-5 mr-2" />
                    Start Quest
                  </Button>

                  <p className="text-center text-xs text-muted-foreground">Free to play • Learn at your own pace</p>
                </CardContent>
              </Card>
            </div>
          </div>
        ) : (
          /* Course Learning View (Enrolled) */
          <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
            {/* Main Content */}
            <div className="space-y-6">
              {/* Current Lesson Header */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <span>{course.title}</span>
                    <ChevronRight className="h-4 w-4" />
                    <span className="text-primary">
                      Lesson {course.lessons.findIndex((l) => l.id === currentLesson?.id) + 1}
                    </span>
                  </div>
                  <h1 className="text-2xl font-bold">{currentLesson?.title}</h1>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  <span className="font-bold text-primary">+{currentLesson?.xpReward} XP</span>
                </div>
              </div>

              {/* Lesson Content */}
              {currentLesson?.type === "video" && currentLesson.content.videoUrl && (
                <VideoPlayer
                  videoUrl={currentLesson.content.videoUrl}
                  title={currentLesson.title}
                  onCompleted={handleCompleteLesson}
                />
              )}

              {currentLesson?.type === "pdf" && (
                <PDFViewer
                  pdfUrl={currentLesson.content.pdfUrl || ""}
                  title={currentLesson.title}
                  totalPages={currentLesson.content.pdfPages}
                />
              )}

              {currentLesson?.type === "quiz" && (
                <Card className="border-border/50 bg-card/50 p-8 text-center">
                  <Trophy className="h-16 w-16 text-chart-4 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">Quiz Time!</h3>
                  <p className="text-muted-foreground mb-6">Test your knowledge and earn bonus XP</p>
                  <Button
                    onClick={() => router.push("/dashboard/student/quiz")}
                    className="bg-gradient-to-r from-chart-4 to-accent"
                  >
                    Start Quiz
                  </Button>
                </Card>
              )}

              {/* Lesson Notes */}
              {currentLesson?.content.notes && (
                <Card className="border-border/50 bg-card/30">
                  <CardContent className="p-6">
                    <h3 className="font-bold mb-3 flex items-center gap-2">
                      <BookOpen className="h-5 w-5 text-primary" />
                      Lesson Notes
                    </h3>
                    <p className="text-muted-foreground">{currentLesson.content.notes}</p>
                  </CardContent>
                </Card>
              )}

              {/* Complete Lesson Button */}
              {currentLesson && !completedLessons.includes(currentLesson.id) && (
                <Button
                  onClick={handleCompleteLesson}
                  className="w-full h-14 text-lg font-bold bg-gradient-to-r from-chart-3 to-primary hover:shadow-lg hover:shadow-chart-3/30"
                >
                  <CheckCircle className="h-5 w-5 mr-2" />
                  Mark as Complete (+{currentLesson.xpReward} XP)
                </Button>
              )}

              {currentLesson && completedLessons.includes(currentLesson.id) && (
                <div className="flex items-center justify-center gap-2 p-4 rounded-lg bg-chart-3/10 border border-chart-3/30">
                  <CheckCircle className="h-5 w-5 text-chart-3" />
                  <span className="font-medium text-chart-3">Lesson Completed!</span>
                </div>
              )}
            </div>

            {/* Sidebar - Lesson List */}
            <LessonSidebar
              lessons={course.lessons}
              currentLessonId={currentLesson?.id || ""}
              completedLessons={completedLessons}
              onLessonSelect={handleLessonSelect}
            />
          </div>
        )}
      </main>
    </div>
  )
}
