"use client"

import { Check } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

export interface Candidate {
  id: number
  name: string
  description: string
  imageUrl: string
  voteCount: number
}

interface CandidateCardProps {
  candidate: Candidate
  totalVotes: number
  hasVoted: boolean
  votedFor: number | null
  onVote: (candidateId: number) => void
  isVoting: boolean
  votingActive: boolean
}

export function CandidateCard({
  candidate,
  totalVotes,
  hasVoted,
  votedFor,
  onVote,
  isVoting,
  votingActive,
}: CandidateCardProps) {
  const votePercentage = totalVotes > 0 ? (candidate.voteCount / totalVotes) * 100 : 0
  const isSelected = votedFor === candidate.id

  return (
    <Card 
      className={`group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 ${
        isSelected ? "border-primary ring-1 ring-primary/20" : ""
      }`}
    >
      {isSelected && (
        <div className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-primary">
          <Check className="h-4 w-4 text-primary-foreground" />
        </div>
      )}
      
      <CardContent className="p-6">
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-4">
            <div className="h-20 w-20 overflow-hidden rounded-full bg-secondary ring-2 ring-border">
              <div className="flex h-full w-full items-center justify-center text-3xl font-bold text-muted-foreground">
                {candidate.name.charAt(0)}
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-card text-xs font-bold shadow-lg ring-2 ring-border">
              #{candidate.id}
            </div>
          </div>

          <h3 className="mb-1 text-lg font-semibold">{candidate.name}</h3>
          <p className="mb-4 text-sm text-muted-foreground line-clamp-2">{candidate.description}</p>

          <div className="mb-4 w-full">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Votes</span>
              <span className="font-medium">{candidate.voteCount.toLocaleString()}</span>
            </div>
            <Progress value={votePercentage} className="h-2" />
            <p className="mt-1 text-right text-xs text-muted-foreground">{votePercentage.toFixed(1)}%</p>
          </div>

          <Button
            onClick={() => onVote(candidate.id)}
            disabled={!votingActive || hasVoted || isVoting}
            variant={isSelected ? "default" : "outline"}
            className="w-full"
          >
            {isVoting ? "Casting Vote..." : isSelected ? "Voted" : hasVoted ? "Already Voted" : "Vote"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
