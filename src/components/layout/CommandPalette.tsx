import { Command } from 'cmdk'
import { useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Music, Mic, BookOpen, Radio, Video, FolderOpen,
  Sparkles, BarChart3, Users, Megaphone, DollarSign, ShoppingBag,
  Shield, UsersRound, Wallet, LifeBuoy, Settings, ShieldCheck,
  Upload, Plus,
} from 'lucide-react'
import { useEffect } from 'react'

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const ACTIONS = [
  { label: 'Go to Dashboard', path: '/dashboard', icon: LayoutDashboard, group: 'Navigation' },
  { label: 'Go to Music', path: '/music', icon: Music, group: 'Navigation' },
  { label: 'Go to Podcasts', path: '/podcasts', icon: Mic, group: 'Navigation' },
  { label: 'Go to Audiobooks', path: '/audiobooks', icon: BookOpen, group: 'Navigation' },
  { label: 'Go to Radio', path: '/radio', icon: Radio, group: 'Navigation' },
  { label: 'Go to Video', path: '/video', icon: Video, group: 'Navigation' },
  { label: 'Go to Media Library', path: '/media', icon: FolderOpen, group: 'Navigation' },
  { label: 'Open AI Studio (Leema)', path: '/ai-studio', icon: Sparkles, group: 'Navigation' },
  { label: 'Go to Analytics', path: '/analytics', icon: BarChart3, group: 'Navigation' },
  { label: 'Go to Audience', path: '/audience', icon: Users, group: 'Navigation' },
  { label: 'Go to Marketing', path: '/marketing', icon: Megaphone, group: 'Navigation' },
  { label: 'Go to Monetization', path: '/monetization', icon: DollarSign, group: 'Navigation' },
  { label: 'Go to Store', path: '/store', icon: ShoppingBag, group: 'Navigation' },
  { label: 'Go to Copyright', path: '/copyright', icon: Shield, group: 'Navigation' },
  { label: 'Go to Team', path: '/team', icon: UsersRound, group: 'Navigation' },
  { label: 'Go to Finance', path: '/finance', icon: Wallet, group: 'Navigation' },
  { label: 'Go to Support', path: '/support', icon: LifeBuoy, group: 'Navigation' },
  { label: 'Go to Settings', path: '/settings', icon: Settings, group: 'Navigation' },
  { label: 'Go to Admin', path: '/admin', icon: ShieldCheck, group: 'Navigation' },
  { label: 'Upload Media', path: '/media', icon: Upload, group: 'Quick Actions' },
  { label: 'Create Release', path: '/music', icon: Plus, group: 'Quick Actions' },
  { label: 'Create Podcast', path: '/podcasts', icon: Plus, group: 'Quick Actions' },
  { label: 'Create Campaign', path: '/marketing', icon: Megaphone, group: 'Quick Actions' },
  { label: 'View Analytics', path: '/analytics', icon: BarChart3, group: 'Quick Actions' },
]

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const navigate = useNavigate()

  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onOpenChange])

  if (!open) return null

  const grouped = ACTIONS.reduce((acc, item) => {
    if (!acc[item.group]) acc[item.group] = []
    acc[item.group].push(item)
    return acc
  }, {} as Record<string, typeof ACTIONS>)

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] bg-black/50 backdrop-blur-sm animate-fade-in"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="w-full max-w-xl bg-panel-2 border border-line rounded-2xl shadow-card overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <Command className="p-0">
          <div className="flex items-center gap-3 px-4 py-3 border-b border-line">
            <Sparkles className="w-4 h-4 text-muted" />
            <Command.Input
              autoFocus
              placeholder="Type a command or search..."
              className="flex-1 bg-transparent border-0 outline-none text-white text-sm"
            />
            <kbd className="text-[9px] border border-line px-1.5 py-1 rounded-[5px] text-muted">ESC</kbd>
          </div>
          <Command.List className="max-h-[400px] overflow-auto p-2">
            <Command.Empty className="text-muted text-sm text-center py-8">No results found.</Command.Empty>
            {Object.entries(grouped).map(([group, items]) => (
              <Command.Group key={group} heading={group} className="[&_[cmdk-group-heading]]:text-[#667891] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:text-[9px] [&_[cmdk-group-heading]]:font-extrabold [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:pt-2">
                {items.map((item) => (
                  <Command.Item
                    key={item.label}
                    onSelect={() => { navigate(item.path); onOpenChange(false) }}
                    className="flex items-center gap-3 px-2.5 py-2.5 rounded-lg cursor-pointer text-[#9aacbf] data-[selected=true]:bg-primary/10 data-[selected=true]:text-white transition-colors"
                  >
                    <item.icon className="w-4 h-4" />
                    <span className="text-[12px]">{item.label}</span>
                  </Command.Item>
                ))}
              </Command.Group>
            ))}
          </Command.List>
        </Command>
      </div>
    </div>
  )
}
