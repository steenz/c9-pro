import { useState } from 'react'
import { PageHeader, MetricCard, Card, StatusBadge, EmptyState } from '@/components/ui'
import {
  DollarSign,
  Repeat,
  Radio,
  Gift,
  Plus,
  Wallet,
  ArrowUpRight,
  ShieldCheck,
  TrendingUp,
  Filter,
} from 'lucide-react'
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

interface RevenueSource {
  id: string
  name: string
  type: string
  monthlyAmount: string
  status: 'published' | 'review' | 'draft'
  statusLabel: string
  growth: string
}

const revenueData = [
  { name: 'Subscriptions', value: 12000, color: '#7c3aed', pct: '48.4%' },
  { name: 'Ad Royalties', value: 6200, color: '#06b6d4', pct: '25.0%' },
  { name: 'Merch & Store', value: 5200, color: '#3b82f6', pct: '21.0%' },
  { name: 'Tips & Donations', value: 1400, color: '#22c55e', pct: '5.6%' },
]

const revenueSourcesList: RevenueSource[] = [
  {
    id: '1',
    name: 'Fan Club Subscription Tiers',
    type: 'Recurring Monthly Membership',
    monthlyAmount: '$12,000.00',
    status: 'published',
    statusLabel: 'Active',
    growth: '+12.2%',
  },
  {
    id: '2',
    name: 'DSP Streaming Royalties (Spotify/Apple)',
    type: 'Digital Music Distribution',
    monthlyAmount: '$6,200.00',
    status: 'published',
    statusLabel: 'Active',
    growth: '+8.4%',
  },
  {
    id: '3',
    name: 'Official Merch & Physical Goods',
    type: 'E-commerce Direct Sales',
    monthlyAmount: '$5,200.00',
    status: 'published',
    statusLabel: 'Active',
    growth: '+15.1%',
  },
  {
    id: '4',
    name: 'Live Stream Fan Badges & Tips',
    type: 'Direct Fan Contributions',
    monthlyAmount: '$1,400.00',
    status: 'published',
    statusLabel: 'Active',
    growth: '+24.1%',
  },
  {
    id: '5',
    name: 'Brand Sync & Commercial Licensing',
    type: 'Media Sync & Placements',
    monthlyAmount: '$0.00',
    status: 'review',
    statusLabel: 'In Review',
    growth: '0%',
  },
]

const chartTooltipStyle = {
  backgroundColor: '#0c1727',
  border: '1px solid rgba(148,163,184,.14)',
  borderRadius: '10px',
  fontSize: '11px',
  color: '#f5f7fb',
}

export function MonetizationPage() {
  const [filter, setFilter] = useState<'all' | 'active' | 'review'>('all')

  const filteredSources = revenueSourcesList.filter((s) => {
    if (filter === 'active') return s.status === 'published'
    if (filter === 'review') return s.status === 'review'
    return true
  })

  return (
    <div className="space-y-5">
      <PageHeader
        title="Monetization"
        subtitle="Revenue streams and earnings"
        actions={
          <div className="flex items-center gap-2">
            <button className="c9-btn flex items-center gap-1.5">
              <Wallet className="w-3.5 h-3.5" /> Payout Settings
            </button>
            <button className="c9-btn c9-btn-primary flex items-center gap-1.5">
              <Plus className="w-3.5 h-3.5" /> Add Revenue Source
            </button>
          </div>
        }
      />

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <MetricCard label="Total Revenue" value="$24.8K" delta="18.6% vs last month" deltaPositive={true} icon={DollarSign} />
        <MetricCard label="Subscriptions" value="$12K" delta="12.2% vs last month" deltaPositive={true} icon={Repeat} />
        <MetricCard label="Ads" value="$6.2K" delta="8.4% vs last month" deltaPositive={true} icon={Radio} />
        <MetricCard label="Tips" value="$1.4K" delta="24.1% vs last month" deltaPositive={true} icon={Gift} />
      </div>

      {/* Two column: Pie/Donut breakdown (left) & Revenue Sources list (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
        {/* Revenue Breakdown Donut Chart */}
        <div className="lg:col-span-5 space-y-3.5">
          <Card
            title="Revenue Breakdown"
            subtitle="Monthly gross share across active income channels"
          >
            <div className="h-[260px] w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={revenueData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={95}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {revenueData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(12,23,39,0.8)" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={chartTooltipStyle} formatter={(val: number) => `$${val.toLocaleString()}`} />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    formatter={(value) => <span className="text-[10px] text-[#c9d5e5]">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-2 space-y-2 pt-3 border-t border-line">
              {revenueData.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-foreground text-[11px] font-medium">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-muted text-[10px]">{item.pct}</span>
                    <span className="font-bold text-foreground text-[11px]">${item.value.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Revenue Sources List */}
        <div className="lg:col-span-7 space-y-3.5">
          <Card
            title="Revenue Sources"
            subtitle="Connected income streams & recurring payment channels"
            flush
          >
            <div className="p-3 border-b border-line flex items-center justify-between bg-panel-2/30">
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-muted">Status:</span>
                <div className="flex gap-1">
                  {(['all', 'active', 'review'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => setFilter(st)}
                      className={`px-2.5 py-0.5 rounded-[8px] text-[10px] font-semibold capitalize transition-all ${
                        filter === st
                          ? 'bg-primary text-white'
                          : 'bg-panel border border-line text-muted hover:text-foreground'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
              <span className="text-[10px] text-muted">{filteredSources.length} streams</span>
            </div>

            {filteredSources.length === 0 ? (
              <EmptyState
                icon={Filter}
                title="No Revenue Sources Found"
                description="There are no revenue streams matching your chosen status filter."
                action={
                  <button onClick={() => setFilter('all')} className="c9-btn">
                    Reset Filter
                  </button>
                }
              />
            ) : (
              <div className="divide-y divide-line">
                {filteredSources.map((source) => (
                  <div
                    key={source.id}
                    className="p-3.5 hover:bg-panel-2/50 transition-colors flex items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5 flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-xs text-foreground truncate">{source.name}</h4>
                        <StatusBadge status={source.status} label={source.statusLabel} />
                      </div>
                      <p className="text-[10px] text-muted">{source.type}</p>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <div className="text-xs font-bold text-foreground">{source.monthlyAmount}</div>
                      <div className="text-[9px] text-success font-medium flex items-center justify-end gap-0.5">
                        <TrendingUp className="w-2.5 h-2.5" />
                        {source.growth}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Quick Payout Callout */}
          <div className="p-3.5 bg-panel-2/60 border border-line rounded-xl flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-success/10 border border-success/20 grid place-items-center text-success">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-foreground">Available Payout Balance: $12,420.00</div>
                <div className="text-[10px] text-muted">Auto-payout scheduled for Friday, Aug 14</div>
              </div>
            </div>
            <button className="c9-btn c9-btn-cyan text-[10px] py-1.5 px-3 flex items-center gap-1">
              Withdraw Now <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
