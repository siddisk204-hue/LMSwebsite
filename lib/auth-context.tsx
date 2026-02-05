"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { User, StudentData, TeacherData } from "./mock-database"

interface AuthContextType {
  user: (User & { xp?: number; level?: number; rank?: string; achievements?: string[] }) | null
  studentData: StudentData | null
  teacherData: TeacherData | null
  login: (user: User) => void
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [studentData, setStudentData] = useState<StudentData | null>(null)
  const [teacherData, setTeacherData] = useState<TeacherData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem("questlearn_user")
    const storedStudentData = localStorage.getItem("questlearn_student_data")
    const storedTeacherData = localStorage.getItem("questlearn_teacher_data")

    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    if (storedStudentData) {
      setStudentData(JSON.parse(storedStudentData))
    }
    if (storedTeacherData) {
      setTeacherData(JSON.parse(storedTeacherData))
    }
    setIsLoading(false)
  }, [])

  const login = (user: User) => {
    setUser(user)
    localStorage.setItem("questlearn_user", JSON.stringify(user))

    if (user.role === "student") {
      import("./mock-database").then(({ getStudentData }) => {
        const data = getStudentData(user.id)
        if (data) {
          setStudentData(data)
          localStorage.setItem("questlearn_student_data", JSON.stringify(data))
        }
      })
    } else {
      import("./mock-database").then(({ getTeacherData }) => {
        const data = getTeacherData(user.id)
        if (data) {
          setTeacherData(data)
          localStorage.setItem("questlearn_teacher_data", JSON.stringify(data))
        }
      })
    }
  }

  const logout = () => {
    setUser(null)
    setStudentData(null)
    setTeacherData(null)
    localStorage.removeItem("questlearn_user")
    localStorage.removeItem("questlearn_student_data")
    localStorage.removeItem("questlearn_teacher_data")
  }

  return (
    <AuthContext.Provider value={{ user, studentData, teacherData, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
