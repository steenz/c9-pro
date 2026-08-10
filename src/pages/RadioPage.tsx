import { useState } from 'react'
import { PageHeader, MetricCard, Card } from '@/components/ui'
import {
  Radio,
  Users,
  Mic,
  DollarSign,
  Plus,
  Play,
  Pause,
  Volume2,
  Clock,
  Calendar,
  Activity,
  SlidersHorizontal,
} from 'lucide-react'

interface Station {
  id: string
  name: string
  status: 'ON AIR' | 'OFFLINE'
  currentProgram: string
  host: string
  listeners: number
  peakListeners: string
  bitrate: string
  frequency: string
  upcomingProgram: string
  scheduleTime: string
  icon: string
}

const sampleStations: Station[] = [
  {
    id: 'st-1',
    name: 'C9 AfroBeat Live FM',
    status: 'ON AIR',
    currentProgram: 'Afro Beats Prime Drive with DJ Xclusive',
    host: 'DJ Xclusive',
    listeners: 612,
    peakListeners: '1.2K today',
    bitrate: '320 kbps HQ',
    frequency: '104.5 FM',
    upcomingProgram: 'Evening Chillout & Afrosoul Mix',
    scheduleTime: '19:00 GMT',
    icon: '🎧',
  },
  {
    id: 'st-2',
    name: 'Capital FM Lagos Studio 2',
    status: 'ON AIR',
    currentProgram: 'Night Vibes & Urban News Hour',
    host: 'Amina & Tunde',
    listeners: 235,
    peakListeners: '480 today',
    bitrate: '256 kbps',
    frequency: '98.1 FM',
    upcomingProgram: 'Late Night Talk & Listener Requests',
    scheduleTime: '21:00 GMT',
    icon: '📻',
  },
  {
    id: 'st-3',
    name: 'Smooth Chill Sunset Stream',
    status: 'OFFLINE',
    currentProgram: 'Broadcast Off-Air (Automated Standby)',
    host: 'Station Bot',
    listeners: 0,
    peakListeners: '350 yesterday',
    bitrate: '320 kbps',
    frequency: 'Digital HD Stream',
    upcomingProgram: 'Midnight Jazz & Soul Night',
    scheduleTime: '22:00 GMT',
    icon: '🎷',
  },
]

