import { useState } from 'react'
import { PageHeader, MetricCard, Card, StatusBadge } from '@/components/ui'
import {
  Wallet,
  Clock,
  DollarSign,
  ArrowUpRight,
  ArrowDownLeft,
  Download,
  CreditCard,
  Building2,
  Filter,
} from 'lucide-react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
} from 'recharts'

const chartTooltipStyle = {
  backgroundColor: '#0c1727',
  border: '1px solid rgba(148,163,184,.14)',
  borderRadius: '10px',
  fontSize: '11px',
  color: '#f5f7fb',
}

const revenueData = [
  { month: 'Jan', revenue: 3200, payouts: 2500 },
  { month: 'Feb', revenue: 4100, payouts: 3000 },
  { month: 'Mar', revenue: 3800, payouts: 3200 },
  { month: 'Apr', revenue: 5200, payouts: 4100 },
  { month: 'May', revenue: 6100, payouts: 5000 },
  { month: 'Jun', revenue: 5800, payouts: 4800 },
  { month: 'Jul', revenue: 7300, payouts: 6200 },
  { month: 'Aug', revenue: 8200, payouts: 7100 },
]

interface Transaction {
  id: string
  date: string
  source: string
  category: string
  amount: string
  isPositive: boolean
  status: 'published' | 'draft' | 'review'
  statusLabel: string
}

const sampleTransactions: Transaction[] = [
  {
    id: 'tx_101',
    date: 'Aug 10, 2026',
    source: 'Spotify Royalty Payout',
    category: 'Streaming',
    amount: '+$4,250.00',
    isPositive: true,
    status: 'published',
    statusLabel: 'Completed',
  },
  {
    id: 'tx_102',
    date: 'Aug 08, 2026',
    source: 'Apple Music Streams',
    category: 'Streaming',
    amount: '+$2,180.50',
    isPositive: true,
    status: 'published',
    statusLabel: 'Completed',
  },
  {
    id: 'tx_103',
    date: 'Aug 05, 2026',
    source: 'Official Merch & Vinyl Sales',
    category: 'Store',
    amount: '+$890.00',
    isPositive: true,
    status: 'published',
    statusLabel: 'Completed',
  },
  {
    id: 'tx_104',
    date: 'Aug 02, 2026',
    source: 'Bank Transfer Withdrawal (ACH)',
    category: 'Payout',
    amount: '-$2,500.00',
    isPositive: false,
    status: 'review',
    statusLabel: 'Pending',
  },
  {
    id: 'tx_105',
    date: 'Jul 28, 2026',
    source: 'YouTube Content ID Monetization',
    category: 'Video Sync',
    amount: '+$1,420.00',
    isPositive: true,
    status: 'published',
    statusLabel: 'Completed',
  },
  {
    id: 'tx_106',
    date: 'Jul 24, 2026',
    source: 'Sync Licensing - TV Commercial',
    category: 'Licensing',
    amount: '+$350.00',
    isPositive: true,
    status: 'draft',
    statusLabel: 'Failed',
  },
]

