import type { LucideIcon } from 'lucide-react'

interface PageHeaderProps {
  title: string
  subtitle?: string
  actions?: React.ReactNode
}

export function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-4 mb-5">
      <div>
        <h1 className="text-2xl tracking-[-.03em] m-0">{title}</h1>
        {subtitle && <p className="text-muted text-xs mt-1.5 mb-0">{subtitle}</p>}
      </div>
      {actions && <div className="flex gap-2 flex-shrink-0">{actions}</div>}
    </div>
  )
}

interface MetricCardProps {
  label: string
  value: string
  delta?: string
  deltaPositive?: boolean
  icon: LucideIcon
}

export function MetricCard({ label, value, delta, deltaPositive = true, icon: Icon }: MetricCardProps) {
  return (
    <div className="c9-metric p-4">
      <div className="flex items-center justify-between text-muted text-[10px]">
        <span>{label}</span>
        <div className="w-[30px] h-[30px] rounded-[9px] grid place-items-center bg-primary/16">
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <div className="text-[22px] font-extrabold my-3">{value}</div>
      {delta && (
        <div className={`text-[9px] ${deltaPositive ? 'text-success' : 'text-danger'}`}>
          {deltaPositive ? '↑' : '↓'} {delta}
        </div>
      )}
    </div>
  )
}

interface CardProps {
  title?: string
  subtitle?: string
  action?: React.ReactNode
  children: React.ReactNode
  className?: string
  flush?: boolean
}

export function Card({ title, subtitle, action, children, className = '', flush = false }: CardProps) {
  return (
    <div className={`${flush ? 'c9-card-flush' : 'c9-card'} ${className}`}>
      {title && (
        <div className="flex justify-between items-center mb-3.5">
          <div>
            <h3 className="text-[12px] m-0">{title}</h3>
            {subtitle && <span className="text-[10px] text-muted">{subtitle}</span>}
          </div>
          {action}
        </div>
      )}
      {children}
    </div>
  )
}

interface StatusBadgeProps {
  status: 'published' | 'draft' | 'review'
  label: string
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const classes = {
    published: 'c9-status c9-status-published',
    draft: 'c9-status c9-status-draft',
    review: 'c9-status c9-status-review',
  }
  return <span className={classes[status]}>{label}</span>
}

interface EmptyStateProps {
  title: string
  description: string
  action?: React.ReactNode
  icon?: LucideIcon
}

export function EmptyState({ title, description, action, icon: Icon }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      {Icon && (
        <div className="w-14 h-14 rounded-2xl bg-primary/10 grid place-items-center mb-4">
          <Icon className="w-7 h-7 text-muted" />
        </div>
      )}
      <h3 className="text-base mb-1.5">{title}</h3>
      <p className="text-muted text-xs mb-4 max-w-xs">{description}</p>
      {action}
    </div>
  )
}

interface LoadingStateProps {
  rows?: number
}

export function LoadingState({ rows = 5 }: LoadingStateProps) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="c9-card animate-pulse flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-panel-3" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-1/3 bg-panel-3 rounded" />
            <div className="h-2 w-1/5 bg-panel-3 rounded" />
          </div>
          <div className="w-16 h-6 bg-panel-3 rounded-full" />
        </div>
      ))}
    </div>
  )
}