export function RadioPage() {
  const [playingStationId, setPlayingStationId] = useState<string | null>('st-1')

  const togglePlay = (id: string) => {
    setPlayingStationId((prev) => (prev === id ? null : id))
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Radio"
        subtitle="Stations, programs, and live broadcasting"
        actions={
          <button className="c9-btn c9-btn-primary flex items-center gap-1.5">
            <Plus className="w-3.5 h-3.5" /> Create Station
          </button>
        }
      />

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <MetricCard label="Stations" value="2" delta="1 active stream standby" icon={Radio} />
        <MetricCard label="Live Listeners" value="847" delta="12% peak increase" icon={Users} />
        <MetricCard label="Programs" value="12" delta="4 scheduled today" icon={Mic} />
        <MetricCard label="Ad Revenue" value="$1,200" delta="8.4% vs last week" icon={DollarSign} />
      </div>

      {/* Station List Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-white tracking-wide">Broadcasting Stations</h2>
          <p className="text-muted text-xs">Live channel feeds, status and current audio sessions</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="c9-btn flex items-center gap-1.5 text-xs">
            <SlidersHorizontal className="w-3.5 h-3.5 text-muted" /> Audio Settings
          </button>
        </div>
      </div>

      {/* Stations List */}
      <div className="space-y-4">
        {sampleStations.map((station) => {
          const isPlaying = playingStationId === station.id
          const isOnAir = station.status === 'ON AIR'

          return (
            <Card key={station.id} className="p-4 sm:p-5 hover:border-primary/30 transition-all">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Station Info Left */}
                <div className="flex items-start gap-3.5 flex-1 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-900/60 to-cyan-900/60 border border-line grid place-items-center text-2xl flex-shrink-0 shadow-inner">
                    {station.icon}
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-base font-bold text-white truncate">{station.name}</h3>

                      {/* Status Badge */}
                      {isOnAir ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-red-500/15 text-red-400 border border-red-500/30">
                          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                          ON AIR
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-slate-800 text-slate-400 border border-slate-700">
                          <span className="w-2 h-2 rounded-full bg-slate-500" />
                          OFFLINE
                        </span>
                      )}

                      <span className="text-[10px] text-muted border border-line px-2 py-0.5 rounded-md">
                        {station.frequency}
                      </span>
                      <span className="text-[10px] text-cyan/90 bg-cyan/10 px-2 py-0.5 rounded-md">
                        {station.bitrate}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-200 font-medium">
                      <span className="text-muted">Now Playing:</span>
                      <span className="text-white truncate">{station.currentProgram}</span>
                    </div>

                    <div className="flex items-center gap-4 text-[11px] text-muted pt-0.5">
                      <span className="flex items-center gap-1">
                        <Mic className="w-3 h-3 text-purple-400" /> Host: {station.host}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-cyan" /> Next: {station.upcomingProgram} ({station.scheduleTime})
                      </span>
                    </div>
                  </div>
                </div>

                {/* Listeners & Actions Right */}
                <div className="flex items-center justify-between lg:justify-end gap-6 pt-3 lg:pt-0 border-t lg:border-t-0 border-line">
                  {/* Listener Metrics */}
                  <div className="text-right">
                    <div className="flex items-center justify-end gap-1.5 text-sm font-extrabold text-white">
                      <Users className="w-4 h-4 text-cyan" />
                      <span>{station.listeners.toLocaleString()}</span>
                    </div>
                    <div className="text-[10px] text-muted">
                      Listeners ({station.peakListeners})
                    </div>
                  </div>

                  {/* Play / Pause Station Monitor */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => togglePlay(station.id)}
                      disabled={!isOnAir}
                      className={`w-10 h-10 rounded-xl grid place-items-center transition-all ${
                        !isOnAir
                          ? 'bg-panel-3 text-muted cursor-not-allowed'
                          : isPlaying
                          ? 'bg-cyan text-slate-950 font-bold shadow-cyan-glow scale-105'
                          : 'bg-primary text-white hover:bg-primary-dark'
                      }`}
                      title={isPlaying ? 'Pause Station Monitor' : 'Listen Live'}
                    >
                      {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Live Equalizer indicator when playing */}
              {isPlaying && isOnAir && (
                <div className="mt-3.5 pt-3 border-t border-line/60 flex items-center justify-between text-xs text-cyan bg-cyan/5 px-3 py-2 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 animate-pulse" />
                    <span className="font-medium text-[11px]">Live Broadcast Audio Feed Connected</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Volume2 className="w-3.5 h-3.5" />
                    <div className="w-20 h-1 bg-panel-3 rounded-full overflow-hidden">
                      <div className="w-3/4 h-full bg-cyan rounded-full" />
                    </div>
                  </div>
                </div>
              )}
            </Card>
          )
        })}
      </div>

      {/* Program Schedule Banner */}
      <Card title="Today's Broadcast Schedule" subtitle="Upcoming program slots across channels">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { time: '16:00 - 19:00', show: 'Afro Beats Prime Drive', station: 'C9 AfroBeat FM', status: 'Live' },
            { time: '19:00 - 21:00', show: 'Evening Chillout Mix', station: 'C9 AfroBeat FM', status: 'Upcoming' },
            { time: '21:00 - 23:00', show: 'Late Night Talk & Requests', station: 'Capital FM Studio 2', status: 'Upcoming' },
          ].map((item, idx) => (
            <div key={idx} className="bg-panel border border-line rounded-lg p-3 flex items-start gap-3">
              <div className="p-2 rounded-md bg-primary/10 text-primary">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-muted">{item.time} • {item.station}</div>
                <div className="text-xs font-bold text-white mt-0.5">{item.show}</div>
                <span className={`inline-block mt-1.5 text-[9px] px-2 py-0.5 rounded font-bold ${
                  item.status === 'Live' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-panel-3 text-muted'
                }`}>
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
