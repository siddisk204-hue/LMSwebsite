"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Clock, Trophy } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface Activity {
  id: string
  title: string
  type: "quiz" | "lesson" | "assignment"
  time: string
  status: "upcoming" | "in-progress" | "completed"
}

const activities: Activity[] = [
  {
    id: "1",
    title: "Weekly Mathematics Quiz",
    type: "quiz",
    time: "Tomorrow, 2:00 PM",
    status: "upcoming",
  },
  {
    id: "2",
    title: "Physics Module 3: Mechanics",
    type: "lesson",
    time: "Today, 4:00 PM",
    status: "in-progress",
  },
  {
    id: "3",
    title: "Chemistry Lab Report",
    type: "assignment",
    time: "Friday, 11:59 PM",
    status: "upcoming",
  },
]

export function UpcomingActivities() {
  return (
    <Card className="hover-zoom">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          Upcoming Activities
        </CardTitle>
        <CardDescription>Your schedule for this week</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-start gap-4 p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-accent/5 transition-all"
          >
            <div
              className={`rounded-full p-2 ${
                activity.type === "quiz"
                  ? "bg-accent/10 text-accent"
                  : activity.type === "lesson"
                    ? "bg-primary/10 text-primary"
                    : "bg-chart-4/10 text-chart-4"
              }`}
            >
              {activity.type === "quiz" ? (
                <Trophy className="h-4 w-4" />
              ) : activity.type === "lesson" ? (
                <Clock className="h-4 w-4" />
              ) : (
                <Calendar className="h-4 w-4" />
              )}
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <p className="font-medium text-sm">{activity.title}</p>
                <Badge variant={activity.status === "in-progress" ? "default" : "secondary"} className="text-xs">
                  {activity.status === "in-progress" ? "In Progress" : "Upcoming"}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {activity.time}
              </p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
