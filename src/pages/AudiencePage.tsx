import { useState } from 'react'
import { PageHeader, MetricCard, Card, StatusBadge, EmptyState } from '@/components/ui'
import {
  Users,
  UserCheck,
  Crown,
  Zap,
  Plus,
  Search,
  Filter,
  Layers,
  ChevronRight,
  Sparkles,
} from 'lucide-react'

interface Follower {
  id: string
  name: string
  email: string
  country: string
  flag: string
  joined: string
  engagement: number
  tier: 'VIP' | 'Subscriber' | 'Regular' | 'Casual'
  avatar: string
}

interface Segment {
  id: string
  name: string
  description: string
  count: number
  type: 'Behavioral' | 'Transactional' | 'Geographic' | 'Engagement'
}

const sampleFollowers: Follower[] = [
  { id: '1', name: 'Tunde Bakare', email: 'tunde@example.com', country: 'Nigeria', flag: '🇳🇬', joined: 'Jul 12, 2026', engagement: 94, tier: 'VIP', avatar: 'TB' },
  { id: '2', name: 'Sarah Jenkins', email: 'sarah.j@example.com', country: 'United Kingdom', flag: '🇬🇧', joined: 'May 04, 2026', engagement: 88, tier: 'Subscriber', avatar: 'SJ' },
  { id: '3', name: 'David Chen', email: 'dchen@example.com', country: 'United States', flag: '🇺🇸', joined: 'Jun 21, 2026', engagement: 76, tier: 'Regular', avatar: 'DC' },
  { id: '4', name: 'Amara Diallo', email: 'amara.d@example.com', country: 'Senegal', flag: '🇸🇳', joined: 'Aug 01, 2026', engagement: 91, tier: 'VIP', avatar: 'AD' },
  { id: '5', name: 'Kwame Mensah', email: 'kwame@example.com', country: 'Ghana', flag: '🇬🇭', joined: 'Feb 18, 2026', engagement: 62, tier: 'Casual', avatar: 'KM' },
  { id: '6', name: 'Elena Rostova', email: 'elena@example.com', country: 'Germany', flag: '🇩🇪', joined: 'Jan 15, 2026', engagement: 83, tier: 'Subscriber', avatar: 'ER' },
]

const sampleSegments: Segment[] = [
  { id: '1', name: 'Top Streamers (>50 hrs)', description: 'Streamed catalog for over 50 hours in the past month', count: 1420, type: 'Behavioral' },
  { id: '2', name: 'Merch & Vinyl Buyers', description: 'Purchased physical goods or digital merch in Store', count: 520, type: 'Transactional' },
  { id: '3', name: 'West Africa Fanbase', description: 'Located in Nigeria, Ghana, Senegal, and Ivory Coast', count: 2150, type: 'Geographic' },
  { id: '4', name: 'At Risk (Inactive > 30d)', description: 'No stream or app interaction in the last 30 days', count: 380, type: 'Engagement' },
  { id: '5', name: 'Pre-Save Champions', description: 'Pre-saved 3+ upcoming single drops in a row', count: 890, type: 'Behavioral' },
]