export function FinancePage() {
  const [filterCategory, setFilterCategory] = useState('All')

  const filteredTransactions = sampleTransactions.filter(
    (t) => filterCategory === 'All' || t.category === filterCategory
  )

  return (
    <div>
      <PageHeader
        title="Finance"
        subtitle="Wallet, revenue, and payouts"
        actions={
          <div className="flex gap-2">
            <button className="c9-btn flex items-center gap-1.5">
              <Download className="w-3.5 h-3.5" /> Statement
            </button>
            <button className="c9-btn c9-btn-primary flex items-center gap-1.5">
              <ArrowUpRight className="w-3.5 h-3.5" /> Withdraw
            </button>
          </div>
        }
      />

      {/* Metric Cards - Wallet */}
      <div className="grid grid-cols-3 gap-3.5 mb-5">
        <MetricCard
          label="Available Balance"
          value="$12,420"
          delta="Ready for instant withdrawal"
          deltaPositive={true}
          icon={Wallet}
        />
        <MetricCard
          label="Pending Clearance"
          value="$3,200"
          delta="Expected in 3 business days"
          deltaPositive={true}
          icon={Clock}
        />
        <MetricCard
          label="Lifetime Earnings"
          value="$48,920"
          delta="+18.4% growth YoY"
          deltaPositive={true}
          icon={DollarSign}
        />
      </div>

      {/* Chart Section */}
      <div className="mb-5">
        <Card
          title="Revenue & Payout History"
          subtitle="Monthly revenue trends over the last 8 months"
          action={
            <div className="flex items-center gap-4 text-[10px]">
              <span className="flex items-center gap-1.5 text-muted">
                <span className="w-2.5 h-2.5 rounded-full bg-primary inline-block" /> Revenue
              </span>
              <span className="flex items-center gap-1.5 text-muted">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan inline-block" /> Payouts
              </span>
            </div>
          }
        >
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="payGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.08)" vertical={false} />
                <XAxis dataKey="month" stroke="#708198" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis
                  stroke="#708198"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(val) => `$${val}`}
                />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#7c3aed"
                  strokeWidth={2}
                  fill="url(#revGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="payouts"
                  stroke="#06b6d4"
                  strokeWidth={2}
                  fill="url(#payGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Transactions Table */}
      <Card
        title="Recent Transactions"
        subtitle="Detailed ledger of incoming earnings and payouts"
        flush
        action={
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-muted" />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="c9-field text-[10px] bg-panel cursor-pointer"
            >
              <option value="All">All Categories</option>
              <option value="Streaming">Streaming</option>
              <option value="Store">Store</option>
              <option value="Payout">Payout</option>
              <option value="Licensing">Licensing</option>
            </select>
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="c9-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Source / Description</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="text-muted text-[10px]">{tx.date}</td>
                  <td>
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-7 h-7 rounded-lg grid place-items-center ${
                          tx.isPositive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                        }`}
                      >
                        {tx.isPositive ? (
                          <ArrowDownLeft className="w-3.5 h-3.5" />
                        ) : (
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        )}
                      </div>
                      <span className="font-semibold text-white text-[11px]">{tx.source}</span>
                    </div>
                  </td>
                  <td>
                    <span className="text-muted text-[10px] bg-panel-2 px-2 py-0.5 rounded-md border border-line">
                      {tx.category}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`font-bold text-[11px] ${
                        tx.isPositive ? 'text-emerald-400' : 'text-slate-300'
                      }`}
                    >
                      {tx.amount}
                    </span>
                  </td>
                  <td>
                    <StatusBadge status={tx.status} label={tx.statusLabel} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Payment Accounts */}
      <div className="mt-5 grid grid-cols-2 gap-3.5">
        <Card title="Primary Payout Method" subtitle="Where funds are transferred">
          <div className="p-3 bg-panel-2 rounded-xl border border-line flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/15 grid place-items-center text-primary">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-bold text-white">Chase Business Checking</div>
                <div className="text-[9px] text-muted">Account ending in •••• 8842</div>
              </div>
            </div>
            <span className="text-[9px] bg-emerald-500/15 text-emerald-400 px-2 py-1 rounded-full font-bold">
              Verified
            </span>
          </div>
        </Card>

        <Card title="Tax & Compliance" subtitle="W-9 & Tax reporting status">
          <div className="p-3 bg-panel-2 rounded-xl border border-line flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan/15 grid place-items-center text-cyan">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-bold text-white">2026 W-9 Form Submitted</div>
                <div className="text-[9px] text-muted">1099-MISC automated reporting active</div>
              </div>
            </div>
            <span className="text-[9px] bg-cyan/15 text-cyan px-2 py-1 rounded-full font-bold">
              Active
            </span>
          </div>
        </Card>
      </div>
    </div>
  )
}
