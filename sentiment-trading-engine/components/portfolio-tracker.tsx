'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import { TrendingUp } from 'lucide-react'

const positions = [
  { symbol: 'NVDA', shares: 45, entryPrice: 120.5, currentPrice: 128.45, value: 5780.25, change: 6.5 },
  { symbol: 'TSLA', shares: 20, entryPrice: 240, currentPrice: 245.32, value: 4906.4, change: 2.2 },
  { symbol: 'GOOGL', shares: 30, entryPrice: 152, currentPrice: 156.78, value: 4703.4, change: 3.1 },
  { symbol: 'META', shares: 15, entryPrice: 500, currentPrice: 512.34, value: 7685.1, change: 2.5 },
]

const portfolioData = [
  { name: 'NVDA', value: 5780, fill: 'hsl(var(--chart-1))' },
  { name: 'TSLA', value: 4906, fill: 'hsl(var(--chart-2))' },
  { name: 'GOOGL', value: 4703, fill: 'hsl(var(--chart-3))' },
  { name: 'META', value: 7685, fill: 'hsl(var(--chart-4))' },
]

const performanceData = [
  { date: 'Day 1', returns: 2.1 },
  { date: 'Day 2', returns: 2.8 },
  { date: 'Day 3', returns: 2.4 },
  { date: 'Day 4', returns: 3.2 },
  { date: 'Day 5', returns: 4.1 },
  { date: 'Day 6', returns: 5.2 },
  { date: 'Day 7', returns: 5.2 },
]

export default function PortfolioTracker() {
  const totalValue = positions.reduce((sum, p) => sum + p.value, 0)
  const totalGain = positions.reduce((sum, p) => sum + (p.value - p.shares * p.entryPrice), 0)
  const avgReturn = (totalGain / (totalValue - totalGain)) * 100

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border p-4">
          <p className="text-sm text-muted-foreground mb-1">Portfolio Value</p>
          <p className="text-2xl font-bold text-foreground">${totalValue.toFixed(2)}</p>
          <p className="text-xs text-green-500 mt-2">↑ From $20,000</p>
        </Card>
        <Card className="bg-card border-border p-4">
          <p className="text-sm text-muted-foreground mb-1">Total Gain</p>
          <p className="text-2xl font-bold text-green-500">${totalGain.toFixed(2)}</p>
          <p className="text-xs text-muted-foreground mt-2">3.4% return</p>
        </Card>
        <Card className="bg-card border-border p-4">
          <p className="text-sm text-muted-foreground mb-1">Open Positions</p>
          <p className="text-2xl font-bold text-foreground">{positions.length}</p>
          <p className="text-xs text-muted-foreground mt-2">4 active trades</p>
        </Card>
        <Card className="bg-card border-border p-4">
          <p className="text-sm text-muted-foreground mb-1">Win Rate</p>
          <p className="text-2xl font-bold text-accent">78%</p>
          <p className="text-xs text-muted-foreground mt-2">32/41 trades won</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border-border p-6">
          <h3 className="text-lg font-bold text-foreground mb-4">Asset Allocation</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={portfolioData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: $${(value/1000).toFixed(1)}k`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {portfolioData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card className="bg-card border-border p-6">
          <h3 className="text-lg font-bold text-foreground mb-4">Performance (7 Days)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px' }} />
              <YAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))', 
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px'
                }}
              />
              <Line type="monotone" dataKey="returns" stroke="hsl(var(--accent))" strokeWidth={2} dot={{ fill: 'hsl(var(--accent))' }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card className="bg-card border-border p-6">
        <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          Open Positions
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-border">
              <tr>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Symbol</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Shares</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Entry Price</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Current Price</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Value</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Change</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {positions.map((position) => (
                <tr key={position.symbol} className="hover:bg-background/50 transition">
                  <td className="py-3 px-4 font-medium text-foreground">{position.symbol}</td>
                  <td className="py-3 px-4 text-foreground">{position.shares}</td>
                  <td className="py-3 px-4 text-muted-foreground">${position.entryPrice.toFixed(2)}</td>
                  <td className="py-3 px-4 text-foreground font-medium">${position.currentPrice.toFixed(2)}</td>
                  <td className="py-3 px-4 text-foreground font-medium">${position.value.toFixed(2)}</td>
                  <td className="py-3 px-4">
                    <Badge variant="default" className="bg-green-500/20 text-green-500 border-green-500/30">
                      +{position.change}%
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
