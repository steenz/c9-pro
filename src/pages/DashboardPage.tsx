import { PageHeader, MetricCard, Card, StatusBadge } from '@/components/ui'
import { DollarSign, Activity, Headphones, Users, Wallet, Upload, Sparkles, BarChart3, ShoppingBag } from 'lucide-react'
import {
  LineChart, Line, AreaChart, Area,
  XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid,
} from 'recharts'
import { useNavigate } from 'react-router-dom'

const revenueData = [
  { month: 'Jan', revenue: 3200, streams: 12000 },
  { month: 'Feb', revenue: 4100, streams: 15000 },
  { month: 'Mar', revenue: 3800, streams: 14200 },
  { month: 'Apr', revenue: 5200, streams: 18500 },
  { month: 'May', revenue: 6100, streams: 21000 },
  { month: 'Jun', revenue: 5800, streams: 19800 },
  { month: 'Jul', revenue: 7300, streams: 24000 },
  { month: 'Aug', revenue: 8200, streams: 28000 },
]

const audienceData = [
  { month: 'Jan', followers: 1200 },
  { month: 'Feb', followers: 1450 },
  { month: 'Mar', followers: 1800 },
  { month: 'Apr', followers: 2100 },
  { month: 'May', followers: 2600 },
  { month: 'Jun', followers: 3100 },
  { month: 'Jul', followers: 3800 },
  { month: 'Aug', followers: 4500 },
]

const countryData = [
  { country: 'Nigeria', flag: '🇳🇬', count: 4500, pct: '42%' },
  { country: 'Ghana', flag: '🇬🇭', count: 2100, pct: '19%' },
  { country: 'UK', flag: '🇬🇧', count: 1600, pct: '15%' },
  { country: 'USA', flag: '🇺🇸', count: 1200, pct: '11%' },
  { country: 'South Africa', flag: '🇿🇦', count: 800, pct: '7%' },
]

const activityFeed = [
  { type: 'follower', text: 'New follower from Ghana', time: '2m ago' },
  { type: 'stream', text: '"Midnight Vibes" passed 10K streams', time: '18m ago' },
  { type: 'comment', text: 'New comment on "Lagos Nights"', time: '1h ago' },
  { type: 'release', text: 'Single "Oceans" scheduled for Friday', time: '3h ago' },
  { type: 'payment', text: 'Payout of $2,400 processed', time: '5h ago' },
]

const recentReleases = [
  { cover: '🌊', title: 'Oceans', artist: 'Campus Pro', status: 'published' as const, streams: '12.4K' },
  { cover: '🌃', title: 'Lagos Nights', artist: 'Campus Pro', status: 'published' as const, streams: '8.2K' },
  { cover: '🔥', title: 'Fire Anthem', artist: 'Campus Pro feat. Jay', status: 'draft' as const, streams: '—' },
]

const chartTooltipStyle = {
  backgroundColor: '#0c1727',
  border: '1px solid rgba(148,163,184,.14)',
  borderRadius: '10px',
  fontSize: '10px',
  color: '#f5f7fb',
}

