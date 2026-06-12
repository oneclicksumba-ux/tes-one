import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react'

interface StatsCardProps {
  title: string
  value: string
  change: string
  icon: LucideIcon
  color: string
  bgColor: string
}

export function StatsCard({ title, value, change, icon: Icon, color, bgColor }: StatsCardProps) {
  const isPositive = change.startsWith('+')

  return (
    <div className="group relative bg-card border border-border/50 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-border/80 transition-all duration-300">
      {/* Background glow effect */}
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-5 rounded-xl transition-opacity`} />

      <div className="relative flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold text-foreground mt-2">{value}</p>
          <div className="flex items-center gap-1 mt-3">
            {isPositive ? (
              <TrendingUp className="w-4 h-4 text-accent" />
            ) : (
              <TrendingDown className="w-4 h-4 text-destructive" />
            )}
            <span className={`text-sm font-medium ${isPositive ? 'text-accent' : 'text-destructive'}`}>
              {change}
            </span>
            <span className="text-xs text-muted-foreground">from last month</span>
          </div>
        </div>

        {/* Icon */}
        <div className={`w-12 h-12 ${bgColor} rounded-lg flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-primary" />
        </div>
      </div>
    </div>
  )
}
