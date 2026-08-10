import { create } from 'zustand'
import type { Profile, Workspace } from '@/types'

interface AppState {
  user: Profile | null
  workspace: Workspace | null
  workspaces: Workspace[]
  sidebarCollapsed: boolean
  setUser: (user: Profile | null) => void
  setWorkspace: (ws: Workspace) => void
  setWorkspaces: (wss: Workspace[]) => void
  toggleSidebar: () => void
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  workspace: null,
  workspaces: [],
  sidebarCollapsed: false,
  setUser: (user) => set({ user }),
  setWorkspace: (workspace) => set({ workspace }),
  setWorkspaces: (workspaces) => set({ workspaces }),
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
}))
