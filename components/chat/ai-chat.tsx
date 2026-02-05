"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MessageBubble } from "./message-bubble"
import { SuggestedQuestions } from "./suggested-questions"
import { Send, Loader2 } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"

interface Message {
  id: string
  text: string
  isUser: boolean
  timestamp: string
}

export function AIChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm your AI learning assistant. I'm here to help you understand concepts, answer questions, and provide personalized revision suggestions based on your performance. How can I help you today?",
      isUser: false,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const simulateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()

    if (lowerMessage.includes("pythagorean") || lowerMessage.includes("theorem")) {
      return "The Pythagorean theorem states that in a right-angled triangle, the square of the hypotenuse (the longest side) equals the sum of squares of the other two sides. Mathematically: a² + b² = c²\n\nThis is fundamental in geometry and has many real-world applications in construction, navigation, and physics."
    }

    if (lowerMessage.includes("newton") || lowerMessage.includes("motion")) {
      return "Newton's Three Laws of Motion:\n\n1. Law of Inertia: An object at rest stays at rest, and an object in motion stays in motion unless acted upon by an external force.\n\n2. F = ma: Force equals mass times acceleration.\n\n3. Action-Reaction: For every action, there is an equal and opposite reaction.\n\nWould you like me to explain any of these in more detail?"
    }

    if (lowerMessage.includes("quadratic")) {
      return "To solve quadratic equations (ax² + bx + c = 0), you can use:\n\n1. Factoring method\n2. Completing the square\n3. Quadratic formula: x = (-b ± √(b²-4ac)) / 2a\n\nThe quadratic formula works for all quadratic equations. Would you like to try a practice problem?"
    }

    if (lowerMessage.includes("revision") || lowerMessage.includes("review")) {
      return "Based on your quiz performance, I recommend focusing on:\n\n1. Algebra - Your response time suggests you need more practice\n2. Geometry theorems - Review the fundamentals\n3. Problem-solving strategies - Practice more word problems\n\nI've prepared personalized revision materials for you. Would you like to start with any specific topic?"
    }

    return "That's a great question! I'd be happy to help you understand this concept better. Could you provide more specific details about what you're trying to learn? I can explain concepts, provide examples, or suggest revision materials based on your learning speed and performance."
  }

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate AI processing delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: simulateAIResponse(input),
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }

      setMessages((prev) => [...prev, aiResponse])
      setIsLoading(false)
    }, 1500)
  }

  const handleSuggestedQuestion = (question: string) => {
    setInput(question)
  }

  return (
    <Card className="flex flex-col h-[600px] hover-zoom">
      <CardHeader className="border-b">
        <CardTitle className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          AI Learning Assistant
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
        <ScrollArea className="flex-1 p-6">
          <div className="space-y-4">
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message.text}
                isUser={message.isUser}
                timestamp={message.timestamp}
              />
            ))}

            {isLoading && (
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-accent/10">
                  <Loader2 className="h-4 w-4 text-accent animate-spin" />
                </div>
                <div className="px-4 py-3 rounded-2xl bg-muted border border-border">
                  <p className="text-sm text-muted-foreground">AI is thinking...</p>
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        <div className="p-4 border-t bg-background space-y-4">
          {messages.length <= 1 && <SuggestedQuestions onQuestionClick={handleSuggestedQuestion} />}

          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask a question or request revision help..."
              className="flex-1"
              disabled={isLoading}
            />
            <Button onClick={handleSend} disabled={!input.trim() || isLoading} size="icon" className="flex-shrink-0">
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
