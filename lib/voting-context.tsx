"use client"

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react"
import type { Candidate } from "@/components/voting/candidate-card"

interface VotingState {
  walletAddress: string | null
  isConnecting: boolean
  candidates: Candidate[]
  totalVotes: number
  votingActive: boolean
  votingEndTime: number
  hasVoted: boolean
  votedFor: number | null
  isVoting: boolean
}

interface VotingContextType extends VotingState {
  connectWallet: () => Promise<void>
  vote: (candidateId: number) => Promise<void>
  refreshData: () => void
}

const VotingContext = createContext<VotingContextType | null>(null)

// Mock data for demonstration
const MOCK_CANDIDATES: Candidate[] = [
  { id: 1, name: "Alice Chen", description: "Blockchain advocate focused on transparency and security in governance systems", imageUrl: "", voteCount: 1247 },
  { id: 2, name: "Bob Martinez", description: "DeFi expert promoting decentralized voting infrastructure", imageUrl: "", voteCount: 982 },
  { id: 3, name: "Carol Williams", description: "Web3 developer passionate about accessible voting technology", imageUrl: "", voteCount: 856 },
  { id: 4, name: "David Kim", description: "Smart contract auditor ensuring voting integrity", imageUrl: "", voteCount: 634 },
]

export function VotingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<VotingState>({
    walletAddress: null,
    isConnecting: false,
    candidates: MOCK_CANDIDATES,
    totalVotes: MOCK_CANDIDATES.reduce((acc, c) => acc + c.voteCount, 0),
    votingActive: true,
    votingEndTime: Date.now() + 24 * 60 * 60 * 1000, // 24 hours from now
    hasVoted: false,
    votedFor: null,
    isVoting: false,
  })

  const connectWallet = useCallback(async () => {
    setState(prev => ({ ...prev, isConnecting: true }))
    
    try {
      // Check if MetaMask is installed
      if (typeof window !== "undefined" && window.ethereum) {
        const accounts = await window.ethereum.request({ 
          method: "eth_requestAccounts" 
        })
        if (accounts && accounts.length > 0) {
          setState(prev => ({ 
            ...prev, 
            walletAddress: accounts[0],
            isConnecting: false 
          }))
          return
        }
      }
      
      // Fallback to mock address for demo
      await new Promise(resolve => setTimeout(resolve, 1500))
      const mockAddress = "0x" + Array.from({ length: 40 }, () => 
        Math.floor(Math.random() * 16).toString(16)
      ).join("")
      
      setState(prev => ({ 
        ...prev, 
        walletAddress: mockAddress,
        isConnecting: false 
      }))
    } catch (error) {
      console.error("Failed to connect wallet:", error)
      setState(prev => ({ ...prev, isConnecting: false }))
    }
  }, [])

  const vote = useCallback(async (candidateId: number) => {
    if (state.hasVoted || !state.votingActive) return

    setState(prev => ({ ...prev, isVoting: true }))
    
    try {
      // Simulate blockchain transaction
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      setState(prev => ({
        ...prev,
        candidates: prev.candidates.map(c => 
          c.id === candidateId 
            ? { ...c, voteCount: c.voteCount + 1 }
            : c
        ),
        totalVotes: prev.totalVotes + 1,
        hasVoted: true,
        votedFor: candidateId,
        isVoting: false,
      }))
    } catch (error) {
      console.error("Failed to vote:", error)
      setState(prev => ({ ...prev, isVoting: false }))
    }
  }, [state.hasVoted, state.votingActive])

  const refreshData = useCallback(() => {
    // In a real app, this would fetch fresh data from the blockchain
    setState(prev => ({ ...prev }))
  }, [])

  // Listen for account changes
  useEffect(() => {
    if (typeof window !== "undefined" && window.ethereum) {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          setState(prev => ({ ...prev, walletAddress: null }))
        } else {
          setState(prev => ({ ...prev, walletAddress: accounts[0] }))
        }
      }

      window.ethereum.on("accountsChanged", handleAccountsChanged)
      return () => {
        window.ethereum.removeListener("accountsChanged", handleAccountsChanged)
      }
    }
  }, [])

  return (
    <VotingContext.Provider value={{ ...state, connectWallet, vote, refreshData }}>
      {children}
    </VotingContext.Provider>
  )
}

export function useVoting() {
  const context = useContext(VotingContext)
  if (!context) {
    throw new Error("useVoting must be used within a VotingProvider")
  }
  return context
}

// Type declaration for window.ethereum
declare global {
  interface Window {
    ethereum?: {
      request: (args: { method: string; params?: unknown[] }) => Promise<unknown>
      on: (event: string, handler: (accounts: string[]) => void) => void
      removeListener: (event: string, handler: (accounts: string[]) => void) => void
    }
  }
}
