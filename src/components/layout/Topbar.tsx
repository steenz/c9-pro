import { Search, Bell, HelpCircle, Sparkles, ChevronDown } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface TopbarProps {
  onCommandOpen: () => void
}

export function Topbar({ onCommandOpen }: TopbarProps) {
  const navigate = useNavigate()

  return (
    <header className="h-[62px] border-b border-line flex items-center px-5 gap-3.5 bg-[rgba(7,16,29,.72)] backdrop-blur-xl z-10">
      {/* Search */}
      <button
        onClick={onCommandOpen}
        className="flex items-center gap-2 h-9 w-full max-w-[430px] border border-line bg-white/[.035] rounded-[10px] px-3 text-muted"
      >
        <Search className="w-4 h-4" />
        <span className="text-[12px] flex-1 text-left">Search or type a command...</span>
        <kbd className="text-[9px] border border-line px-1.5 py-1 rounded-[5px]">⌘K</kbd>
      </button>

      <div className="flex-1" />

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => navigate('/ai-studio')}
          className="w-[34px] h-[34px] border border-line bg-white/[.025] rounded-[10px] grid place-items-center text-[#b8c5d7] hover:text-white hover:bg-white/[.06] transition-colors"
        >
          <Sparkles className="w-4 h-4" />
        </button>
        <button className="w-[34px] h-[34px] border border-line bg-white/[.025] rounded-[10px] grid place-items-center text-[#b8c5d7] hover:text-white hover:bg-white/[.06] transition-colors relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#ec4899] rounded-full" />
        </button>
        <button className="w-[34px] h-[34px] border border-line bg-white/[.025] rounded-[10px] grid place-items-center text-[#b8c5d7] hover:text-white hover:bg-white/[.06] transition-colors">
          <HelpCircle className="w-4 h-4" />
        </button>

        {/* Profile */}
        <div className="flex items-center gap-2 ml-1 cursor-pointer">
          <div className="w-[34px] h-[34px] rounded-full grid place-items-center bg-gradient-to-br from-[#334155] to-[#7c3aed] text-[12px] font-extrabold">
            CP
          </div>
          <div>
            <b className="text-[11px] block">Campus Pro</b>
            <small className="text-muted text-[9px]">Owner</small>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-muted" />
        </div>
      </div>
    </header>
  )
}
