import { useState } from 'react'
import { PageHeader, MetricCard, Card, StatusBadge, EmptyState } from '@/components/ui'
import {
  Megaphone,
  Target,
  Percent,
  Plus,
  Mail,
  MessageSquare,
  Share2,
  Filter,
  Link,
  Copy,
  Check,
} from 'lucide-react'

interface Campaign {
  id: string
  name: string
  channel: 'Email' | 'SMS' | 'Social'
  audience: string
  status: 'published' | 'review' | 'draft'
  statusLabel: string
  sent: string
  opened: string
  openRate: string
  startDate: string
}

const sampleCampaigns: Campaign[] = [
  {
    id: '1',
    name: 'Summer Album Pre-Save & Launch Blast',
    channel: 'Email',
    audience: 'West Africa VIPs & Subscribers',
    status: 'published',
    statusLabel: 'Active',
    sent: '14,200',
    opened: '6,816',
    openRate: '48.0%',
    startDate: 'Aug 01, 2026',
  },
  {
    id: '2',
    name: 'TikTok Pre-Save Clip Challenge',
    channel: 'Social',
    audience: 'All Catalog Followers',
    status: 'published',
    statusLabel: 'Active',
    sent: '28,000',
    opened: '11,200',
    openRate: '40.0%',
    startDate: 'Aug 04, 2026',
  },
  {
    id: '3',
    name: 'VIP Direct SMS Early Merch Drop',
    channel: 'SMS',
    audience: 'VIP Fan Segment (340)',
    status: 'review',
    statusLabel: 'Scheduled',
    sent: '340',
    opened: '312',
    openRate: '91.7%',
    startDate: 'Aug 12, 2026',
  },
  {
    id: '4',
    name: 'Spotify Retargeting Ad Campaign',
    channel: 'Social',
    audience: 'Inactive > 30 Days',
    status: 'draft',
    statusLabel: 'Draft',
    sent: '0',
    opened: '0',
    openRate: '0.0%',
    startDate: 'Drafting',
  },
]

const smartLinks = [
  { name: 'Oceans Single Pre-Save', url: 'https://c9.link/oceans-single', clicks: '4.2K', conversion: '34%' },
  { name: 'Lagos Nights Tour Tickets', url: 'https://c9.link/lagos-tour', clicks: '2.8K', conversion: '22%' },
]

