import {
  LayoutDashboard, Music, Mic, BookOpen, Radio, Video, FolderOpen,
  Sparkles, BarChart3, Users, Megaphone, DollarSign, ShoppingBag,
  Shield, UsersRound, Wallet, LifeBuoy, Settings, ShieldCheck,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type NavRole = 'primary' | 'admin'

export interface NavItem {
  label: string
  path: string
  icon: LucideIcon
  role: NavRole
  badge?: string
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, role: 'primary' },
  { label: 'Music', path: '/music', icon: Music, role: 'primary' },
  { label: 'Podcasts', path: '/podcasts', icon: Mic, role: 'primary' },
  { label: 'Audiobooks', path: '/audiobooks', icon: BookOpen, role: 'primary' },
  { label: 'Radio', path: '/radio', icon: Radio, role: 'primary' },
  { label: 'Video', path: '/video', icon: Video, role: 'primary' },
  { label: 'Media Library', path: '/media', icon: FolderOpen, role: 'primary' },
  { label: 'AI Studio', path: '/ai-studio', icon: Sparkles, role: 'primary', badge: 'Leema' },
  { label: 'Analytics', path: '/analytics', icon: BarChart3, role: 'primary' },
  { label: 'Audience', path: '/audience', icon: Users, role: 'primary' },
  { label: 'Marketing', path: '/marketing', icon: Megaphone, role: 'primary' },
  { label: 'Monetization', path: '/monetization', icon: DollarSign, role: 'primary' },
  { label: 'Store', path: '/store', icon: ShoppingBag, role: 'primary' },
  { label: 'Copyright', path: '/copyright', icon: Shield, role: 'primary' },
  { label: 'Team', path: '/team', icon: UsersRound, role: 'primary' },
  { label: 'Finance', path: '/finance', icon: Wallet, role: 'primary' },
  { label: 'Support', path: '/support', icon: LifeBuoy, role: 'primary' },
  { label: 'Settings', path: '/settings', icon: Settings, role: 'primary' },
  { label: 'Admin', path: '/admin', icon: ShieldCheck, role: 'admin' },
]
