'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Flame, TrendingUp, Zap, Trophy, ArrowUpRight, ArrowDownLeft, MessageCircle } from 'lucide-react'
import SentimentChart from '@/components/sentiment-chart'
import NewsFeed from '@/components/news-feed'
import SignalBoard from '@/components/signal-board'
import PortfolioTracker from '@/components/portfolio-tracker'
import Leaderboard from '@/components/leaderboard'
import Header from '@/components/header'

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Hero Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-card border-border p-6 hover:bg-card/80 transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Live Sentiment</p>
                <p className="text-2xl font-bold text-foreground">+0.73</p>
              </div>
              <div className="p-3 bg-primary/20 rounded-lg">
                <Flame className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>

          <Card className="bg-card border-border p-6 hover:bg-card/80 transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Active Signals</p>
                <p className="text-2xl font-bold text-foreground">12</p>
              </div>
              <div className="p-3 bg-accent/20 rounded-lg">
                <Zap className="w-6 h-6 text-accent" />
              </div>
            </div>
          </Card>

          <Card className="bg-card border-border p-6 hover:bg-card/80 transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Today's Return</p>
                <p className="text-2xl font-bold text-foreground">+5.2%</p>
              </div>
              <div className="p-3 bg-green-500/20 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-500" />
              </div>
            </div>
          </Card>

          <Card className="bg-card border-border p-6 hover:bg-card/80 transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Your Rank</p>
                <p className="text-2xl font-bold text-foreground">#47</p>
              </div>
              <div className="p-3 bg-yellow-500/20 rounded-lg">
                <Trophy className="w-6 h-6 text-yellow-500" />
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-4 bg-card border border-border">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="signals">Signals</TabsTrigger>
            <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
            <TabsTrigger value="leaderboard">Rank</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <SentimentChart />
              </div>
              <div>
                <NewsFeed />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="signals" className="mt-6">
            <SignalBoard />
          </TabsContent>

          <TabsContent value="portfolio" className="mt-6">
            <PortfolioTracker />
          </TabsContent>

          <TabsContent value="leaderboard" className="mt-6">
            <Leaderboard />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
