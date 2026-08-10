import { useState } from 'react'
import { PageHeader, Card } from '@/components/ui'
import {
  User, Building2, Palette, Lock, KeyRound, CreditCard, Bell,
  Globe, Eye, HardDrive, Plug, Code, Globe2, Save, Upload,
} from 'lucide-react'

const categories = [
  { name: 'Profile', icon: User, active: true },
  { name: 'Workspace', icon: Building2 },
  { name: 'Brand', icon: Palette },
  { name: 'Security', icon: Lock },
  { name: 'Authentication', icon: KeyRound },
  { name: 'Billing', icon: CreditCard },
  { name: 'Notifications', icon: Bell },
  { name: 'Localization', icon: Globe },
  { name: 'Accessibility', icon: Eye },
  { name: 'Storage', icon: HardDrive },
  { name: 'Connected Apps', icon: Plug },
  { name: 'API', icon: Code },
  { name: 'Domains', icon: Globe2 },
]

export function SettingsPage() {
  const [activeCategory, setActiveCategory] = useState('Profile')

  return (
    <div>
      <PageHeader title="Settings" subtitle="Manage your workspace and preferences" />

      <div className="grid grid-cols-[220px_1fr] gap-3.5">
        {/* Category sidebar */}
        <Card title="Categories" className="self-start">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[11px] transition-colors mb-0.5 ${
                activeCategory === cat.name ? 'bg-primary/10 text-white' : 'text-[#9aacbf] hover:bg-white/[.03]'
              }`}
            >
              <cat.icon className="w-4 h-4" />
              {cat.name}
            </button>
          ))}
        </Card>

        {/* Settings form */}
        <Card title="Profile Settings" subtitle="Update your personal information">
          <div className="space-y-4 max-w-lg">
            {/* Avatar */}
            <div>
              <label className="text-[10px] text-muted block mb-2">Avatar</label>
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-full grid place-items-center bg-gradient-to-br from-[#334155] to-[#7c3aed] text-xl font-extrabold">
                  CP
                </div>
                <button className="c9-btn flex items-center gap-1.5">
                  <Upload className="w-3.5 h-3.5" /> Upload New
                </button>
              </div>
            </div>

            {/* Full Name */}
            <div>
              <label className="text-[10px] text-muted block mb-1.5">Full Name</label>
              <input
                type="text"
                defaultValue="Campus Pro I"
                className="c9-field w-full h-10 text-white text-[12px]"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-[10px] text-muted block mb-1.5">Email</label>
              <input
                type="email"
                defaultValue="campus@pro.com"
                className="c9-field w-full h-10 text-white text-[12px]"
              />
            </div>

            {/* Bio */}
            <div>
              <label className="text-[10px] text-muted block mb-1.5">Bio</label>
              <textarea
                rows={4}
                defaultValue="Music creator and podcaster from Lagos, Nigeria. Building the future of Afrobeats."
                className="c9-field w-full text-white text-[12px] p-2.5 resize-none"
              />
            </div>

            {/* Timezone */}
            <div>
              <label className="text-[10px] text-muted block mb-1.5">Timezone</label>
              <select className="c9-field w-full h-10 text-white text-[12px]">
                <option>Africa/Lagos (GMT+1)</option>
                <option>Europe/London (GMT+0)</option>
                <option>America/New_York (GMT-5)</option>
              </select>
            </div>

            {/* Save */}
            <button className="c9-btn c9-btn-primary flex items-center gap-1.5">
              <Save className="w-3.5 h-3.5" /> Save Changes
            </button>
          </div>
        </Card>
      </div>
    </div>
  )
}
