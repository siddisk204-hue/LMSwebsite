"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { QuizTimer } from "./quiz-timer"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, XCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface QuestionCardProps {
  questionNumber: number
  totalQuestions: number
  question: string
  options: string[]
  correctAnswer: string
  onAnswer: (answer: string, timeSpent: number, isCorrect: boolean) => void
}

export function QuestionCard({
  questionNumber,
  totalQuestions,
  question,
  options,
  correctAnswer,
  onAnswer,
}: QuestionCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string>("")
  const [isAnswered, setIsAnswered] = useState(false)
  const [timeSpent, setTimeSpent] = useState(0)
  const [isTimerActive, setIsTimerActive] = useState(true)

  const handleSubmit = () => {
    if (!selectedAnswer) return

    const isCorrect = selectedAnswer === correctAnswer
    setIsAnswered(true)
    setIsTimerActive(false)
    onAnswer(selectedAnswer, timeSpent, isCorrect)
  }

  return (
    <Card className="w-full max-w-3xl smooth-fade-in shadow-lg">
      <CardHeader className="space-y-4">
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="text-sm">
            Question {questionNumber} of {totalQuestions}
          </Badge>
          <div className="text-sm text-muted-foreground">{Math.round((questionNumber / totalQuestions) * 100)}%</div>
        </div>

        <QuizTimer onTimeUp={setTimeSpent} isActive={isTimerActive} />
      </CardHeader>

      <CardContent className="space-y-6">
        <h2 className="text-2xl font-semibold leading-relaxed text-balance">{question}</h2>

        <RadioGroup
          value={selectedAnswer}
          onValueChange={setSelectedAnswer}
          disabled={isAnswered}
          className="space-y-3"
        >
          {options.map((option, index) => {
            const optionLetter = String.fromCharCode(65 + index)
            const isThisCorrect = option === correctAnswer
            const isThisSelected = option === selectedAnswer

            return (
              <div
                key={index}
                className={cn(
                  "flex items-center space-x-3 p-4 rounded-lg border-2 transition-all hover-zoom",
                  isAnswered
                    ? isThisCorrect
                      ? "border-green-500 bg-green-50 dark:bg-green-950/20"
                      : isThisSelected
                        ? "border-red-500 bg-red-50 dark:bg-red-950/20"
                        : "border-border opacity-50"
                    : isThisSelected
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50",
                )}
              >
                <RadioGroupItem value={option} id={`option-${index}`} className="flex-shrink-0" />
                <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer text-base">
                  <span className="font-semibold mr-2">{optionLetter}.</span>
                  {option}
                </Label>
                {isAnswered && isThisCorrect && <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />}
                {isAnswered && isThisSelected && !isThisCorrect && (
                  <XCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
                )}
              </div>
            )
          })}
        </RadioGroup>

        {!isAnswered && (
          <Button onClick={handleSubmit} disabled={!selectedAnswer} className="w-full h-12 text-base font-semibold">
            Submit Answer
          </Button>
        )}

        {isAnswered && (
          <div
            className={cn(
              "p-4 rounded-lg border-2",
              selectedAnswer === correctAnswer
                ? "border-green-500 bg-green-50 dark:bg-green-950/20"
                : "border-red-500 bg-red-50 dark:bg-red-950/20",
            )}
          >
            <p className="font-semibold mb-1">
              {selectedAnswer === correctAnswer ? "Correct! Well done!" : "Incorrect. Keep learning!"}
            </p>
            <p className="text-sm text-muted-foreground">
              You answered in <strong>{timeSpent.toFixed(1)}s</strong> -{" "}
              {timeSpent <= 10 ? "Fast Learner Speed!" : "Take your time to understand the concept."}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
