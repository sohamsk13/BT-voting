"use client"

import { useState, useEffect } from "react"
import { useVoting } from "@/lib/voting-context"
import { Header } from "./header"
import { StatsCards } from "./stats-cards"
import { CandidateCard } from "./candidate-card"
import { ResultsChart } from "./results-chart"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Zap, Globe, Lock } from "lucide-react"

export function VotingDashboard() {
  const {
    walletAddress,
    isConnecting,
    candidates,
    totalVotes,
    votingActive,
    votingEndTime,
    hasVoted,
    votedFor,
    isVoting,
    connectWallet,
    vote,
  } = useVoting()

  const [timeRemaining, setTimeRemaining] = useState("")

  useEffect(() => {
    const updateTimer = () => {
      const now = Date.now()
      const diff = votingEndTime - now

      if (diff <= 0) {
        setTimeRemaining("Ended")
        return
      }

      const hours = Math.floor(diff / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)

      setTimeRemaining(`${hours}h ${minutes}m ${seconds}s`)
    }

    updateTimer()
    const interval = setInterval(updateTimer, 1000)
    return () => clearInterval(interval)
  }, [votingEndTime])

  const features = [
    { icon: Shield, label: "Immutable", desc: "Votes stored on blockchain" },
    { icon: Zap, label: "Instant", desc: "Real-time vote counting" },
    { icon: Globe, label: "Transparent", desc: "Publicly verifiable results" },
    { icon: Lock, label: "Secure", desc: "Cryptographic protection" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header
        walletAddress={walletAddress}
        isConnecting={isConnecting}
        onConnectWallet={connectWallet}
      />

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Live Voting Session
          </div>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Decentralized Governance
            <span className="block text-primary">Made Simple</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground text-pretty">
            Cast your vote securely on the blockchain. Every vote is transparent, 
            immutable, and verifiable by anyone.
          </p>
        </div>

        {/* Features */}
        <div className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.label} className="border-border/50 bg-card/30 backdrop-blur-sm">
              <CardContent className="flex flex-col items-center p-4 text-center">
                <feature.icon className="mb-2 h-6 w-6 text-primary" />
                <span className="text-sm font-medium">{feature.label}</span>
                <span className="text-xs text-muted-foreground">{feature.desc}</span>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="mb-8">
          <StatsCards
            totalCandidates={candidates.length}
            totalVotes={totalVotes}
            votingActive={votingActive}
            timeRemaining={timeRemaining}
          />
        </div>

        {/* Main Content */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Candidates */}
          <div className="lg:col-span-2">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Candidates</h2>
                <p className="text-sm text-muted-foreground">Select a candidate to cast your vote</p>
              </div>
              {!walletAddress && (
                <p className="text-sm text-muted-foreground">Connect wallet to vote</p>
              )}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {candidates.map((candidate) => (
                <CandidateCard
                  key={candidate.id}
                  candidate={candidate}
                  totalVotes={totalVotes}
                  hasVoted={hasVoted}
                  votedFor={votedFor}
                  onVote={vote}
                  isVoting={isVoting}
                  votingActive={votingActive && !!walletAddress}
                />
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <ResultsChart candidates={candidates} />

            {/* Voting Info */}
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">How It Works</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">1</div>
                  <p className="text-sm text-muted-foreground">Connect your Web3 wallet (MetaMask, etc.)</p>
                </div>
                <div className="flex gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">2</div>
                  <p className="text-sm text-muted-foreground">Review candidates and their proposals</p>
                </div>
                <div className="flex gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">3</div>
                  <p className="text-sm text-muted-foreground">Cast your vote (one per wallet address)</p>
                </div>
                <div className="flex gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">4</div>
                  <p className="text-sm text-muted-foreground">Vote is recorded on the blockchain forever</p>
                </div>
              </CardContent>
            </Card>

            {/* Contract Info */}
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">Smart Contract</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 font-mono text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Network</span>
                    <span className="text-foreground">Ethereum Mainnet</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Contract</span>
                    <span className="text-primary">0x1a2b...3c4d</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Block</span>
                    <span className="text-foreground">19,234,567</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-border/40 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>VoteChain - Decentralized Voting System</p>
          <p className="mt-1">Powered by Ethereum Smart Contracts</p>
        </div>
      </footer>
    </div>
  )
}
