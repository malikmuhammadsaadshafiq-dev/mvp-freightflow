'use client'

import { cn } from '@/lib/utils'

interface StatsCardProps {
  title: string
  value: string | number
  subtitle?: string
  trend?: 'up' | 'down' | 'neutral'
  trendValue?: string
  icon: React.ReactNode
}

export function StatsCard({ title, value, subtitle, trend, trendValue, icon }: StatsCardProps) {
  const trendColors = {
    up: 'text-success',
    down: 'text-error',
    neutral: 'text-text-secondary',
  }

  return (
    <div className="bg-bg-raised border border-border-default rounded-lg p-4 hover:border-border-strong transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-text-secondary text-xs font-medium uppercase tracking-wider mb-1">{title}</p>
          <p className="text-2xl font-semibold text-text-primary tabular-nums">{value}</p>
          {subtitle && <p className="text-text-tertiary text-xs mt-1">{subtitle}</p>}
          {trend && trendValue && (
            <p className={cn('text-xs mt-2 font-medium', trendColors[trend])}>
              {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'} {trendValue}
            </p>
          )}
        </div>
        <div className="p-2 bg-bg-base rounded-md border border-border-default text-accent">
          {icon}
        </div>
      </div>
    </div>
  )
}