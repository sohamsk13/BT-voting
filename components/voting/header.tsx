"use client"

import { Box, Wallet } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"

interface HeaderProps {
  walletAddress: string | null
  isConnecting: boolean
  onConnectWallet: () => void
}

export function Header({ walletAddress, isConnecting, onConnectWallet }: HeaderProps) {
  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Box className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight">VoteChain</span>
            <span className="text-xs text-muted-foreground">Decentralized Voting</span>
          </div>
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          <a href="#" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
            Dashboard
          </a>
          <a href="#" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Proposals
          </a>
          <a href="#" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Results
          </a>
          <a href="#" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Documentation
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          {walletAddress ? (
            <Button variant="outline" className="gap-2 font-mono text-sm">
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              {formatAddress(walletAddress)}
            </Button>
          ) : (
            <Button 
              onClick={onConnectWallet} 
              disabled={isConnecting}
              className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Wallet className="h-4 w-4" />
              {isConnecting ? "Connecting..." : "Connect Wallet"}
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
