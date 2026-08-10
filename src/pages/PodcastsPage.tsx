import { useState } from 'react'
import { PageHeader, MetricCard, Card, StatusBadge } from '@/components/ui'
import {
  Radio,
  Headphones,
  Download,
  Users,
  Plus,
  Search,
  Clock,
  Play,
  Rss,
  Calendar,
  Share2,
  BarChart2,
  MoreHorizontal,
  CheckCircle,
} from 'lucide-react'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
} from 'recharts'

interface ShowCard {
  id: string
  title: string
  emoji: string
  gradient: string
  episodesCount: number
  subscribersCount: string
  downloadsCount: string
  status: 'published' | 'draft' | 'review'
  category: string
}

interface Episode {
  id: string
  title: string
  showTitle: string
  duration: string
  status: 'published' | 'draft' | 'review'
  publishedDate: string
  downloads: string
}

const sampleShows: ShowCard[] = [
  {
    id: 'show-1',
    title: 'The Lagos Conversation',
    emoji: '🎙️',
    gradient: 'from-[#7c3aed] to-[#ec4899]',
    episodesCount: 24,
    subscribersCount: '8.4K',
    downloadsCount: '48.5K',
    status: 'published',
    category: 'Technology & Culture',
  },
  {
    id: 'show-2',
    title: 'Afrobeat Stories',
    emoji: '🎧',
    gradient: 'from-[#06b6d4] to-[#2563eb]',
    episodesCount: 18,
    subscribersCount: '5.2K',
    downloadsCount: '26.2K',
    status: 'published',
    category: 'Music & Arts',
  },
  {
    id: 'show-3',
    title: 'Night Owls Podcast',
    emoji: '🌙',
    gradient: 'from-[#f59e0b] to-[#ef4444]',
    episodesCount: 5,
    subscribersCount: '1.1K',
    downloadsCount: '9.5K',
    status: 'draft',
    category: 'Lifestyle',
  },
]

const sampleFileAudio: Episode[] = [
  {
    id: 'ep-1',
    title: 'Episode 24: The Future of Afrobeats',
    showTitle: 'The Lagos Conversation',
    duration: '47:23',
    status: 'published',
    publishedDate: 'Aug 8, 2026',
    downloads: '3.2K',
  },
  {
    id: 'ep-2',
    title: 'Episode 23: Behind the Mix',
    showTitle: 'The Lagos Conversation',
    duration: '38:15',
    status: 'published',
    publishedDate: 'Aug 1, 2026',
    downloads: '2.8K',
  },
  {
    id: 'ep-3',
    title: 'Episode 18: Sampling in Modern Music',
    showTitle: 'Afrobeat Stories',
    duration: '52:41',
    status: 'published',
    publishedDate: 'Jul 30, 2026',
    downloads: '4.5K',
  },
  {
    id: 'ep-4',
    title: 'Episode 05: Late Night Vibes',
    showTitle: 'Night Owls Podcast',
    duration: '29:08',
    status: 'draft',
    publishedDate: '—',
    downloads: '—',
  },
  {
    id: 'ep-5',
    title: 'Episode 22: Producer Spotlight',
    showTitle: 'The Lagos Conversation',
    duration: '41:33',
    status: 'published',
    publishedDate: 'Jul 25, 2026',
    downloads: '3.9K',
  },
]

const downloadTrendData = [
  { month: 'Mar', downloads: 12400, subscribers: 8200 },
  { month: 'Apr', downloads: 15800, subscribers: 9100 },
  { month: 'May', downloads: 21200, subscribers: 9900 },
  { month: 'Jun', downloads: 28500, subscribers: 10800 },
  { month: 'Jul', downloads: 34100, subscribers: 11400 },
  { month: 'Aug', downloads: 41800, subscribers: 12100 },
]

const platformData = [
  { platform: 'Spotify', percentage: 48 },
  { platform: 'Apple Podcasts', percentage: 28 },
  { platform: 'YouTube', percentage: 14 },
  { platform: 'Web Player', percentage: 10 },
]

const chartTooltipStyle = {
  backgroundColor: '#0c1727',
  border: '1px solid rgba(148,163,184,.14)',
  borderRadius: '10px',
  fontSize: '10px',
  color: '#f5f7fb',
}