export function DashboardPage() {
  const navigate = useNavigate()

  return (
    <div>
      <PageHeader
        title="Welcome back, Campus Pro"
        subtitle="Here's what's happening in your workspace today."
        actions={
          <>
            <button className="c9-btn flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5" /> Upload
            </button>
            <button
              onClick={() => navigate('/ai-studio')}
              className="c9-btn c9-btn-primary flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" /> Ask Leema
            </button>
          </>
        }
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-5 gap-3.5 mb-3.5">
        <MetricCard label="Revenue" value="$8,240" delta="12.4% vs last month" icon={DollarSign} />
        <MetricCard label="Streams" value="28.1K" delta="8.2% vs last month" icon={Activity} />
        <MetricCard label="Listeners" value="14.2K" delta="5.1% vs last month" icon={Headphones} />
        <MetricCard label="Followers" value="4.5K" delta="22.3% vs last month" icon={Users} />
        <MetricCard label="Balance" value="$12,420" delta="Available for payout" icon={Wallet} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-[1.45fr_.85fr] gap-3.5 mb-3.5">
        <Card title="Revenue Overview" subtitle="Last 8 months">
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.08)" vertical={false} />
                <XAxis dataKey="month" stroke="#708198" fontSize={9} tickLine={false} axisLine={false} />
                <YAxis stroke="#708198" fontSize={9} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#7c3aed"
                  strokeWidth={2}
                  fill="url(#revGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Audience Growth" subtitle="New followers per month">
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={audienceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.08)" vertical={false} />
                <XAxis dataKey="month" stroke="#708198" fontSize={9} tickLine={false} axisLine={false} />
                <YAxis stroke="#708198" fontSize={9} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Line
                  type="monotone"
                  dataKey="followers"
                  stroke="#06b6d4"
                  strokeWidth={2}
                  dot={{ fill: '#06b6d4', r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Countries + Activity */}
      <div className="grid grid-cols-[1.1fr_.9fr] gap-3.5 mb-3.5">
        <Card title="Top Countries" subtitle="Where your listeners are">
          <div className="space-y-3">
            {countryData.map((c) => (
              <div key={c.country} className="flex items-center gap-3">
                <span className="text-lg">{c.flag}</span>
                <span className="text-[11px] flex-1">{c.country}</span>
                <div className="w-[100px] h-[7px] bg-[#0a1422] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#7c3aed] to-[#06b6d4]"
                    style={{ width: c.pct }}
                  />
                </div>
                <span className="text-[9px] text-muted w-8 text-right">{c.count.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Recent Activity" subtitle="Latest events in your workspace">
          <div className="space-y-0">
            {activityFeed.map((a, i) => (
              <div key={i} className="flex gap-2.5 py-2.5 border-b border-line last:border-0">
                <div className="w-7 h-7 rounded-[9px] bg-cyan-glow grid place-items-center flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-cyan" />
                </div>
                <div className="flex-1">
                  <b className="text-[10px]">{a.text}</b>
                </div>
                <span className="text-[#64748b] text-[9px] whitespace-nowrap">{a.time}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Releases */}
      <Card title="Recent Releases" subtitle="Your latest music drops" flush className="mb-3.5">
        <table className="c9-table">
          <thead>
            <tr>
              <th>Release</th>
              <th>Artist</th>
              <th>Status</th>
              <th>Streams</th>
            </tr>
          </thead>
          <tbody>
            {recentReleases.map((r, i) => (
              <tr key={i}>
                <td>
                  <div className="flex items-center gap-2.5">
                    <div className="w-[38px] h-[38px] rounded-lg bg-gradient-to-br from-[#312e81] to-[#06b6d4] grid place-items-center text-base">
                      {r.cover}
                    </div>
                    <b className="text-[10px]">{r.title}</b>
                  </div>
                </td>
                <td className="text-muted text-[10px]">{r.artist}</td>
                <td><StatusBadge status={r.status} label={r.status === 'published' ? 'Published' : 'Draft'} /></td>
                <td className="text-[10px]">{r.streams}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Quick Actions */}
      <Card title="Quick Actions">
        <div className="grid grid-cols-6 gap-2">
          {[
            { label: 'Upload Music', icon: Music_Icon, path: '/music' },
            { label: 'Podcast', icon: Mic_Icon, path: '/podcasts' },
            { label: 'Go Live', icon: Radio_Icon, path: '/radio' },
            { label: 'AI Studio', icon: Sparkles, path: '/ai-studio' },
            { label: 'Analytics', icon: BarChart3, path: '/analytics' },
            { label: 'Store', icon: ShoppingBag, path: '/store' },
          ].map((a) => (
            <button
              key={a.label}
              onClick={() => navigate(a.path)}
              className="border border-line bg-white/[.02] rounded-xl p-2.5 text-center text-[#aab8ca] text-[9px] hover:bg-primary/10 transition-colors"
            >
              <div className="w-7 h-7 rounded-[9px] mx-auto mb-2 grid place-items-center bg-gradient-to-br from-[rgba(124,58,237,.25)] to-[rgba(6,182,212,.12)]">
                <a.icon className="w-3.5 h-3.5" />
              </div>
              {a.label}
            </button>
          ))}
        </div>
      </Card>
    </div>
  )
}

// inline icon references for the quick actions grid
import { Music as Music_Icon, Mic as Mic_Icon, Radio as Radio_Icon } from 'lucide-react'
