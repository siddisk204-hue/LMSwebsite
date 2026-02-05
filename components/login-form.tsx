"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { RoleSelector } from "@/components/role-selector"
import { ArrowRight, Mail, Lock, User, Loader2 } from "lucide-react"
import { authenticateUser, registerUser } from "@/lib/mock-database"
import { useAuth } from "@/lib/auth-context"

export function LoginForm() {
  const router = useRouter()
  const { login } = useAuth()
  const [selectedRole, setSelectedRole] = useState<"student" | "teacher" | null>(null)
  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedRole) return

    setIsLoading(true)
    setError(null)

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800))

    if (isSignUp) {
      // Handle Sign Up
      const newUser = registerUser(email, password, name, selectedRole)
      if (newUser) {
        login(newUser)
        router.push(selectedRole === "student" ? "/dashboard/student" : "/dashboard/teacher")
      } else {
        setError("An account with this email already exists")
      }
    } else {
      // Handle Sign In
      const user = authenticateUser(email, password, selectedRole)
      if (user) {
        login(user)
        router.push(selectedRole === "student" ? "/dashboard/student" : "/dashboard/teacher")
      } else {
        setError("Invalid email or password. Please try again.")
      }
    }

    setIsLoading(false)
  }

  const toggleMode = () => {
    setIsSignUp(!isSignUp)
    setError(null)
    setEmail("")
    setPassword("")
    setName("")
  }

  return (
    <Card className="w-full max-w-2xl smooth-fade-in shadow-2xl">
      <CardHeader className="space-y-2 text-center pb-8">
        <CardTitle className="text-3xl font-bold text-balance">
          {isSignUp ? "Create Your Account" : "Welcome to EduFlow"}
        </CardTitle>
        <CardDescription className="text-base">
          {isSignUp
            ? "Join thousands of learners and educators"
            : "Choose your role to get started with personalized learning"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <Label className="text-base font-medium">I am a...</Label>
          <RoleSelector selectedRole={selectedRole} onRoleSelect={setSelectedRole} />
        </div>

        {selectedRole && (
          <form onSubmit={handleSubmit} className="space-y-4 slide-up">
            {isSignUp && (
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium">
                  Full Name
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-10 h-11"
                    required
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder={`Enter your ${selectedRole} email`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-11"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder={isSignUp ? "Create a password" : "Enter your password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 h-11"
                  required
                  minLength={6}
                />
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">
                {error}
              </div>
            )}

            {!isSignUp && (
              <div className="p-3 rounded-lg bg-primary/5 border border-primary/10 text-sm">
                <p className="font-medium text-primary mb-1">Demo Credentials:</p>
                <p className="text-muted-foreground">
                  {selectedRole === "student" ? (
                    <>Email: john@student.edu | Password: student123</>
                  ) : (
                    <>Email: prof.wilson@edu.com | Password: teacher123</>
                  )}
                </p>
              </div>
            )}

            <Button
              type="submit"
              disabled={isLoading}
              className={`w-full h-12 text-base font-semibold hover-zoom ${
                selectedRole === "teacher" ? "bg-accent hover:bg-accent/90" : ""
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  {isSignUp ? "Creating Account..." : "Signing In..."}
                </>
              ) : (
                <>
                  {isSignUp ? "Create Account" : `Sign In as ${selectedRole === "student" ? "Student" : "Teacher"}`}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </>
              )}
            </Button>
          </form>
        )}
      </CardContent>
      {selectedRole && (
        <CardFooter className="flex flex-col gap-4 text-center border-t pt-6">
          <p className="text-sm text-muted-foreground">
            {isSignUp ? "Already have an account? " : "Don't have an account? "}
            <button type="button" onClick={toggleMode} className="text-primary font-medium hover:underline">
              {isSignUp ? "Sign in" : "Sign up"}
            </button>
          </p>
          {!isSignUp && (
            <p className="text-xs text-muted-foreground">
              <button type="button" className="hover:underline">
                Forgot password?
              </button>
            </p>
          )}
        </CardFooter>
      )}
    </Card>
  )
}