export function AudiencePage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTier, setSelectedTier] = useState<string>('all')

  const filteredFollowers = sampleFollowers.filter((f) => {
    const matchesSearch = f.name.toLowerCase().includes(searchTerm.toLowerCase()) || f.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTier = selectedTier === 'all' || f.tier.toLowerCase() === selectedTier.toLowerCase()
    return matchesSearch && matchesTier
  })

  return (
    <div className="space-y-5">
      <PageHeader
        title="Audience"
        subtitle="Understand and grow your fanbase"
        actions={
          <button className="c9-btn c9-btn-primary flex items-center gap-1.5">
            <Plus className="w-3.5 h-3.5" />
            Create Segment
          </button>
        }
      />

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <MetricCard label="Followers" value="4.5K" delta="22.3% vs last month" deltaPositive={true} icon={Users} />
        <MetricCard label="Subscribers" value="1.2K" delta="14.8% vs last month" deltaPositive={true} icon={UserCheck} />
        <MetricCard label="VIP Fans" value="340" delta="8.2% vs last month" deltaPositive={true} icon={Crown} />
        <MetricCard label="Engagement Rate" value="68%" delta="5.4% vs last month" deltaPositive={true} icon={Zap} />
      </div>

      {/* Two-column layout: Followers Table (left) & Segments list (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
        {/* Followers List */}
        <div className="lg:col-span-7 space-y-3.5">
          <Card
            title="Fan Directory"
            subtitle="Detailed CRM profile data & engagement history"
            flush
          >
            <div className="p-3 border-b border-line flex flex-wrap items-center justify-between gap-2 bg-panel-2/30">
              <div className="relative flex-1 min-w-[180px]">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-muted" />
                <input
                  type="text"
                  placeholder="Search fan name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full h-8 bg-panel border border-line rounded-[8px] pl-8 pr-3 text-xs outline-none focus:border-primary/50 text-foreground placeholder:text-muted"
                />
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <Filter className="w-3 h-3 text-muted" />
                <select
                  value={selectedTier}
                  onChange={(e) => setSelectedTier(e.target.value)}
                  className="bg-panel border border-line rounded-[8px] px-2 py-1 text-xs text-foreground outline-none cursor-pointer"
                >
                  <option value="all">All Tiers</option>
                  <option value="vip">VIP</option>
                  <option value="subscriber">Subscriber</option>
                  <option value="regular">Regular</option>
                  <option value="casual">Casual</option>
                </select>
              </div>
            </div>

            {filteredFollowers.length === 0 ? (
              <EmptyState
                icon={Users}
                title="No Fans Match Search"
                description="Try clearing your search query or selecting a different tier filter."
                action={
                  <button onClick={() => { setSearchTerm(''); setSelectedTier('all'); }} className="c9-btn">
                    Reset Filters
                  </button>
                }
              />
            ) : (
              <div className="overflow-x-auto">
                <table className="c9-table">
                  <thead>
                    <tr>
                      <th>Fan Name</th>
                      <th>Country</th>
                      <th>Joined</th>
                      <th>Engagement</th>
                      <th>Tier</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredFollowers.map((f) => (
                      <tr key={f.id} className="hover:bg-panel-2/50 transition-colors">
                        <td>
                          <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-primary/30 to-cyan/30 border border-primary/20 grid place-items-center text-[10px] font-bold text-foreground">
                              {f.avatar}
                            </div>
                            <div>
                              <div className="font-semibold text-[11px] text-foreground">{f.name}</div>
                              <div className="text-[9px] text-muted">{f.email}</div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="flex items-center gap-1.5 text-[10px]">
                            <span>{f.flag}</span>
                            <span>{f.country}</span>
                          </span>
                        </td>
                        <td className="text-muted text-[10px]">{f.joined}</td>
                        <td>
                          <div className="flex items-center gap-2">
                            <div className="w-12 h-1.5 bg-panel-3 rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full bg-cyan"
                                style={{ width: `${f.engagement}%` }}
                              />
                            </div>
                            <span className="font-bold text-[10px] text-foreground">{f.engagement}%</span>
                          </div>
                        </td>
                        <td>
                          <StatusBadge
                            status={f.tier === 'VIP' || f.tier === 'Subscriber' ? 'published' : f.tier === 'Regular' ? 'review' : 'draft'}
                            label={f.tier}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </div>

        {/* Segments List */}
        <div className="lg:col-span-5 space-y-3.5">
          <Card
            title="Audience Segments"
            subtitle="Targeted fanbase cohorts for marketing & drops"
            action={
              <span className="text-[10px] text-cyan flex items-center gap-1 cursor-pointer hover:underline">
                <Layers className="w-3 h-3" /> Manage All
              </span>
            }
          >
            <div className="space-y-2.5 pt-1">
              {sampleSegments.map((s) => (
                <div
                  key={s.id}
                  className="p-3 bg-panel-2/60 border border-line rounded-xl hover:border-primary/40 transition-all cursor-pointer group"
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div>
                      <h4 className="text-xs font-semibold text-foreground group-hover:text-cyan transition-colors">
                        {s.name}
                      </h4>
                      <p className="text-[10px] text-muted line-clamp-1 mt-0.5">{s.description}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted group-hover:text-foreground transition-colors flex-shrink-0 mt-0.5" />
                  </div>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-line/60">
                    <span className="text-[10px] font-bold text-foreground">
                      {s.count.toLocaleString()} <span className="text-muted font-normal">members</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20 text-[9px] font-medium text-primary">
                      {s.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 bg-panel-3/50 border border-line rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan" />
                <span className="text-[10px] text-foreground font-medium">Smart AI Auto-Segmentation</span>
              </div>
              <button className="c9-btn text-[10px] py-1 px-2.5">Enable</button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