export function PodcastsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'published' | 'review' | 'draft'>('all')

  const filteredFileAudio = sampleFileAudio.filter((ep) => {
    const matchesSearch =
      ep.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ep.showTitle.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === 'all' || ep.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <PageHeader
        title="Podcasts"
        subtitle="Your shows, episodes, and distribution"
        actions={
          <>
            <button className="c9-btn flex items-center gap-1.5">
              <Plus className="w-3.5 h-3.5" />
              <span>Create Show</span>
            </button>
            <button className="c9-btn c9-btn-primary flex items-center gap-1.5">
              <Plus className="w-3.5 h-3.5" />
              <span>New Episode</span>
            </button>
          </>
        }
      />

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <MetricCard
          label="Shows"
          value="3"
          icon={Radio}
        />
        <MetricCard
          label="FileAudio"
          value="47"
          icon={Headphones}
        />
        <MetricCard
          label="Downloads"
          value="84.2K"
          delta="15%"
          deltaPositive={true}
          icon={Download}
        />
        <MetricCard
          label="Subscribers"
          value="12.1K"
          delta="22%"
          deltaPositive={true}
          icon={Users}
        />
      </div>

      {/* Recharts Analytics Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_.85fr] gap-3.5">
        <Card title="Download Growth" subtitle="Monthly downloads across all podcast shows">
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={downloadTrendData}>
                <defs>
                  <linearGradient id="podDownloads" x1="0" y1="0" x2="0" y2="1">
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
                  dataKey="downloads"
                  name="Downloads"
                  stroke="#7c3aed"
                  strokeWidth={2}
                  fill="url(#podDownloads)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Platform Distribution" subtitle="Audience share by streaming platform">
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={platformData} layout="vertical" margin={{ left: -10, right: 10 }}>
                <XAxis type="number" stroke="#708198" fontSize={9} tickLine={false} axisLine={false} />
                <YAxis dataKey="platform" type="category" stroke="#708198" fontSize={9} tickLine={false} axisLine={false} width={85} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Bar dataKey="percentage" name="Share %" fill="#06b6d4" radius={[0, 4, 4, 0]} barSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Podcast Shows Section */}
      <div>
        <div className="mb-3.5">
          <h2 className="text-sm font-bold text-white tracking-tight m-0">Podcast Shows</h2>
        </div>

        {/* Podcast Show Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {sampleShows.map((show) => (
            <Card
              key={show.id}
              flush
              className="flex flex-col group hover:border-primary/40 transition-all"
            >
              {/* Cover Art */}
              <div
                className={`relative h-32 bg-gradient-to-br ${show.gradient} grid place-items-center text-4xl border-b border-line overflow-hidden`}
              >
                <span>{show.emoji}</span>
                <div className="absolute top-3 right-3">
                  <StatusBadge
                    status={show.status}
                    label={show.status === 'published' ? 'Published' : show.status === 'review' ? 'In Review' : 'Draft'}
                  />
                </div>
              </div>

              {/* Show Details */}
              <div className="p-3 flex-1 flex flex-col justify-between">
                <div>
                  <b className="text-[12px] text-white block group-hover:text-primary transition-colors">
                    {show.title}
                  </b>
                  <p className="text-[9px] text-muted mt-1 mb-2.5">
                    {show.episodesCount} episodes · {show.subscribersCount} subscribers
                  </p>
                </div>

                <div className="pt-2 border-t border-line/60 flex items-center justify-between text-[10px] text-muted">
                  <span className="flex items-center gap-1">
                    <Rss className="w-3 h-3 text-emerald-400" /> Active RSS Feed
                  </span>
                  <span className="flex items-center gap-1 text-white font-medium">
                    <Download className="w-3 h-3 text-purple-400" /> {show.downloadsCount}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent FileAudio Section */}
      <Card
        title="Recent FileAudio"
        subtitle="Manage and edit your recent episode uploads"
        flush
        action={
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-3 h-3 text-muted absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search episodes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="c9-field pl-8 h-8 text-[10px] w-40 sm:w-52"
              />
            </div>
            <div className="flex items-center gap-1 bg-panel border border-line rounded-lg p-0.5">
              {(['all', 'published', 'review', 'draft'] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setSelectedStatus(st)}
                  className={`px-2 py-1 rounded text-[9px] font-medium capitalize transition-colors ${
                    selectedStatus === st
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-muted hover:text-white'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="c9-table">
            <thead>
              <tr>
                <th>Episode</th>
                <th>Show</th>
                <th>Duration</th>
                <th>Status</th>
                <th>Published</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredFileAudio.length > 0 ? (
                filteredFileAudio.map((episode) => (
                  <tr key={episode.id} className="hover:bg-white/[.01] transition-colors">
                    <td>
                      <div className="flex items-center gap-2.5">
                        <button
                          aria-label={`Play ${episode.title}`}
                          className="w-6 h-6 rounded-md bg-primary/20 hover:bg-primary text-white grid place-items-center flex-shrink-0 transition-colors"
                        >
                          <Play className="w-3 h-3 fill-current ml-0.5" />
                        </button>
                        <b className="text-[10px] text-white font-medium block">
                          {episode.title}
                        </b>
                      </div>
                    </td>
                    <td className="text-muted text-[10px]">{episode.showTitle}</td>
                    <td>
                      <span className="flex items-center gap-1 text-[10px] text-muted">
                        <Clock className="w-3 h-3 text-cyan" />
                        {episode.duration}
                      </span>
                    </td>
                    <td>
                      <StatusBadge
                        status={episode.status}
                        label={
                          episode.status === 'published'
                            ? 'Published'
                            : episode.status === 'review'
                            ? 'In Review'
                            : 'Draft'
                        }
                      />
                    </td>
                    <td>
                      <span className="flex items-center gap-1 text-[10px] text-muted">
                        <Calendar className="w-3 h-3" />
                        {episode.publishedDate}
                      </span>
                    </td>
                    <td className="text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          aria-label="Share episode"
                          className="p-1 rounded hover:bg-panel-2 text-muted hover:text-white transition-colors"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          aria-label="Episode analytics"
                          className="p-1 rounded hover:bg-panel-2 text-muted hover:text-white transition-colors"
                        >
                          <BarChart2 className="w-3.5 h-3.5 text-purple-400" />
                        </button>
                        <button
                          aria-label="More options"
                          className="p-1 rounded hover:bg-panel-2 text-muted hover:text-white transition-colors"
                        >
                          <MoreHorizontal className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center py-6 text-muted text-xs">
                    No episodes found matching your search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Distribution Status Banner */}
      <div className="c9-card bg-gradient-to-r from-[#7c3aed]/15 via-[#0c1727] to-[#06b6d4]/15 border-primary/20 p-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/20 grid place-items-center flex-shrink-0">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white m-0">RSS Syndication & Distribution Active</h4>
            <p className="text-muted text-[10px] m-0 mt-0.5">
              Connected to Spotify, Apple Podcasts, Amazon Music, and Pocket Casts.
            </p>
          </div>
        </div>
        <button className="c9-btn flex items-center gap-1.5 text-[10px] whitespace-nowrap">
          <Rss className="w-3.5 h-3.5 text-emerald-400" />
          <span>Copy RSS Feed</span>
        </button>
      </div>
    </div>
  )
}
