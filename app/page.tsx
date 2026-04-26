"use client"

import { VotingProvider } from "@/lib/voting-context"
import { VotingDashboard } from "@/components/voting/voting-dashboard"

export default function HomePage() {
  return (
    <VotingProvider>
      <VotingDashboard />
    </VotingProvider>
  )
}
