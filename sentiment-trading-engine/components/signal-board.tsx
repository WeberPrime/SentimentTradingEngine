'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ArrowUpRight, ArrowDownLeft, Zap } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const signals = [
  {
    id: 1,
    type: 'BUY',
    asset: 'NVDA',
    confidence: 0.94,
    price: '$128.45',
    reason: 'Positive earnings sentiment + bullish news',
    timestamp: '5m ago'
  },
  {
    id: 2,
    type: 'SELL',
    asset: 'TSLA',
    confidence: 0.87,
    price: '$245.32',
    reason: 'Bearish macro indicators detected',
    timestamp: '12m ago'
  },
  {
    id: 3,
    type: 'BUY',
    asset: 'GOOGL',
    confidence: 0.79,
    price: '$156.78',
    reason: 'Strong positive sentiment score',
    timestamp: '28m ago'
  },
  {
    id: 4,
    type: 'HOLD',
    asset: 'META',
    confidence: 0.65,
    price: '$512.34',
    reason: 'Mixed signals - waiting for confirmation',
    timestamp: '1h ago'
  },
]

const performanceData = [
  { type: 'BUY', count: 28, wins: 24 },
  { type: 'SELL', count: 18, wins: 15 },
  { type: 'HOLD', count: 12, wins: 9 },
]

export default function SignalBoard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 bg-card border-border p-6">
          <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
            <Zap className="w-5 h-5 text-accent" />
            Active Trading Signals
          </h2>

          <div className="space-y-3">
            {signals.map((signal) => (
              <div key={signal.id} className="flex items-start gap-4 p-4 rounded-lg bg-background/50 border border-border/50 hover:border-border transition">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    {signal.type === 'BUY' ? (
                      <ArrowUpRight className="w-5 h-5 text-green-500" />
                    ) : signal.type === 'SELL' ? (
                      <ArrowDownLeft className="w-5 h-5 text-red-500" />
                    ) : (
                      <Zap className="w-5 h-5 text-yellow-500" />
                    )}
                    <span className="font-bold text-foreground text-lg">{signal.asset}</span>
                    <Badge variant={signal.type === 'BUY' ? 'default' : signal.type === 'SELL' ? 'destructive' : 'secondary'}>
                      {signal.type}
                    </Badge>
                    <span className="text-sm text-muted-foreground ml-auto">{signal.timestamp}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{signal.reason}</p>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-foreground">Price: {signal.price}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">Confidence:</span>
                      <div className="w-24 h-2 bg-background rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all ${
                            signal.confidence > 0.85 ? 'bg-green-500' : signal.confidence > 0.7 ? 'bg-yellow-500' : 'bg-orange-500'
                          }`}
                          style={{ width: `${signal.confidence * 100}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-foreground">{(signal.confidence * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                </div>
                <Button size="sm" className="mt-1">Execute</Button>
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-card border-border p-6">
          <h3 className="text-lg font-bold text-foreground mb-4">Signal Performance</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="type" stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px' }} />
              <YAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))', 
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Bar dataKey="count" fill="hsl(var(--primary))" name="Total" />
              <Bar dataKey="wins" fill="hsl(var(--accent))" name="Wins" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  )
}
