'use client'

import { Card } from '@/components/ui/card'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'

const data = [
  { time: '00:00', sentiment: 0.45, volume: 120 },
  { time: '04:00', sentiment: 0.52, volume: 190 },
  { time: '08:00', sentiment: 0.62, volume: 150 },
  { time: '12:00', sentiment: 0.58, volume: 220 },
  { time: '16:00', sentiment: 0.71, volume: 250 },
  { time: '20:00', sentiment: 0.68, volume: 210 },
  { time: '24:00', sentiment: 0.73, volume: 190 },
]

export default function SentimentChart() {
  return (
    <Card className="bg-card border-border p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-foreground">Sentiment Trend</h2>
        <p className="text-sm text-muted-foreground mt-1">Real-time sentiment analysis (24h)</p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorSentiment" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px' }} />
          <YAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px' }} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'hsl(var(--card))', 
              border: '1px solid hsl(var(--border))',
              borderRadius: '8px'
            }}
            labelStyle={{ color: 'hsl(var(--foreground))' }}
          />
          <Area type="monotone" dataKey="sentiment" stroke="hsl(var(--primary))" fill="url(#colorSentiment)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-border">
        <div>
          <p className="text-xs text-muted-foreground">Average</p>
          <p className="text-lg font-bold text-foreground">0.61</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Peak</p>
          <p className="text-lg font-bold text-accent">0.73</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Low</p>
          <p className="text-lg font-bold text-foreground">0.45</p>
        </div>
      </div>
    </Card>
  )
}
