import { NavLink } from 'react-router-dom'
import { NAV_ITEMS } from '@/config/navigation'
import { ChevronDown, Sun, Moon } from 'lucide-react'
import { useState } from 'react'

export function Sidebar() {
  const primaryItems = NAV_ITEMS.filter((n) => n.role === 'primary')
  const adminItems = NAV_ITEMS.filter((n) => n.role === 'admin')
  const [dark, setDark] = useState(true)

  return (
    <aside className="bg-[rgba(5,12,23,.92)] border-r border-line flex flex-col py-4 px-3.5 z-10 h-full">
      {/* Brand */}
      <div className="flex items-center gap-2.5 px-2.5 pb-5">
        <div className="w-[34px] h-[34px] rounded-[10px] bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4] grid place-items-center font-black text-sm shadow-[0_0_24px_rgba(124,58,237,.35)]">
          C9
        </div>
        <div>
          <strong className="text-[17px]">C9 PRO</strong>
          <span className="text-[10px] text-[#b8c4d6] ml-0.5">Creator OS</span>
        </div>
      </div>

      {/* Workspace switcher */}
      <div className="bg-panel border border-line rounded-xl px-2.5 py-2.5 mb-4 flex items-center gap-2.5 mx-0.5">
        <div className="w-[30px] h-[30px] rounded-full grid place-items-center bg-gradient-to-br from-[#334155] to-[#7c3aed] text-[12px] font-extrabold">
          CP
        </div>
        <div className="flex-1 min-w-0">
          <b className="text-[12px] block">Campus Pro</b>
          <small className="text-muted text-[10px]">Owner</small>
        </div>
        <ChevronDown className="w-4 h-4 text-muted" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-auto">
        <div className="text-[#667891] uppercase tracking-[.12em] text-[9px] font-extrabold mx-1.5 my-2.5">Workspace</div>
        {primaryItems.map((item) => (
          <NavLink key={item.path} to={item.path} className={({ isActive }) =>
            `c9-nav-item ${isActive ? 'c9-nav-item-active' : ''}`
          }>
            <item.icon className="w-[18px] h-[18px] flex-shrink-0" />
            <span className="text-[12px]">{item.label}</span>
            {item.badge && (
              <span className="ml-auto bg-[#ec4899] text-white rounded-full px-1.5 text-[9px] font-bold">
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}

        <div className="text-[#667891] uppercase tracking-[.12em] text-[9px] font-extrabold mx-1.5 my-2.5">Administration</div>
        {adminItems.map((item) => (
          <NavLink key={item.path} to={item.path} className={({ isActive }) =>
            `c9-nav-item ${isActive ? 'c9-nav-item-active' : ''}`
          }>
            <item.icon className="w-[18px] h-[18px] flex-shrink-0" />
            <span className="text-[12px]">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom bar */}
      <div className="border-t border-line pt-3">
        <button
          onClick={() => setDark(!dark)}
          className="flex items-center justify-between w-full text-muted text-[11px] px-2.5 py-2.5"
        >
          <span>Dark Theme</span>
          {dark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </button>
      </div>
    </aside>
  )
}
