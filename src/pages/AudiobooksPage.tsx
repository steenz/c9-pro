import { useState } from 'react'
import { PageHeader, MetricCard, Card, StatusBadge, EmptyState } from '@/components/ui'
import {
  BookOpen,
  Headphones,
  DollarSign,
  Plus,
  Search,
  Clock,
  Play,
  Layers,
} from 'lucide-react'

interface Book {
  id: string
  title: string
  author: string
  chapters: number
  duration: string
  status: 'published' | 'draft' | 'review'
  emoji: string
  gradient: string
  revenue: string
  progress: number
  narrator: string
}

const sampleBooks: Book[] = [
  {
    id: '1',
    title: 'The Art of Leadership',
    author: 'Kwame Mensah',
    chapters: 18,
    duration: '6h 45m',
    status: 'published',
    emoji: '📚',
    gradient: 'from-purple-900/80 via-indigo-900/60 to-purple-950',
    revenue: '$1,840',
    progress: 100,
    narrator: 'Kwame Mensah',
  },
  {
    id: '2',
    title: 'Echoes of Sahara',
    author: 'Amina Bello',
    chapters: 24,
    duration: '9h 12m',
    status: 'published',
    emoji: '🏜️',
    gradient: 'from-amber-900/80 via-orange-900/60 to-stone-950',
    revenue: '$1,580',
    progress: 100,
    narrator: 'Fatima Zohra',
  },
  {
    id: '3',
    title: 'Tech Revolution in Africa',
    author: 'David Okafor',
    chapters: 14,
    duration: '5h 30m',
    status: 'draft',
    emoji: '🚀',
    gradient: 'from-cyan-900/80 via-blue-900/60 to-slate-950',
    revenue: '$0',
    progress: 65,
    narrator: 'David Okafor',
  },
  {
    id: '4',
    title: 'Tales of the Savanna',
    author: 'Grace Chukwu',
    chapters: 12,
    duration: '4h 15m',
    status: 'review',
    emoji: '🦁',
    gradient: 'from-emerald-900/80 via-teal-900/60 to-emerald-950',
    revenue: '$0',
    progress: 90,
    narrator: 'Grace Chukwu',
  },
]

export function AudiobooksPage() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'all' | 'published' | 'draft' | 'review'>('all')

  const filteredBooks = sampleBooks.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = filter === 'all' || book.status === filter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-5">
      <PageHeader
        title="Audiobooks"
        subtitle="Manage your narration projects"
        actions={
          <button className="c9-btn c9-btn-primary flex items-center gap-1.5">
            <Plus className="w-3.5 h-3.5" /> New Book
          </button>
        }
      />

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        <MetricCard label="Books" value="8" delta="2 in production" icon={BookOpen} />
        <MetricCard label="Chapters" value="124" delta="14 recorded this week" icon={Headphones} />
        <MetricCard label="Revenue" value="$3,420" delta="18.5% vs last month" icon={DollarSign} />
      </div>

      {/* Filter and Search Bar */}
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
            placeholder="Search audiobooks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="c9-field w-full pl-9"
          />
        </div>
      </div>

      {/* Books Grid */}
      {filteredBooks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredBooks.map((book) => (
            <Card key={book.id} flush className="flex flex-col overflow-hidden group hover:border-primary/40 transition-all">
              {/* Cover Art Box */}
              <div
                className={`relative h-44 bg-gradient-to-br ${book.gradient} flex flex-col items-center justify-center p-4 border-b border-line overflow-hidden`}
              >
                <div className="text-5xl transform group-hover:scale-110 transition-transform duration-300 drop-shadow-lg">
                  {book.emoji}
                </div>
                <div className="absolute top-3 right-3">
                  <StatusBadge status={book.status} label={book.status.toUpperCase()} />
                </div>
                <button
                  aria-label="Play sample"
                  className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-primary/90 text-white grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:scale-105"
                >
                  <Play className="w-4 h-4 fill-white ml-0.5" />
                </button>
              </div>

              {/* Book Details */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white truncate group-hover:text-primary transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-muted text-xs mt-0.5">{book.author}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-line/60 space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-muted">
                    <span className="flex items-center gap-1">
                      <Layers className="w-3 h-3 text-cyan" /> {book.chapters} Chapters
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-purple-400" /> {book.duration}
                    </span>
                  </div>

                  {book.status === 'published' ? (
                    <div className="flex items-center justify-between text-[11px] text-emerald-400 font-semibold pt-1">
                      <span>Total Revenue</span>
                      <span>{book.revenue}</span>
                    </div>
                  ) : (
                    <div className="space-y-1 pt-1">
                      <div className="flex justify-between text-[10px] text-muted">
                        <span>Narration Progress</span>
                        <span>{book.progress}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-panel-3 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full"
                          style={{ width: `${book.progress}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No Audiobooks Found"
          description="No narration projects match your search criteria. Create a new book to get started."
          icon={BookOpen}
          action={
            <button className="c9-btn c9-btn-primary flex items-center gap-1.5 mt-2">
              <Plus className="w-3.5 h-3.5" /> New Book
            </button>
          }
        />
      )}
    </div>
  )
}
