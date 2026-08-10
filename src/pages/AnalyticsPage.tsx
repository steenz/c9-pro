import { useState } from 'react'
import { PageHeader, MetricCard, Card, StatusBadge, EmptyState } from '@/components/ui'
import {
  Headphones,
  Activity,
  DollarSign,
  Download,
  Users,
  Calendar,
  Sparkles,
  Smartphone,
  Monitor,
  Tablet,
  Globe,
  ArrowUpRight,
  Filter,
} from 'lucide-react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
} from 'recharts'

const performanceData = [
  { month: 'Jan', streams: 12400, listeners: 3200, revenue: 1200 },
  { month: 'Feb', streams: 15800, listeners: 4100, revenue: 1600 },
  { month: 'Mar', streams: 14200, listeners: 3900, revenue: 1450 },
  { month: 'Apr', streams: 18500, listeners: 5200, revenue: 2100 },
  { month: 'May', streams: 21000, listeners: 6400, revenue: 2800 },
  { month: 'Jun', streams: 19800, listeners: 5900, revenue: 2500 },
  { month: 'Jul', streams: 24500, listeners: 7800, revenue: 3400 },
  { month: 'Aug', streams: 28200, listeners: 9100, revenue: 4200 },
]

const countryData = [
  { country: 'Nigeria', flag: '🇳🇬', listeners: '5.8K', pct: 41, growth: '+18%' },
  { country: 'United States', flag: '🇺🇸', listeners: '3.2K', pct: 23, growth: '+12%' },
  { country: 'United Kingdom', flag: '🇬🇧', listeners: '2.1K', pct: 15, growth: '+8%' },
  { country: 'Ghana', flag: '🇬🇭', listeners: '1.8K', pct: 13, growth: '+24%' },
  { country: 'South Africa', flag: '🇿🇦', listeners: '1.3K', pct: 8, growth: '+15%' },
]

const deviceData = [
  { device: 'Mobile', icon: Smartphone, share: '64%', count: '9.1K', pct: 64, color: '#7c3aed' },
  { device: 'Desktop', icon: Monitor, share: '26%', count: '3.7K', pct: 26, color: '#06b6d4' },
  { device: 'Tablet', icon: Tablet, share: '10%', count: '1.4K', pct: 10, color: '#3b82f6' },
]

const chartTooltipStyle = {
  backgroundColor: '#0c1727',
  border: '1px solid rgba(148,163,184,.14)',
  borderRadius: '10px',
  fontSize: '11px',
  color: '#f5f7fb',
}

