'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MessageCircle } from 'lucide-react'

const news = [
  {
    id: 1,
    title: 'Tech stocks surge on AI announcement',
    sentiment: 0.85,
    source: 'Reuters',
    time: '2h ago',
    category: 'earnings'
  },
  {
    id: 2,
    title: 'Market volatility index climbs',
    sentiment: -0.45,
    source: 'Bloomberg',
    time: '1h ago',
    category: 'macro'
  },
  {
    id: 3,
    title: 'Fed signals rate pause',
    sentiment: 0.62,
    source: 'CNBC',
    time: '30m ago',
    category: 'policy'
  },
  {
    id: 4,
    title: 'Tesla reports Q4 earnings beat',
    sentiment: 0.78,
    source: 'MarketWatch',
    time: '15m ago',
    category: 'earnings'
  },
]

export default function NewsFeed() {
  return (
    <Card className="bg-card border-border p-6 h-full">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-primary" />
          News Feed
        </h3>
      </div>

      <div className="space-y-3">
        {news.map((item) => (
          <div key={item.id} className="p-3 rounded-lg bg-background/50 border border-border/50 hover:border-border transition cursor-pointer group">
            <div className="flex items-start gap-2 mb-2">
              <Badge variant={item.sentiment > 0.5 ? 'default' : 'destructive'} className="text-xs">
                {item.sentiment > 0 ? '+' : ''}{(item.sentiment * 100).toFixed(0)}%
              </Badge>
              <span className="text-xs text-muted-foreground">{item.time}</span>
            </div>
            <p className="text-sm text-foreground font-medium group-hover:text-primary transition line-clamp-2">
              {item.title}
            </p>
            <p className="text-xs text-muted-foreground mt-2">{item.source}</p>
          </div>
        ))}
      </div>
    </Card>
  )
}
