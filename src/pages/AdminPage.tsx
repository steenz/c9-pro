import { PageHeader, MetricCard, Card } from '@/components/ui'
import {
  Users,
  Sparkles,
  Play,
  DollarSign,
  AlertTriangle,
  Activity,
  Server,
  Database,
  Radio,
  CheckCircle2,
  XCircle,
  Clock,
  UserX,
  FileText,
  Lock,
} from 'lucide-react'

interface FlaggedItem {
  id: string
  title: string
  reason: string
  reportedBy: string
  type: string
  severity: 'High' | 'Medium' | 'Low'
}

const flaggedItems: FlaggedItem[] = [
  {
    id: 'mod_1',
    title: 'Unauthorized Remix - Drake Sample',
    reason: 'Flagged for DMCA Copyright Violation',
    reportedBy: 'Auto-DMCA Bot',
    type: 'Track',
    severity: 'High',
  },
  {
    id: 'mod_2',
    title: 'CryptoSpam_99 Account',
    reason: 'Suspicious Bot Activity & Bio Links',
    reportedBy: 'System Guard',
    type: 'User',
    severity: 'High',
  },
  {
    id: 'mod_3',
    title: 'Podcast Ep #402 - Health Advice',
    reason: 'Unverified Health Claims',
    reportedBy: 'Community (12 reports)',
    type: 'Podcast',
    severity: 'Medium',
  },
  {
    id: 'mod_4',
    title: '24/7 LoFi Radio Stream',
    reason: 'Duplicate Broadcast Audio Feed',
    reportedBy: 'Moderator',
    type: 'Radio',
    severity: 'Low',
  },
]

const adminActivityFeed = [
  {
    action: 'Admin Sarah C. updated platform bandwidth rate limits',
    time: '12m ago',
    icon: Server,
    color: 'text-cyan',
  },
  {
    action: 'System automated backup completed successfully (42.8 GB)',
    time: '45m ago',
    icon: Database,
    color: 'text-emerald-400',
  },
  {
    action: "Creator account 'BeatMaker_Pro' suspended for TOS violation",
    time: '2h ago',
    icon: UserX,
    color: 'text-danger',
  },
  {
    action: 'SSL certificates renewed for *.c9pro.network',
    time: '4h ago',
    icon: Lock,
    color: 'text-purple-400',
  },
  {
    action: 'New API key granted for Enterprise partner Spotify Sync',
    time: '6h ago',
    icon: FileText,
    color: 'text-amber-400',
  },
]

