import { useState } from 'react'
import { PageHeader, MetricCard, Card, StatusBadge } from '@/components/ui'
import {
  LifeBuoy,
  Clock,
  ThumbsUp,
  Plus,
  Search,
  MessageSquare,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  ArrowRight,
  User,
} from 'lucide-react'

interface SupportTicket {
  id: string
  ticketId: string
  subject: string
  category: string
  priority: 'High' | 'Medium' | 'Low'
  status: 'published' | 'draft' | 'review'
  statusLabel: string
  assignedTo: string
  created: string
}

const sampleTickets: SupportTicket[] = [
  {
    id: 't_1',
    ticketId: '#TK-1089',
    subject: 'Royalty payout delay for July earnings',
    category: 'Billing & Payouts',
    priority: 'High',
    status: 'review',
    statusLabel: 'In Progress',
    assignedTo: 'Sarah Chen',
    created: '2 hours ago',
  },
  {
    id: 't_2',
    ticketId: '#TK-1084',
    subject: 'Issue uploading lossless FLAC audio files',
    category: 'Media Ingestion',
    priority: 'High',
    status: 'draft',
    statusLabel: 'Open',
    assignedTo: 'Alex Morgan',
    created: '5 hours ago',
  },
  {
    id: 't_3',
    ticketId: '#TK-1078',
    subject: 'Request for custom streaming domain SSL setup',
    category: 'Domains & Infrastructure',
    priority: 'Medium',
    status: 'review',
    statusLabel: 'In Progress',
    assignedTo: 'Marcus Vance',
    created: '1 day ago',
  },
  {
    id: 't_4',
    ticketId: '#TK-1065',
    subject: 'Spotify artist page verification procedure',
    category: 'Distribution',
    priority: 'Low',
    status: 'published',
    statusLabel: 'Resolved',
    assignedTo: 'Sarah Chen',
    created: '2 days ago',
  },
  {
    id: 't_5',
    ticketId: '#TK-1052',
    subject: 'Updating workspace billing email address',
    category: 'Account Settings',
    priority: 'Low',
    status: 'published',
    statusLabel: 'Resolved',
    assignedTo: 'Support Agent',
    created: '3 days ago',
  },
]

export function SupportPage() {
  const [search, setSearch] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('All')

  const filteredTickets = sampleTickets.filter((t) => {
    const matchesSearch =
      t.subject.toLowerCase().includes(search.toLowerCase()) ||
      t.ticketId.toLowerCase().includes(search.toLowerCase())
    const matchesPriority = priorityFilter === 'All' || t.priority === priorityFilter
    return matchesSearch && matchesPriority
  })

  const getPriorityBadgeClass = (priority: 'High' | 'Medium' | 'Low') => {
    switch (priority) {
      case 'High':
        return 'bg-danger/15 text-danger border-danger/30'
      case 'Medium':
        return 'bg-amber-500/15 text-amber-400 border-amber-500/30'
      case 'Low':
        return 'bg-cyan/15 text-cyan border-cyan/30'
    }
  }

  return (
    <div>
      <PageHeader
        title="Support"
        subtitle="Tickets, chat, and knowledge base"
        actions={
          <button className="c9-btn c9-btn-primary flex items-center gap-1.5">
            <Plus className="w-3.5 h-3.5" /> New Ticket
          </button>
        }
      />

      {/* Metric Cards */}
      <div className="grid grid-cols-3 gap-3.5 mb-5">
        <MetricCard
          label="Open Tickets"
          value="5"
          delta="-2 since yesterday"
          deltaPositive={true}
          icon={LifeBuoy}
        />
        <MetricCard
          label="Avg Response"
          value="2.4h"
          delta="0.5h faster than avg"
          deltaPositive={true}
          icon={Clock}
        />
        <MetricCard
          label="Satisfaction"
          value="94%"
          delta="+3% CSAT score"
          deltaPositive={true}
          icon={ThumbsUp}
        />
      </div>

      {/* Tickets Table Card */}
      <Card
        title="Support Tickets"
        subtitle="Active customer care requests and status"
        flush
        action={
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                placeholder="Search ticket ID or subject..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="c9-field pl-8 w-56 text-[10px]"
              />
            </div>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="c9-field text-[10px] bg-panel cursor-pointer"
            >
              <option value="All">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="c9-table">
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Subject</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Assigned To</th>
                <th>Created</th>
              </tr>
            </thead>
            <tbody>
              {filteredTickets.map((t) => (
                <tr key={t.id} className="hover:bg-white/[0.02] transition-colors">
                  <td>
                    <span className="font-mono text-[10px] font-bold text-cyan">{t.ticketId}</span>
                  </td>
                  <td>
                    <div>
                      <div className="font-semibold text-white text-[11px]">{t.subject}</div>
                      <div className="text-[9px] text-muted">{t.category}</div>
                    </div>
                  </td>
                  <td>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold border ${getPriorityBadgeClass(
                        t.priority
                      )}`}
                    >
                      {t.priority}
                    </span>
                  </td>
                  <td>
                    <StatusBadge status={t.status} label={t.statusLabel} />
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-300">
                      <User className="w-3 h-3 text-muted" />
                      {t.assignedTo}
                    </div>
                  </td>
                  <td className="text-muted text-[10px]">{t.created}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Knowledge Base & Live Support */}
      <div className="mt-5 grid grid-cols-3 gap-3.5">
        <Card title="Knowledge Base" subtitle="Self-serve documentation">
          <div className="space-y-3">
            {[
              'Distribution setup guide for Spotify & Apple',
              'Lossless audio encoding & WAV specifications',
              'Understanding royalty split contracts',
            ].map((article, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-2 rounded-lg bg-panel-2 hover:bg-panel-3 cursor-pointer transition-colors group"
              >
                <div className="flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-primary" />
                  <span className="text-[10px] text-slate-200 font-medium group-hover:text-white">
                    {article}
                  </span>
                </div>
                <ArrowRight className="w-3 h-3 text-muted group-hover:text-primary transition-colors" />
              </div>
            ))}
          </div>
        </Card>

        <Card title="Direct Support Channels" subtitle="Get help in real time">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between p-2.5 rounded-xl border border-line bg-panel-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-cyan/15 grid place-items-center text-cyan">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-white">Live AI Chatbot</div>
                  <div className="text-[9px] text-muted">24/7 instant resolution</div>
                </div>
              </div>
              <button className="c9-btn text-[9px] py-1 px-2.5">Start Chat</button>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-xl border border-line bg-panel-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-primary/15 grid place-items-center text-primary">
                  <HelpCircle className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-white">Priority Concierge</div>
                  <div className="text-[9px] text-muted">For Enterprise plans</div>
                </div>
              </div>
              <button className="c9-btn c9-btn-primary text-[9px] py-1 px-2.5">Contact</button>
            </div>
          </div>
        </Card>

        <Card title="System Operational Status" subtitle="All systems nominal">
          <div className="space-y-2 text-[10px]">
            <div className="flex items-center justify-between py-1 border-b border-line">
              <span className="text-muted flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> API Gateway
              </span>
              <span className="text-emerald-400 font-semibold">Operational</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-line">
              <span className="text-muted flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Audio CDN Ingestion
              </span>
              <span className="text-emerald-400 font-semibold">Operational</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-line">
              <span className="text-muted flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Payout Processing
              </span>
              <span className="text-emerald-400 font-semibold">Operational</span>
            </div>
            <div className="flex items-center justify-between py-1">
              <span className="text-muted flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-amber-400" /> Analytics Reporting
              </span>
              <span className="text-amber-400 font-semibold">Delayed (5m)</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
