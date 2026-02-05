"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { GamingRoleSelector } from "@/components/gaming-role-selector"
import { Sword, Mail, Lock, User, Loader2, Sparkles, Shield } from "lucide-react"
import { authenticateUser, registerUser } from "@/lib/mock-database"
import { useAuth } from "@/lib/auth-context"
import { cn } from "@/lib/utils"

export function GamingLoginForm() {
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

    await new Promise((resolve) => setTimeout(resolve, 800))

    if (isSignUp) {
      const newUser = registerUser(email, password, name, selectedRole)
      if (newUser) {
        login(newUser)
        router.push(selectedRole === "student" ? "/dashboard/student" : "/dashboard/teacher")
      } else {
        setError("This player already exists in the realm!")
      }
    } else {
      const user = authenticateUser(email, password, selectedRole)
      if (user) {
        login(user)
        router.push(selectedRole === "student" ? "/dashboard/student" : "/dashboard/teacher")
      } else {
        setError("Invalid credentials. Check your spell components!")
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
    <div className="w-full max-w-2xl relative">
      {/* Gradient border container */}
      <div className="gradient-border p-8 relative overflow-hidden">
        {/* Particle effect background */}
        <div className="absolute inset-0 particles opacity-50" />

        {/* Content */}
        <div className="relative z-10 space-y-8">
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="text-xs uppercase tracking-[0.3em] text-primary font-mono">
                {isSignUp ? "New Hero Registration" : "Welcome Back, Hero"}
              </span>
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-3xl font-black text-balance">
              {isSignUp ? (
                <span className="bg-gradient-to-r from-primary via-accent to-chart-5 bg-clip-text text-transparent">
                  Create Your Character
                </span>
              ) : (
                <span className="bg-gradient-to-r from-primary via-accent to-chart-5 bg-clip-text text-transparent">
                  Enter The Arena
                </span>
              )}
            </h2>
            <p className="text-muted-foreground">
              {isSignUp ? "Join the quest for knowledge" : "Choose your class to begin"}
            </p>
          </div>

          {/* Role selector */}
          <div className="space-y-3">
            <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Select Your Class
            </Label>
            <GamingRoleSelector selectedRole={selectedRole} onRoleSelect={setSelectedRole} />
          </div>

          {/* Form */}
          {selectedRole && (
            <form onSubmit={handleSubmit} className="space-y-5 slide-up">
              {isSignUp && (
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium flex items-center gap-2">
                    <User className="w-4 h-4 text-primary" />
                    Hero Name
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your hero name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-12 bg-muted/50 border-border focus:border-primary focus:ring-primary/20 transition-all"
                    required
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  Battle Tag (Email)
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="hero@questlearn.gg"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 bg-muted/50 border-border focus:border-primary focus:ring-primary/20 transition-all"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium flex items-center gap-2">
                  <Lock className="w-4 h-4 text-primary" />
                  Secret Passphrase
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 bg-muted/50 border-border focus:border-primary focus:ring-primary/20 transition-all"
                  required
                  minLength={6}
                />
              </div>

              {error && (
                <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-sm flex items-center gap-2">
                  <span className="text-lg">⚠️</span>
                  {error}
                </div>
              )}

              {!isSignUp && (
                <div className="p-4 rounded-lg bg-primary/5 border border-primary/20 text-sm">
                  <p className="font-bold text-primary mb-2 flex items-center gap-2">
                    <span className="text-lg">🎮</span>
                    Demo Credentials:
                  </p>
                  <p className="text-muted-foreground font-mono text-xs">
                    {selectedRole === "student" ? (
                      <>john@student.edu | student123</>
                    ) : (
                      <>prof.wilson@edu.com | teacher123</>
                    )}
                  </p>
                </div>
              )}

              <Button
                type="submit"
                disabled={isLoading}
                className={cn(
                  "w-full h-14 text-lg font-bold uppercase tracking-wider transition-all duration-500",
                  "hover:scale-[1.02] active:scale-[0.98]",
                  selectedRole === "teacher"
                    ? "bg-accent hover:bg-accent/90 neon-glow-pink"
                    : "bg-primary hover:bg-primary/90 neon-glow-cyan",
                )}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Loading...
                  </>
                ) : (
                  <>
                    <Sword className="mr-2 h-5 w-5" />
                    {isSignUp ? "Begin Quest" : "Enter Arena"}
                  </>
                )}
              </Button>
            </form>
          )}

          {/* Footer */}
          {selectedRole && (
            <div className="text-center space-y-3 pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground">
                {isSignUp ? "Already a hero? " : "New to the realm? "}
                <button
                  type="button"
                  onClick={toggleMode}
                  className="text-primary font-bold hover:underline hover:text-primary/80 transition-colors"
                >
                  {isSignUp ? "Sign In" : "Create Account"}
                </button>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