export function MarketingPage() {
  const [filterChannel, setFilterChannel] = useState<string>('all')
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null)

  const filteredCampaigns = sampleCampaigns.filter(
    (c) => filterChannel === 'all' || c.channel.toLowerCase() === filterChannel.toLowerCase()
  )

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url)
    setCopiedUrl(url)
    setTimeout(() => setCopiedUrl(null), 2000)
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Marketing"
        subtitle="Campaigns, smart links, and growth tools"
        actions={
          <button className="c9-btn c9-btn-primary flex items-center gap-1.5">
            <Plus className="w-3.5 h-3.5" />
            New Campaign
          </button>
        }
      />

      {/* 3 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <MetricCard label="Active Campaigns" value="4" delta="+2 launched this month" deltaPositive={true} icon={Megaphone} />
        <MetricCard label="Reach" value="42K" delta="28.4% vs last month" deltaPositive={true} icon={Target} />
        <MetricCard label="Conversion" value="12.4%" delta="3.2% vs last month" deltaPositive={true} icon={Percent} />
      </div>

      {/* Campaign Table Card */}
      <Card
        title="All Marketing Campaigns"
        subtitle="Track channel performance, engagement rates, and message delivery"
        flush
      >
        <div className="p-3 border-b border-line flex items-center justify-between bg-panel-2/30">
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-muted">Filter Channel:</span>
            <div className="flex gap-1">
              {['all', 'email', 'sms', 'social'].map((ch) => (
                <button
                  key={ch}
                  onClick={() => setFilterChannel(ch)}
                  className={`px-2.5 py-1 rounded-[8px] text-[10px] font-semibold capitalize transition-all ${
                    filterChannel === ch
                      ? 'bg-primary text-white'
                      : 'bg-panel border border-line text-muted hover:text-foreground'
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>
          <span className="text-[10px] text-muted">{filteredCampaigns.length} campaigns found</span>
        </div>

        {filteredCampaigns.length === 0 ? (
          <EmptyState
            icon={Filter}
            title="No Campaigns Found"
            description="There are no marketing campaigns matching your selected channel filter."
            action={
              <button onClick={() => setFilterChannel('all')} className="c9-btn">
                Reset Filter
              </button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="c9-table">
              <thead>
                <tr>
                  <th>Campaign Name</th>
                  <th>Channel</th>
                  <th>Audience</th>
                  <th>Status</th>
                  <th>Sent</th>
                  <th>Opened / Clicked</th>
                </tr>
              </thead>
              <tbody>
                {filteredCampaigns.map((c) => (
                  <tr key={c.id} className="hover:bg-panel-2/50 transition-colors">
                    <td>
                      <div>
                        <div className="font-semibold text-[11px] text-foreground">{c.name}</div>
                        <div className="text-[9px] text-muted">Started: {c.startDate}</div>
                      </div>
                    </td>
                    <td>
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-panel border border-line text-[10px] text-foreground font-medium">
                        {c.channel === 'Email' && <Mail className="w-3 h-3 text-cyan" />}
                        {c.channel === 'SMS' && <MessageSquare className="w-3 h-3 text-primary" />}
                        {c.channel === 'Social' && <Share2 className="w-3 h-3 text-success" />}
                        {c.channel}
                      </span>
                    </td>
                    <td className="text-muted text-[10px]">{c.audience}</td>
                    <td>
                      <StatusBadge status={c.status} label={c.statusLabel} />
                    </td>
                    <td className="text-foreground text-[10px] font-medium">{c.sent}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div>
                          <div className="text-[10px] font-bold text-foreground">{c.opened}</div>
                          <div className="text-[9px] text-muted">{c.openRate} open rate</div>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Smart Links & Growth Tools Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        <Card
          title="Active Smart Links"
          subtitle="One-link landing pages for streams, ticket sales, and pre-saves"
          action={
            <button className="c9-btn text-[10px] py-1 px-2 flex items-center gap-1">
              <Plus className="w-3 h-3" /> Create Smart Link
            </button>
          }
        >
          <div className="space-y-3 pt-1">
            {smartLinks.map((link) => (
              <div key={link.url} className="p-3 bg-panel-2/60 border border-line rounded-xl flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="font-semibold text-xs text-foreground flex items-center gap-1.5">
                    <Link className="w-3.5 h-3.5 text-cyan" />
                    {link.name}
                  </div>
                  <div className="text-[10px] text-muted font-mono">{link.url}</div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-xs font-bold text-foreground">{link.clicks}</div>
                    <div className="text-[9px] text-muted">{link.conversion} conv.</div>
                  </div>
                  <button
                    onClick={() => handleCopy(link.url)}
                    className="p-1.5 bg-panel border border-line rounded-lg hover:border-primary/50 text-muted hover:text-foreground transition-all"
                    title="Copy Link"
                  >
                    {copiedUrl === link.url ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Growth Automations" subtitle="Set up automated trigger workflows">
          <div className="space-y-2.5 pt-1">
            <div className="p-3 bg-panel-2/60 border border-line rounded-xl flex items-center justify-between">
              <div>
                <div className="font-semibold text-xs text-foreground">Welcome Email Series</div>
                <div className="text-[10px] text-muted">Auto-sends 3-part intro sequence to new subscribers</div>
              </div>
              <StatusBadge status="published" label="Active" />
            </div>
            <div className="p-3 bg-panel-2/60 border border-line rounded-xl flex items-center justify-between">
              <div>
                <div className="font-semibold text-xs text-foreground">VIP Birthday Reward SMS</div>
                <div className="text-[10px] text-muted">Sends exclusive merch discount code on fan birthday</div>
              </div>
              <StatusBadge status="published" label="Active" />
            </div>
            <div className="p-3 bg-panel-2/60 border border-line rounded-xl flex items-center justify-between">
              <div>
                <div className="font-semibold text-xs text-foreground">Cart Abandonment Follow-up</div>
                <div className="text-[10px] text-muted">Triggers after 2 hours of store checkout drop-off</div>
              </div>
              <StatusBadge status="review" label="Paused" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
