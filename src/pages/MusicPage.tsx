import { useState } from 'react'
import { PageHeader, MetricCard, Card, StatusBadge, EmptyState } from '@/components/ui'
import { Music, Activity, DollarSign, Disc3, Plus, Upload, MoreHorizontal, Calendar } from 'lucide-react'

const releases = [
  { id: '1', cover: '🌊', title: 'Oceans', type: 'Single', artist: 'Campus Pro', status: 'published' as const, streams: '12.4K' },
  { id: '2', cover: '🌃', title: 'Lagos Nights', type: 'Album', artist: 'Campus Pro', status: 'published' as const, streams: '8.2K' },
  { id: '3', cover: '🔥', title: 'Fire Anthem', type: 'Single', artist: 'Campus Pro feat. Jay', status: 'draft' as const, streams: '—' },
  { id: '4', cover: '⚡', title: 'Voltage EP', type: 'EP', artist: 'Campus Pro', status: 'review' as const, streams: '—' },
  { id: '5', cover: '🌙', title: 'Moonlight', type: 'Single', artist: 'Ada Vox', status: 'published' as const, streams: '24.1K' },
  { id: '6', cover: '🎵', title: 'Heritage', type: 'Album', artist: 'Campus Pro', status: 'published' as const, streams: '31.7K' },
]

const tabs = ['All', 'Albums', 'Singles', 'EPs', 'Compilations', 'Drafts', 'Scheduled']

export function MusicPage() {
  const [activeTab, setActiveTab] = useState('All')

  return (
    <div>
      <PageHeader
        title="Music"
        subtitle="Manage your releases, tracks, and rights"
        actions={
          <>
            <button className="c9-btn flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5" /> Upload Music
            </button>
            <button className="c9-btn c9-btn-primary flex items-center gap-1.5">
              <Plus className="w-3.5 h-3.5" /> Create Release
            </button>
          </>
        }
      />

      <div className="grid grid-cols-4 gap-3.5 mb-3.5">
        <MetricCard label="Releases" value="24" icon={Disc3} />
        <MetricCard label="Tracks" value="156" icon={Music} />
        <MetricCard label="Streams" value="128.4K" delta="12%" icon={Activity} />
        <MetricCard label="Revenue" value="$8,240" delta="8.2%" icon={DollarSign} />
      </div>

      <div className="flex gap-1 border-b border-line mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`c9-tab ${activeTab === tab ? 'c9-tab-active' : ''}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <Card title="Recent Releases" subtitle="Your latest music drops" flush className="mb-3.5">
        <table className="c9-table">
          <thead>
            <tr>
              <th>Release</th>
              <th>Type</th>
              <th>Artist</th>
              <th>Status</th>
              <th>Streams</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {releases.map((r) => (
              <tr key={r.id}>
                <td>
                  <div className="flex items-center gap-2.5">
                    <div className="w-[38px] h-[38px] rounded-lg bg-gradient-to-br from-[#312e81] to-[#06b6d4] grid place-items-center text-base">
                      {r.cover}
                    </div>
                    <b className="text-[10px]">{r.title}</b>
                  </div>
                </td>
                <td className="text-muted text-[10px]">{r.type}</td>
                <td className="text-muted text-[10px]">{r.artist}</td>
                <td>
                  <StatusBadge
                    status={r.status}
                    label={r.status === 'published' ? 'Published' : r.status === 'draft' ? 'Draft' : 'Review'}
                  />
                </td>
                <td className="text-[10px]">{r.streams}</td>
                <td>
                  <MoreHorizontal className="w-4 h-4 text-muted cursor-pointer hover:text-white" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card title="Scheduled Releases" flush>
        <EmptyState
          title="No scheduled releases"
          description="Schedule your releases to go live at the perfect time."
          icon={Calendar}
          action={
            <button className="c9-btn c9-btn-primary flex items-center gap-1.5">
              <Plus className="w-3.5 h-3.5" /> Schedule Release
            </button>
          }
        />
      </Card>
    </div>
  )
}
