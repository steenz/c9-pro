import { useState } from 'react'
import { PageHeader, MetricCard, Card, StatusBadge, EmptyState } from '@/components/ui'
import {
  Video,
  Eye,
  Clock,
  Upload,
  Search,
  Play,
  MoreVertical,
  ThumbsUp,
  Film,
} from 'lucide-react'

interface VideoItem {
  id: string
  title: string
  duration: string
  views: string
  likes: string
  status: 'published' | 'draft' | 'review'
  emoji: string
  gradient: string
  date: string
  resolution: string
}

const sampleVideos: VideoItem[] = [
  {
    id: '1',
    title: 'Behind the Scenes: Lagos Concert Live',
    duration: '12:45',
    views: '48.2K',
    likes: '3.4K',
    status: 'published',
    emoji: '🎥',
    gradient: 'from-purple-900 via-indigo-900 to-slate-950',
    date: 'Aug 2, 2026',
    resolution: '4K UHD',
  },
  {
    id: '2',
    title: 'Afrobeats Production Masterclass Ep 1',
    duration: '28:10',
    views: '62.8K',
    likes: '5.1K',
    status: 'published',
    emoji: '🎹',
    gradient: 'from-blue-900 via-indigo-950 to-purple-950',
    date: 'Jul 28, 2026',
    resolution: '1080p HD',
  },
  {
    id: '3',
    title: 'Music Video: Oceans (Official Preview)',
    duration: '03:42',
    views: '31.0K',
    likes: '2.8K',
    status: 'published',
    emoji: '🌊',
    gradient: 'from-cyan-900 via-teal-900 to-slate-950',
    date: 'Jul 15, 2026',
    resolution: '4K UHD',
  },
  {
    id: '4',
    title: 'Studio Tech Setup Tour 2026',
    duration: '15:20',
    views: '—',
    likes: '—',
    status: 'draft',
    emoji: '🎙️',
    gradient: 'from-fuchsia-900 via-purple-950 to-slate-950',
    date: 'Drafted today',
    resolution: '4K UHD',
  },
]

export function VideoPage() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'all' | 'published' | 'draft' | 'review'>('all')

  const filteredVideos = sampleVideos.filter((video) => {
    const matchesSearch = video.title.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = filter === 'all' || video.status === filter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-5">
      <PageHeader
        title="Video"
        subtitle="Upload, edit, and publish video content"
        actions={
          <button className="c9-btn c9-btn-primary flex items-center gap-1.5">
            <Upload className="w-3.5 h-3.5" /> Upload Video
          </button>
        }
      />

      {/* 3 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <MetricCard label="Videos" value="24" delta="3 added this month" icon={Video} />
        <MetricCard label="Views" value="142K" delta="14.2% increase" icon={Eye} />
        <MetricCard label="Watch Time" value="3.2K hrs" delta="22.1% increase" icon={Clock} />
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 bg-panel border border-line rounded-xl p-1 w-full sm:w-auto">
          {(['all', 'published', 'draft', 'review'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-medium capitalize transition-colors ${
                filter === tab
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-muted hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search videos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="c9-field w-full pl-9"
          />
        </div>
      </div>

      {/* Video Grid */}
      {filteredVideos.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredVideos.map((video) => (
            <Card key={video.id} flush className="flex flex-col overflow-hidden group hover:border-primary/40 transition-all">
              {/* Video Thumbnail */}
              <div
                className={`relative h-44 bg-gradient-to-br ${video.gradient} flex flex-col items-center justify-center p-4 border-b border-line overflow-hidden`}
              >
                <div className="text-5xl transform group-hover:scale-110 transition-transform duration-300 drop-shadow-xl">
                  {video.emoji}
                </div>

                {/* Status Badge Top Left */}
                <div className="absolute top-3 left-3">
                  <StatusBadge status={video.status} label={video.status.toUpperCase()} />
                </div>

                {/* Resolution Badge Top Right */}
                <span className="absolute top-3 right-3 text-[9px] font-extrabold bg-black/60 text-white backdrop-blur-md px-2 py-0.5 rounded border border-white/10">
                  {video.resolution}
                </span>

                {/* Duration Badge Bottom Right */}
                <span className="absolute bottom-3 right-3 text-[10px] font-bold bg-black/80 text-cyan backdrop-blur-md px-2 py-0.5 rounded border border-cyan/20 flex items-center gap-1">
                  <Clock className="w-2.5 h-2.5" />
                  {video.duration}
                </span>

                {/* Hover Play Overlay */}
                <button
                  aria-label="Play video preview"
                  className="absolute inset-0 bg-black/30 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity grid place-items-center"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/90 text-white grid place-items-center shadow-primary-glow scale-95 group-hover:scale-100 transition-transform">
                    <Play className="w-5 h-5 fill-white ml-0.5" />
                  </div>
                </button>
              </div>

              {/* Video Info */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xs font-bold text-white line-clamp-2 leading-snug group-hover:text-primary transition-colors">
                    {video.title}
                  </h3>
                  <div className="text-[10px] text-muted mt-1">{video.date}</div>
                </div>

                <div className="mt-4 pt-3 border-t border-line/60 flex items-center justify-between text-[11px] text-muted">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-slate-300 font-medium">
                      <Eye className="w-3 h-3 text-cyan" />
                      {video.views}
                    </span>
                    {video.likes !== '—' && (
                      <span className="flex items-center gap-1 text-slate-300 font-medium">
                        <ThumbsUp className="w-3 h-3 text-purple-400" />
                        {video.likes}
                      </span>
                    )}
                  </div>

                  <button className="text-muted hover:text-white transition-colors" title="Video options">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No Videos Found"
          description="No video content matches your query. Upload a new video to get started."
          icon={Film}
          action={
            <button className="c9-btn c9-btn-primary flex items-center gap-1.5 mt-2">
              <Upload className="w-3.5 h-3.5" /> Upload Video
            </button>
          }
        />
      )}
    </div>
  )
}
