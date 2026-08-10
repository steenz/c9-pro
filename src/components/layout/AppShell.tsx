import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'
import { CommandPalette } from './CommandPalette'
import { useState, useEffect } from 'react'

export function AppShell() {
  const [commandOpen, setCommandOpen] = useState(false)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setCommandOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <div className="grid grid-cols-[250px_1fr] h-screen overflow-hidden">
      <Sidebar />
      <div className="min-w-0 flex flex-col h-screen">
        <Topbar onCommandOpen={() => setCommandOpen(true)} />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-[1500px] mx-auto animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
    </div>
  )
}