export function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('8m')
  const [viewMode, setViewMode] = useState<'overview' | 'empty'>('overview')

  return (
    <div className="space-y-5">
      <PageHeader
        title="Analytics"
        subtitle="Deep insights into your performance"
        actions={
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-panel border border-line rounded-[10px] px-2.5 py-1">
              <Calendar className="w-3.5 h-3.5 text-muted mr-2" />
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="bg-transparent text-xs text-foreground outline-none cursor-pointer py-1"
              >
                <option value="30d" className="bg-[#0c1727] text-foreground">Last 30 Days</option>
                <option value="8m" className="bg-[#0c1727] text-foreground">Last 8 Months</option>
                <option value="1y" className="bg-[#0c1727] text-foreground">Last Year</option>
                <option value="all" className="bg-[#0c1727] text-foreground">All Time</option>
              </select>
            </div>
            <button
              onClick={() => setViewMode(viewMode === 'overview' ? 'empty' : 'overview')}
              className="c9-btn flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              Export
            </button>
          </div>
        }
      />

      {viewMode === 'empty' ? (
        <Card>
          <EmptyState
            icon={Filter}
            title="No Filtered Analytics Found"
            description="No streaming or listener data matches your custom filter criteria. Try resetting your date range."
            action={
              <button onClick={() => setViewMode('overview')} className="c9-btn c9-btn-primary">
                Reset Filters
              </button>
            }
          />
        </Card>
      ) : (
        <>
          {/* 5 Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            <MetricCard label="Listeners" value="14.2K" delta="12.5% vs last period" deltaPositive={true} icon={Headphones} />
            <MetricCard label="Streams" value="128K" delta="18.3% vs last period" deltaPositive={true} icon={Activity} />
            <MetricCard label="Revenue" value="$8.2K" delta="14.1% vs last period" deltaPositive={true} icon={DollarSign} />
            <MetricCard label="Downloads" value="42K" delta="9.4% vs last period" deltaPositive={true} icon={Download} />
            <MetricCard label="Followers" value="4.5K" delta="22.3% vs last period" deltaPositive={true} icon={Users} />
          </div>

          {/* Performance Area Chart */}
          <Card
            title="Performance Trends"
            subtitle="Monthly stream volume & unique listener trajectory over the last 8 months"
            action={
              <div className="flex items-center gap-3 text-[10px] text-muted">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#7c3aed]" /> Streams
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#06b6d4]" /> Listeners
                </span>
              </div>
            }
          >
            <div className="h-[280px] w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="#7c3aed" stopOpacity={0.01} />
                    </linearGradient>
                    <linearGradient id="cyanGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#06b6d4" stopOpacity={0.01} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.08)" vertical={false} />
                  <XAxis dataKey="month" stroke="#708198" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#708198" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Area
                    type="monotone"
                    dataKey="streams"
                    name="Streams"
                    stroke="#7c3aed"
                    strokeWidth={2.5}
                    fill="url(#purpleGradient)"
                  />
                  <Area
                    type="monotone"
                    dataKey="listeners"
                    name="Listeners"
                    stroke="#06b6d4"
                    strokeWidth={2}
                    fill="url(#cyanGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Two Column Section: Geography & Devices */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
            {/* Geography */}
            <Card
              title="Geographic Distribution"
              subtitle="Top countries driving your catalog streams"
              action={
                <span className="text-[10px] text-cyan flex items-center gap-1 cursor-pointer hover:underline">
                  <Globe className="w-3 h-3" /> World Map
                </span>
              }
            >
              <div className="space-y-3.5 pt-1">
                {countryData.map((c) => (
                  <div key={c.country} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="text-base">{c.flag}</span>
                        <span className="font-medium text-foreground text-[11px]">{c.country}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-muted text-[10px]">{c.listeners} listeners</span>
                        <span className="text-success text-[10px] font-bold">{c.growth}</span>
                        <span className="font-semibold text-foreground text-[11px] w-8 text-right">{c.pct}%</span>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-panel-3 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#7c3aed] to-[#06b6d4] transition-all duration-500"
                        style={{ width: `${c.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Devices */}
            <Card
              title="Device Breakdown"
              subtitle="Hardware platforms used by your listener fanbase"
            >
              <div className="space-y-4 pt-1">
                {deviceData.map((d) => {
                  const Icon = d.icon
                  return (
                    <div key={d.device} className="p-3 bg-panel-2/60 border border-line rounded-xl space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-primary/12 grid place-items-center text-primary">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="font-semibold text-xs text-foreground">{d.device}</div>
                            <div className="text-[10px] text-muted">{d.count} active devices</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-base font-extrabold text-foreground">{d.share}</span>
                        </div>
                      </div>
                      <div className="w-full h-2 bg-panel-3 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{ width: `${d.pct}%`, backgroundColor: d.color }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </Card>
          </div>

          {/* AI Insight Card */}
          <div className="border border-primary/30 bg-gradient-to-r from-panel-2 via-[#11192e] to-panel-2 p-4 rounded-xl shadow-card relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
            <div className="flex items-start gap-3.5 relative z-10">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#06b6d4] grid place-items-center flex-shrink-0 shadow-primary-glow">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-foreground">AI Performance Insight</h3>
                    <StatusBadge status="published" label="Verified Pattern" />
                  </div>
                  <span className="text-[10px] text-muted">Updated 10m ago</span>
                </div>
                <p className="text-xs text-[#b8c7db] leading-relaxed">
                  Streams surged by <b className="text-cyan">+24% in Nigeria and West Africa</b> following your weekend release. Mobile listening accounts for <b className="text-foreground">64%</b> of total streams, peaking between <b className="text-foreground">8 PM – 11 PM GMT</b>. Recommend launching a localized TikTok clip challenge and push notification campaign targeting peak weekend hours to boost catalog conversions by an estimated 15%.
                </p>
                <div className="pt-2 flex items-center gap-3">
                  <button className="c9-btn c9-btn-primary py-1.5 px-3 text-[10px] flex items-center gap-1">
                    Apply Campaign Strategy <ArrowUpRight className="w-3 h-3" />
                  </button>
                  <button className="text-[10px] text-muted hover:text-foreground transition-colors">
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
