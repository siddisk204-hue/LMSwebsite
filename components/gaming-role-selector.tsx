"use client"

import { Gamepad2, Crown } from "lucide-react"
import { cn } from "@/lib/utils"

interface GamingRoleSelectorProps {
  selectedRole: "student" | "teacher" | null
  onRoleSelect: (role: "student" | "teacher") => void
}

export function GamingRoleSelector({ selectedRole, onRoleSelect }: GamingRoleSelectorProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
      {/* Player (Student) Card */}
      <button
        type="button"
        onClick={() => onRoleSelect("student")}
        className={cn(
          "relative group p-6 rounded-xl transition-all duration-500 overflow-hidden",
          "border-2 hover:scale-105",
          selectedRole === "student"
            ? "border-primary neon-glow-cyan bg-primary/10"
            : "border-border hover:border-primary/50 bg-card",
        )}
      >
        {/* Animated background gradient */}
        <div
          className={cn(
            "absolute inset-0 opacity-0 transition-opacity duration-500",
            "bg-gradient-to-br from-primary/20 via-transparent to-chart-5/20",
            selectedRole === "student" ? "opacity-100" : "group-hover:opacity-50",
          )}
        />

        {/* Scan lines effect */}
        <div className="absolute inset-0 scanlines opacity-30" />

        <div className="relative z-10 flex flex-col items-center gap-4">
          <div
            className={cn(
              "w-20 h-20 rounded-xl flex items-center justify-center transition-all duration-500",
              "border-2",
              selectedRole === "student"
                ? "border-primary bg-primary/20 neon-glow-cyan"
                : "border-muted bg-muted/50 group-hover:border-primary/50",
            )}
          >
            <Gamepad2
              className={cn(
                "w-10 h-10 transition-all duration-500",
                selectedRole === "student" ? "text-primary" : "text-muted-foreground group-hover:text-primary",
              )}
            />
          </div>

          <div className="text-center space-y-2">
            <h3
              className={cn(
                "text-2xl font-bold transition-all duration-500",
                selectedRole === "student" ? "neon-text-cyan text-primary" : "text-foreground",
              )}
            >
              PLAYER
            </h3>
            <p className="text-sm text-muted-foreground">Start your quest & level up</p>

            {/* XP indicator */}
            <div className="flex items-center justify-center gap-2 mt-3">
              <span className="text-xs text-primary font-mono">+500 XP</span>
              <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-700",
                    selectedRole === "student" ? "w-full xp-bar" : "w-0",
                  )}
                />
              </div>
            </div>
          </div>
        </div>
      </button>

      {/* Game Master (Teacher) Card */}
      <button
        type="button"
        onClick={() => onRoleSelect("teacher")}
        className={cn(
          "relative group p-6 rounded-xl transition-all duration-500 overflow-hidden",
          "border-2 hover:scale-105",
          selectedRole === "teacher"
            ? "border-accent neon-glow-pink bg-accent/10"
            : "border-border hover:border-accent/50 bg-card",
        )}
      >
        {/* Animated background gradient */}
        <div
          className={cn(
            "absolute inset-0 opacity-0 transition-opacity duration-500",
            "bg-gradient-to-br from-accent/20 via-transparent to-chart-4/20",
            selectedRole === "teacher" ? "opacity-100" : "group-hover:opacity-50",
          )}
        />

        {/* Scan lines effect */}
        <div className="absolute inset-0 scanlines opacity-30" />

        <div className="relative z-10 flex flex-col items-center gap-4">
          <div
            className={cn(
              "w-20 h-20 rounded-xl flex items-center justify-center transition-all duration-500",
              "border-2",
              selectedRole === "teacher"
                ? "border-accent bg-accent/20 neon-glow-pink"
                : "border-muted bg-muted/50 group-hover:border-accent/50",
            )}
          >
            <Crown
              className={cn(
                "w-10 h-10 transition-all duration-500",
                selectedRole === "teacher" ? "text-accent" : "text-muted-foreground group-hover:text-accent",
              )}
            />
          </div>

          <div className="text-center space-y-2">
            <h3
              className={cn(
                "text-2xl font-bold transition-all duration-500",
                selectedRole === "teacher" ? "neon-text-pink text-accent" : "text-foreground",
              )}
            >
              GAME MASTER
            </h3>
            <p className="text-sm text-muted-foreground">Create quests & guide players</p>

            {/* Achievement indicator */}
            <div className="flex items-center justify-center gap-2 mt-3">
              <span className="text-xs text-accent font-mono">LEGENDARY</span>
              <div className="flex gap-1">
                {[1, 2, 3].map((star) => (
                  <div
                    key={star}
                    className={cn(
                      "w-3 h-3 transition-all duration-500",
                      selectedRole === "teacher" ? "text-accent" : "text-muted",
                    )}
                  >
                    ★
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </button>
    </div>
  )
}
