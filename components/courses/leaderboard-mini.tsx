"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Trophy, Medal, Award, Zap } from "lucide-react"
import { getLeaderboard } from "@/lib/mock-database"

export function LeaderboardMini() {
  const leaderboard = getLeaderboard().slice(0, 5)

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Trophy className="h-5 w-5 text-chart-4" />
      case 1:
        return <Medal className="h-5 w-5 text-muted-foreground" />
      case 2:
        return <Award className="h-5 w-5 text-chart-4/70" />
      default:
        return <span className="text-sm font-bold text-muted-foreground">#{index + 1}</span>
    }
  }

  const getRankStyle = (index: number) => {
    switch (index) {
      case 0:
        return "bg-chart-4/10 border-chart-4/30"
      case 1:
        return "bg-muted/30 border-muted-foreground/20"
      case 2:
        return "bg-chart-4/5 border-chart-4/20"
      default:
        return "bg-card/50 border-border/30"
    }
  }

  return (
    <Card className="border-border/50 bg-card/30 backdrop-blur-sm">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Trophy className="h-5 w-5 text-chart-4" />
          Top Players
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {leaderboard.map((entry, index) => (
          <div
            key={entry.user.id}
            className={`flex items-center gap-3 p-3 rounded-lg border transition-all hover:scale-[1.02] ${getRankStyle(index)}`}
          >
            <div className="w-8 flex justify-center">{getRankIcon(index)}</div>
            <Avatar className="h-8 w-8 border-2 border-primary/30">
              <AvatarFallback className="text-xs bg-primary/20">
                {entry.user.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">{entry.user.name}</p>
              <p className="text-xs text-muted-foreground">{entry.rank}</p>
            </div>
            <div className="flex items-center gap-1 text-primary">
              <Zap className="h-3.5 w-3.5" />
              <span className="text-sm font-bold">{entry.xp.toLocaleString()}</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
