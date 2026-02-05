"use client"

import { useState } from "react"
import { NavHeader } from "@/components/dashboard/nav-header"
import { QuestionCard } from "@/components/quiz/question-card"
import { QuizResults } from "@/components/quiz/quiz-results"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

const quizQuestions = [
  {
    question: "What is the derivative of x² with respect to x?",
    options: ["2x", "x²", "2x²", "x"],
    correctAnswer: "2x",
  },
  {
    question: "Which of the following is a prime number?",
    options: ["15", "17", "18", "21"],
    correctAnswer: "17",
  },
  {
    question: "What is the value of π (pi) to two decimal places?",
    options: ["3.12", "3.14", "3.16", "3.18"],
    correctAnswer: "3.14",
  },
  {
    question: "Solve for x: 2x + 5 = 15",
    options: ["5", "10", "7.5", "4"],
    correctAnswer: "5",
  },
  {
    question: "What is the square root of 144?",
    options: ["10", "11", "12", "13"],
    correctAnswer: "12",
  },
]

interface Answer {
  answer: string
  timeSpent: number
  isCorrect: boolean
}

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [showResults, setShowResults] = useState(false)

  const handleAnswer = (answer: string, timeSpent: number, isCorrect: boolean) => {
    const newAnswers = [...answers, { answer, timeSpent, isCorrect }]
    setAnswers(newAnswers)

    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
      } else {
        setShowResults(true)
      }
    }, 2000)
  }

  const handleRetake = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setShowResults(false)
  }

  const calculateResults = () => {
    const correctAnswers = answers.filter((a) => a.isCorrect).length
    const totalTime = answers.reduce((sum, a) => sum + a.timeSpent, 0)
    const averageTime = totalTime / answers.length
    const learningSpeed = averageTime <= 10 ? "Fast" : "Slow"

    return {
      score: Math.round((correctAnswers / quizQuestions.length) * 100),
      correctAnswers,
      averageTime,
      learningSpeed: learningSpeed as "Fast" | "Slow",
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <NavHeader />

      <main className="container px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          {!showResults && (
            <div className="space-y-2 smooth-fade-in">
              <Link href="/dashboard/student">
                <Button variant="ghost" size="sm" className="gap-2 -ml-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Dashboard
                </Button>
              </Link>
              <h1 className="text-4xl font-bold text-balance">Weekly Mathematics Quiz</h1>
              <p className="text-lg text-muted-foreground">Answer quickly for Fast Learner classification</p>
            </div>
          )}

          {/* Quiz Content */}
          <div className="flex justify-center">
            {!showResults ? (
              <QuestionCard
                key={currentQuestion}
                questionNumber={currentQuestion + 1}
                totalQuestions={quizQuestions.length}
                question={quizQuestions[currentQuestion].question}
                options={quizQuestions[currentQuestion].options}
                correctAnswer={quizQuestions[currentQuestion].correctAnswer}
                onAnswer={handleAnswer}
              />
            ) : (
              <QuizResults {...calculateResults()} totalQuestions={quizQuestions.length} onRetake={handleRetake} />
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
