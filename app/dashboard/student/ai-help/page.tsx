"use client"

import { NavHeader } from "@/components/dashboard/nav-header"
import { AIChat } from "@/components/chat/ai-chat"
import { RevisionCard } from "@/components/revision/revision-card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Sparkles } from "lucide-react"
import Link from "next/link"

const revisionRecommendations = [
  {
    topic: "Quadratic Equations",
    subject: "Mathematics",
    difficulty: "medium" as const,
    estimatedTime: "15 min",
    masteryLevel: 65,
    recommendationReason:
      "Based on your quiz performance, you took 12s average on quadratic problems. Extra practice will help.",
    learningSpeed: "slow" as const,
  },
  {
    topic: "Newton's Laws",
    subject: "Physics",
    difficulty: "easy" as const,
    estimatedTime: "10 min",
    masteryLevel: 85,
    recommendationReason: "You're doing well! This quick revision will reinforce your strong understanding.",
    learningSpeed: "fast" as const,
  },
  {
    topic: "Chemical Bonding",
    subject: "Chemistry",
    difficulty: "hard" as const,
    estimatedTime: "25 min",
    masteryLevel: 45,
    recommendationReason: "This topic needs more attention. Your attention score dropped to 70% during this module.",
    learningSpeed: "slow" as const,
  },
]

export default function AIHelpPage() {
  return (
    <div className="min-h-screen bg-background">
      <NavHeader />

      <main className="container px-4 py-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="space-y-2 smooth-fade-in">
            <Link href="/dashboard/student">
              <Button variant="ghost" size="sm" className="gap-2 -ml-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Button>
            </Link>
            <h1 className="text-4xl font-bold text-balance">AI Learning Assistant</h1>
            <p className="text-lg text-muted-foreground">Get instant help and personalized revision recommendations</p>
          </div>

          {/* Main Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Chat Interface */}
            <div className="slide-up">
              <AIChat />
            </div>

            {/* Revision Recommendations */}
            <div className="space-y-6 slide-up" style={{ animationDelay: "0.1s" }}>
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-accent" />
                <h2 className="text-2xl font-bold">Personalized Revision</h2>
              </div>
              <p className="text-muted-foreground">
                Based on your quiz performance, attention levels, and learning speed, here are topics we recommend
                reviewing:
              </p>

              <div className="space-y-4">
                {revisionRecommendations.map((rec, index) => (
                  <RevisionCard key={index} {...rec} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