export function AdminPage() {
  return (
    <div>
      <PageHeader
        title="Admin Control Center"
        subtitle="Platform administration and oversight"
        actions={
          <button className="c9-btn c9-btn-cyan flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5" /> System Health
          </button>
        }
      />

      {/* 5 Metric Cards */}
      <div className="grid grid-cols-5 gap-3 mb-5">
        <MetricCard label="Users" value="12.4K" delta="+1.2K this month" deltaPositive={true} icon={Users} />
        <MetricCard label="Creators" value="847" delta="+45 active this week" deltaPositive={true} icon={Sparkles} />
        <MetricCard label="Streams" value="2.4M" delta="+15.3% growth" deltaPositive={true} icon={Play} />
        <MetricCard label="Revenue" value="$184K" delta="+22% overall" deltaPositive={true} icon={DollarSign} />
        <MetricCard
          label="Reports"
          value="23"
          delta="4 need urgent review"
          deltaPositive={false}
          icon={AlertTriangle}
        />
      </div>

      {/* Platform Health Section */}
      <Card title="Platform Health & Capacity" subtitle="Real-time operational metrics across core clusters" className="mb-5">
        <div className="grid grid-cols-3 gap-5">
          {/* API Health */}
          <div className="p-3 bg-panel-2 rounded-xl border border-line">
            <div className="flex items-center justify-between mb-2 text-[11px]">
              <span className="font-semibold text-white flex items-center gap-1.5">
                <Server className="w-3.5 h-3.5 text-emerald-400" /> API Gateway
              </span>
              <span className="font-bold text-emerald-400">99.9%</span>
            </div>
            <div className="w-full h-2 bg-panel-3 rounded-full overflow-hidden mb-1.5">
              <div className="h-full bg-emerald-400 rounded-full w-[99.9%]" />
            </div>
            <div className="text-[9px] text-muted flex justify-between">
              <span>Operational</span>
              <span>12ms avg latency</span>
            </div>
          </div>

          {/* Storage Health */}
          <div className="p-3 bg-panel-2 rounded-xl border border-line">
            <div className="flex items-center justify-between mb-2 text-[11px]">
              <span className="font-semibold text-white flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-cyan" /> CDN Storage
              </span>
              <span className="font-bold text-cyan">78%</span>
            </div>
            <div className="w-full h-2 bg-panel-3 rounded-full overflow-hidden mb-1.5">
              <div className="h-full bg-cyan rounded-full w-[78%]" />
            </div>
            <div className="text-[9px] text-muted flex justify-between">
              <span>7.8 TB / 10 TB used</span>
              <span>2.2 TB free</span>
            </div>
          </div>

          {/* Streaming Health */}
          <div className="p-3 bg-panel-2 rounded-xl border border-line">
            <div className="flex items-center justify-between mb-2 text-[11px]">
              <span className="font-semibold text-white flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-primary" /> Streaming Nodes
              </span>
              <span className="font-bold text-primary">91%</span>
            </div>
            <div className="w-full h-2 bg-panel-3 rounded-full overflow-hidden mb-1.5">
              <div className="h-full bg-primary rounded-full w-[91%]" />
            </div>
            <div className="text-[9px] text-muted flex justify-between">
              <span>High load</span>
              <span>14 active nodes</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Moderation Queue & Admin Activity Layout */}
      <div className="grid grid-cols-[1.3fr_.7fr] gap-5">
        {/* Moderation Queue Card */}
        <Card title="Moderation Queue" subtitle="4 flagged items awaiting admin review" flush>
          <div className="divide-y divide-line">
            {flaggedItems.map((item) => (
              <div key={item.id} className="p-3.5 hover:bg-white/[0.01] transition-colors flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-[11px]">{item.title}</span>
                    <span
                      className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded-md ${
                        item.severity === 'High'
                          ? 'bg-danger/15 text-danger'
                          : item.severity === 'Medium'
                          ? 'bg-amber-500/15 text-amber-400'
                          : 'bg-cyan/15 text-cyan'
                      }`}
                    >
                      {item.severity}
                    </span>
                    <span className="text-[9px] bg-panel-2 text-muted px-1.5 py-0.5 rounded border border-line">
                      {item.type}
                    </span>
                  </div>
                  <div className="text-[10px] text-muted flex items-center gap-2">
                    <span>{item.reason}</span>
                    <span>•</span>
                    <span>Reported by {item.reportedBy}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 flex-shrink-0 ml-3">
                  <button className="px-2.5 py-1 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 rounded-md text-[9px] font-bold transition-colors flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Approve
                  </button>
                  <button className="px-2.5 py-1 bg-danger/15 hover:bg-danger/25 text-danger rounded-md text-[9px] font-bold transition-colors flex items-center gap-1">
                    <XCircle className="w-3 h-3" /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Admin Activity Feed */}
        <Card title="Recent Admin Activity" subtitle="Audit log of recent administrative actions">
          <div className="space-y-3">
            {adminActivityFeed.map((act, i) => {
              const Icon = act.icon
              return (
                <div key={i} className="flex gap-2.5 items-start pb-2.5 border-b border-line last:border-0 last:pb-0">
                  <div className="w-7 h-7 rounded-lg bg-panel-2 border border-line grid place-items-center flex-shrink-0 mt-0.5">
                    <Icon className={`w-3.5 h-3.5 ${act.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] font-medium text-slate-200 leading-snug">{act.action}</div>
                    <div className="text-[9px] text-muted flex items-center gap-1 mt-1">
                      <Clock className="w-2.5 h-2.5" />
                      {act.time}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>
      </div>
    </div>
  )
}
