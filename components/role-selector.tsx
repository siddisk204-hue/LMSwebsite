"use client"

import { GraduationCap, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface RoleSelectorProps {
  selectedRole: "student" | "teacher" | null
  onRoleSelect: (role: "student" | "teacher") => void
}

export function RoleSelector({ selectedRole, onRoleSelect }: RoleSelectorProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
      <Card
        className={cn(
          "cursor-pointer hover-zoom border-2 transition-all duration-300",
          selectedRole === "student"
            ? "border-primary bg-primary/5 shadow-lg"
            : "border-border hover:border-primary/50 hover:shadow-md",
        )}
        onClick={() => onRoleSelect("student")}
      >
        <CardContent className="flex flex-col items-center justify-center p-8 gap-4">
          <div
            className={cn(
              "w-16 h-16 rounded-full flex items-center justify-center transition-colors",
              selectedRole === "student"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground",
            )}
          >
            <GraduationCap className="w-8 h-8" />
          </div>
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-1">Student</h3>
            <p className="text-sm text-muted-foreground">Access courses, track progress, and learn</p>
          </div>
        </CardContent>
      </Card>

      <Card
        className={cn(
          "cursor-pointer hover-zoom border-2 transition-all duration-300",
          selectedRole === "teacher"
            ? "border-accent bg-accent/5 shadow-lg"
            : "border-border hover:border-accent/50 hover:shadow-md",
        )}
        onClick={() => onRoleSelect("teacher")}
      >
        <CardContent className="flex flex-col items-center justify-center p-8 gap-4">
          <div
            className={cn(
              "w-16 h-16 rounded-full flex items-center justify-center transition-colors",
              selectedRole === "teacher"
                ? "bg-accent text-accent-foreground"
                : "bg-secondary text-secondary-foreground",
            )}
          >
            <Users className="w-8 h-8" />
          </div>
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-1">Teacher</h3>
            <p className="text-sm text-muted-foreground">Manage courses, students, and analytics</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
