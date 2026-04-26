"use client"

import { Users, Vote, Clock, CheckCircle2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface StatsCardsProps {
  totalCandidates: number
  totalVotes: number
  votingActive: boolean
  timeRemaining: string
}

export function StatsCards({ totalCandidates, totalVotes, votingActive, timeRemaining }: StatsCardsProps) {
  const stats = [
    {
      label: "Total Candidates",
      value: totalCandidates.toString(),
      icon: Users,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      label: "Votes Cast",
      value: totalVotes.toLocaleString(),
      icon: Vote,
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
    },
    {
      label: "Time Remaining",
      value: timeRemaining,
      icon: Clock,
      color: "text-chart-4",
      bgColor: "bg-chart-4/10",
    },
    {
      label: "Status",
      value: votingActive ? "Active" : "Ended",
      icon: CheckCircle2,
      color: votingActive ? "text-primary" : "text-muted-foreground",
      bgColor: votingActive ? "bg-primary/10" : "bg-muted",
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
