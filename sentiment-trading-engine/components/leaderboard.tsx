'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Trophy, Flame } from 'lucide-react'

const leaderboard = [
  { rank: 1, name: 'AlexTrader', returns: 28.5, trades: 156, accuracy: 0.87, badge: 'legend' },
  { rank: 2, name: 'SentimentPro', returns: 25.3, trades: 142, accuracy: 0.84, badge: 'elite' },
  { rank: 3, name: 'DayTradeMaster', returns: 22.8, trades: 201, accuracy: 0.79, badge: 'elite' },
  { rank: 4, name: 'QuantumTrader', returns: 19.2, trades: 98, accuracy: 0.88, badge: 'pro' },
  { rank: 5, name: 'MarketGhost', returns: 17.6, trades: 124, accuracy: 0.82, badge: 'pro' },
  { rank: 6, name: 'ValueInvestor', returns: 15.4, trades: 67, accuracy: 0.85, badge: 'advanced' },
  { rank: 7, name: 'TechnoBot', returns: 12.9, trades: 189, accuracy: 0.76, badge: 'advanced' },
  { rank: 8, name: 'NeuralNet42', returns: 11.3, trades: 112, accuracy: 0.80, badge: 'intermediate' },
  { rank: 9, name: 'SilentRider', returns: 9.8, trades: 85, accuracy: 0.78, badge: 'intermediate' },
  { rank: 10, name: 'You (Current)', returns: 5.2, trades: 41, accuracy: 0.78, badge: 'beginner', highlight: true },
]

const badgeConfig = {
  legend: { color: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30', icon: '👑' },
  elite: { color: 'bg-purple-500/20 text-purple-500 border-purple-500/30', icon: '⭐' },
  pro: { color: 'bg-blue-500/20 text-blue-500 border-blue-500/30', icon: '🎯' },
  advanced: { color: 'bg-green-500/20 text-green-500 border-green-500/30', icon: '📈' },
  intermediate: { color: 'bg-cyan-500/20 text-cyan-500 border-cyan-500/30', icon: '⚡' },
  beginner: { color: 'bg-gray-500/20 text-gray-500 border-gray-500/30', icon: '🚀' },
}

export default function Leaderboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/30 p-6">
          <div className="flex items-center gap-3 mb-4">
            <Trophy className="w-6 h-6 text-yellow-500" />
            <h3 className="text-lg font-bold text-foreground">Top Trader</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-2">AlexTrader</p>
          <p className="text-2xl font-bold text-yellow-500">+28.5%</p>
        </Card>

        <Card className="bg-card border-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <Flame className="w-6 h-6 text-orange-500" />
            <h3 className="text-lg font-bold text-foreground">Best Accuracy</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-2">QuantumTrader</p>
          <p className="text-2xl font-bold text-orange-500">88%</p>
        </Card>

        <Card className="bg-card border-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">🏆</span>
            <h3 className="text-lg font-bold text-foreground">Your Rank</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-2">Position</p>
          <p className="text-2xl font-bold text-primary">#47 / 1,234</p>
        </Card>
      </div>

      <Card className="bg-card border-border p-6">
        <h2 className="text-2xl font-bold text-foreground mb-6">Global Leaderboard</h2>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 px-4 text-muted-foreground font-medium">Rank</th>
                <th className="text-left py-4 px-4 text-muted-foreground font-medium">Trader</th>
                <th className="text-right py-4 px-4 text-muted-foreground font-medium">Returns</th>
                <th className="text-right py-4 px-4 text-muted-foreground font-medium">Trades</th>
                <th className="text-right py-4 px-4 text-muted-foreground font-medium">Accuracy</th>
                <th className="text-left py-4 px-4 text-muted-foreground font-medium">Badge</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {leaderboard.map((trader) => (
                <tr 
                  key={trader.rank} 
                  className={`transition ${trader.highlight ? 'bg-primary/5 border-l-4 border-l-primary' : 'hover:bg-background/50'}`}
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground font-bold text-sm">
                      {trader.rank}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div>
                      <p className="font-bold text-foreground">{trader.name}</p>
                      <p className="text-xs text-muted-foreground">Active trader</p>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <p className="font-bold text-green-500">+{trader.returns}%</p>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <p className="text-foreground">{trader.trades}</p>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <p className="font-bold text-accent">{(trader.accuracy * 100).toFixed(0)}%</p>
                  </td>
                  <td className="py-4 px-4">
                    <Badge className={`${badgeConfig[trader.badge as keyof typeof badgeConfig].color} border`}>
                      {badgeConfig[trader.badge as keyof typeof badgeConfig].icon} {trader.badge}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-card border-border p-6">
          <h3 className="text-lg font-bold text-foreground mb-4">Weekly Challenges</h3>
          <div className="space-y-3">
            <div className="p-3 rounded-lg bg-background/50 border border-border/50">
              <div className="flex items-center justify-between mb-2">
                <p className="font-medium text-foreground">Win 5 Trades</p>
                <Badge variant="secondary">3/5</Badge>
              </div>
              <div className="w-full h-2 bg-background rounded-full overflow-hidden">
                <div className="h-full bg-accent" style={{ width: '60%' }} />
              </div>
            </div>
            <div className="p-3 rounded-lg bg-background/50 border border-border/50">
              <div className="flex items-center justify-between mb-2">
                <p className="font-medium text-foreground">Achieve 80%+ Accuracy</p>
                <Badge variant="secondary">78%</Badge>
              </div>
              <div className="w-full h-2 bg-background rounded-full overflow-hidden">
                <div className="h-full bg-yellow-500" style={{ width: '78%' }} />
              </div>
            </div>
            <div className="p-3 rounded-lg bg-background/50 border border-border/50">
              <div className="flex items-center justify-between mb-2">
                <p className="font-medium text-foreground">$500+ Profit</p>
                <Badge variant="secondary">$212</Badge>
              </div>
              <div className="w-full h-2 bg-background rounded-full overflow-hidden">
                <div className="h-full bg-green-500" style={{ width: '42%' }} />
              </div>
            </div>
          </div>
        </Card>

        <Card className="bg-card border-border p-6">
          <h3 className="text-lg font-bold text-foreground mb-4">Your Achievements</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: '🎯', label: '50+ Trades', unlocked: true },
              { icon: '⭐', label: 'High Accuracy', unlocked: true },
              { icon: '💰', label: 'Profit Master', unlocked: false },
              { icon: '🚀', label: 'Rocket Start', unlocked: true },
              { icon: '🏆', label: 'Top 100', unlocked: false },
              { icon: '⚡', label: 'Speed Trader', unlocked: false },
            ].map((achievement, idx) => (
              <div 
                key={idx}
                className={`p-4 rounded-lg border text-center transition ${
                  achievement.unlocked 
                    ? 'bg-accent/10 border-accent text-accent' 
                    : 'bg-background/50 border-border/50 text-muted-foreground opacity-50'
                }`}
              >
                <div className="text-2xl mb-2">{achievement.icon}</div>
                <p className="text-xs font-medium">{achievement.label}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
