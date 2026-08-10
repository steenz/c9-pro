import { useState } from 'react'
import { PageHeader, MetricCard, Card, StatusBadge } from '@/components/ui'
import {
  Users,
  Shield,
  Mail,
  UserPlus,
  MoreHorizontal,
  Search,
  Clock,
  UserCheck,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react'

interface TeamMember {
  id: string
  name: string
  email: string
  role: string
  roleBadgeColor: string
  status: 'published' | 'draft' | 'review'
  statusLabel: string
  lastActive: string
  avatar: string
}

const sampleMembers: TeamMember[] = [
  {
    id: 'usr_1',
    name: 'Alex Morgan',
    email: 'alex.m@c9pro.com',
    role: 'Workspace Owner',
    roleBadgeColor: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
    status: 'published',
    statusLabel: 'Active',
    lastActive: '2 mins ago',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'usr_2',
    name: 'Sarah Chen',
    email: 'sarah.c@c9pro.com',
    role: 'Studio Admin',
    roleBadgeColor: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
    status: 'published',
    statusLabel: 'Active',
    lastActive: '1 hour ago',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'usr_3',
    name: 'Marcus Vance',
    email: 'marcus.v@c9pro.com',
    role: 'Lead Audio Engineer',
    roleBadgeColor: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
    status: 'published',
    statusLabel: 'Active',
    lastActive: '3 hours ago',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'usr_4',
    name: 'Elena Rostova',
    email: 'elena.r@c9pro.com',
    role: 'Billing Manager',
    roleBadgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    status: 'published',
    statusLabel: 'Active',
    lastActive: 'Yesterday',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'usr_5',
    name: 'David Kalu',
    email: 'david.k@c9pro.com',
    role: 'Content Producer',
    roleBadgeColor: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    status: 'published',
    statusLabel: 'Active',
    lastActive: '2 days ago',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'usr_6',
    name: 'Maya Lin',
    email: 'maya.l@c9pro.com',
    role: 'Media Analyst',
    roleBadgeColor: 'bg-slate-500/15 text-slate-400 border-slate-500/30',
    status: 'published',
    statusLabel: 'Active',
    lastActive: '5 days ago',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80',
  },
]

export function TeamPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRole, setSelectedRole] = useState('All')

  const filteredMembers = sampleMembers.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRole = selectedRole === 'All' || m.role.toLowerCase().includes(selectedRole.toLowerCase())
    return matchesSearch && matchesRole
  })

  return (
    <div>
      <PageHeader
        title="Team"
        subtitle="Members, roles, and permissions"
        actions={
          <button className="c9-btn c9-btn-primary flex items-center gap-1.5">
            <UserPlus className="w-3.5 h-3.5" /> Invite Member
          </button>
        }
      />

      {/* Metric Cards */}
      <div className="grid grid-cols-3 gap-3.5 mb-5">
        <MetricCard label="Members" value="8" delta="+2 this month" deltaPositive={true} icon={Users} />
        <MetricCard label="Roles" value="6" delta="Custom policies active" deltaPositive={true} icon={Shield} />
        <MetricCard label="Pending Invites" value="2" delta="Expires in 48h" deltaPositive={true} icon={Mail} />
      </div>

      {/* Members Section */}
      <Card
        title="Team Members"
        subtitle="Manage access level, roles and workspace permissions"
        flush
        action={
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                placeholder="Search member or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="c9-field pl-8 w-52 text-[11px]"
              />
            </div>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="c9-field text-[11px] bg-panel cursor-pointer"
            >
              <option value="All">All Roles</option>
              <option value="Admin">Admin</option>
              <option value="Producer">Producer</option>
              <option value="Manager">Manager</option>
            </select>
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="c9-table">
            <thead>
              <tr>
                <th>Member</th>
                <th>Role</th>
                <th>Status</th>
                <th>Last Active</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map((m) => (
                <tr key={m.id} className="hover:bg-white/[0.02] transition-colors">
                  <td>
                    <div className="flex items-center gap-3">
                      <img
                        src={m.avatar}
                        alt={m.name}
                        className="w-8 h-8 rounded-full object-cover ring-1 ring-white/10"
                      />
                      <div>
                        <div className="font-semibold text-[11px] text-white flex items-center gap-1.5">
                          {m.name}
                        </div>
                        <div className="text-muted text-[10px]">{m.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-medium border ${m.roleBadgeColor}`}
                    >
                      {m.role}
                    </span>
                  </td>
                  <td>
                    <StatusBadge status={m.status} label={m.statusLabel} />
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5 text-muted text-[10px]">
                      <Clock className="w-3 h-3 text-[#708198]" />
                      {m.lastActive}
                    </div>
                  </td>
                  <td className="text-right">
                    <button className="p-1.5 hover:bg-panel-2 rounded-lg text-muted hover:text-white transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Pending Invitations Banner */}
      <div className="mt-5 grid grid-cols-2 gap-3.5">
        <Card title="Pending Invitations" subtitle="Invites awaiting acceptance">
          <div className="space-y-3">
            {[
              { email: 'jordan.p@partner.com', role: 'Guest Contributor', sent: '1 day ago' },
              { email: 'kevin.d@studio.io', role: 'Audio Engineer', sent: '3 days ago' },
            ].map((invite, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-2.5 rounded-xl bg-panel-2/60 border border-line"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-primary/10 grid place-items-center text-primary">
                    <Mail className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-white">{invite.email}</div>
                    <div className="text-[9px] text-muted">
                      {invite.role} • Sent {invite.sent}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button className="px-2 py-1 bg-white/5 hover:bg-white/10 rounded-md text-[9px] text-white transition-colors">
                    Resend
                  </button>
                  <button className="px-2 py-1 bg-danger/10 hover:bg-danger/20 text-danger rounded-md text-[9px] transition-colors">
                    Revoke
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Security & Role Policies" subtitle="Access control rules">
          <div className="space-y-2.5 text-[10px]">
            <div className="flex items-center justify-between py-1.5 border-b border-line">
              <span className="text-muted flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Two-Factor Authentication (2FA)
              </span>
              <span className="text-emerald-400 font-semibold">Enforced</span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-line">
              <span className="text-muted flex items-center gap-2">
                <UserCheck className="w-3.5 h-3.5 text-cyan" />
                Single Sign-On (SSO)
              </span>
              <span className="text-cyan font-semibold">Active</span>
            </div>
            <div className="flex items-center justify-between py-1.5">
              <span className="text-muted flex items-center gap-2">
                <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                Session Timeout
              </span>
              <span className="text-white font-medium">12 Hours</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
