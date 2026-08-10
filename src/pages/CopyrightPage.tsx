import { PageHeader, MetricCard, Card } from '@/components/ui'
import { Shield, AlertCircle, Scale, Plus } from 'lucide-react'

const claims = [
  { id: '1', asset: 'Oceans (Master Track)', type: 'Unauthorized Use', confidence: 94, status: 'claimed' as const, date: 'Aug 8, 2026' },
  { id: '2', asset: 'Lagos Nights — Cover Art', type: 'Image Copyright', confidence: 87, status: 'reviewing' as const, date: 'Aug 6, 2026' },
  { id: '3', asset: 'Heritage Album', type: 'Sample Match', confidence: 76, status: 'disputed' as const, date: 'Aug 3, 2026' },
  { id: '4', asset: 'Fire Anthem', type: 'Composition', confidence: 91, status: 'resolved' as const, date: 'Jul 28, 2026' },
]

const statusMap = {
  claimed: { label: 'Claimed', color: 'c9-status c9-status-review' },
  reviewing: { label: 'Reviewing', color: 'c9-status c9-status-draft' },
  disputed: { label: 'Disputed', color: 'c9-status c9-status-review' },
  resolved: { label: 'Resolved', color: 'c9-status c9-status-published' },
} as const

export function CopyrightPage() {
  return (
    <div>
      <PageHeader
        title="Copyright"
        subtitle="Protect your intellectual property"
        actions={
          <button className="c9-btn c9-btn-primary flex items-center gap-1.5">
            <Plus className="w-3.5 h-3.5" /> Register Asset
          </button>
        }
      />

      <div className="grid grid-cols-3 gap-3.5 mb-3.5">
        <MetricCard label="Protected Assets" value="42" icon={Shield} />
        <MetricCard label="Active Claims" value="3" delta="2 new" icon={AlertCircle} />
        <MetricCard label="Disputes" value="1" icon={Scale} />
      </div>

      <Card title="Copyright Claims" subtitle="Active and recent claims" flush>
        <table className="c9-table">
          <thead>
            <tr>
              <th>Asset</th>
              <th>Claim Type</th>
              <th>Confidence</th>
              <th>Status</th>
              <th>Filed</th>
            </tr>
          </thead>
          <tbody>
            {claims.map((c) => (
              <tr key={c.id}>
                <td><b className="text-[10px]">{c.asset}</b></td>
                <td className="text-muted text-[10px]">{c.type}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="w-[60px] h-[5px] bg-[#0a1422] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${c.confidence > 90 ? 'bg-[#ef4444]' : c.confidence > 80 ? 'bg-[#f59e0b]' : 'bg-[#22c55e]'}`}
                        style={{ width: `${c.confidence}%` }}
                      />
                    </div>
                    <span className="text-[9px] text-muted">{c.confidence}%</span>
                  </div>
                </td>
                <td>
                  <span className={statusMap[c.status].color}>{statusMap[c.status].label}</span>
                </td>
                <td className="text-muted text-[10px]">{c.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
