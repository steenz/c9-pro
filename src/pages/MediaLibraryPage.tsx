import { useState } from 'react'
import { PageHeader, Card } from '@/components/ui'
import { Upload, Search, FolderOpen, Music, Video, Image, FileText, MoreHorizontal, HardDrive } from 'lucide-react'

const folders = [
  { name: 'All Files', icon: FolderOpen, active: true },
  { name: 'Audio', icon: Music },
  { name: 'Video', icon: Video },
  { name: 'Images', icon: Image },
  { name: 'Documents', icon: FileText },
]

const files = [
  { id: '1', emoji: '🎵', name: 'oceans_master_v3.wav', type: 'WAV', size: '42 MB', modified: 'Aug 10, 2026' },
  { id: '2', emoji: '🎨', name: 'lagos_nights_cover.jpg', type: 'JPG', size: '2.4 MB', modified: 'Aug 9, 2026' },
  { id: '3', emoji: '🎬', name: 'fire_anthem_video.mp4', type: 'MP4', size: '1.2 GB', modified: 'Aug 8, 2026' },
  { id: '4', emoji: '📄', name: 'royalty_split_agreement.pdf', type: 'PDF', size: '840 KB', modified: 'Aug 7, 2026' },
  { id: '5', emoji: '🎵', name: 'moonlight_instrumental.mp3', type: 'MP3', size: '8.2 MB', modified: 'Aug 6, 2026' },
  { id: '6', emoji: '🎨', name: 'heritage_album_art.png', type: 'PNG', size: '3.1 MB', modified: 'Aug 5, 2026' },
  { id: '7', emoji: '🎬', name: 'podcast_ep24_video.mp4', type: 'MP4', size: '680 MB', modified: 'Aug 4, 2026' },
  { id: '8', emoji: '📄', name: 'podcast_transcript_ep23.txt', type: 'TXT', size: '24 KB', modified: 'Aug 3, 2026' },
]

export function MediaLibraryPage() {
  const [activeFolder, setActiveFolder] = useState('All Files')

  return (
    <div>
      <PageHeader
        title="Media Library"
        subtitle="All your assets in one place"
        actions={
          <button className="c9-btn c9-btn-primary flex items-center gap-1.5">
            <Upload className="w-3.5 h-3.5" /> Upload
          </button>
        }
      />

      <div className="grid grid-cols-[200px_1fr] gap-3.5">
        {/* Folder sidebar */}
        <Card title="Folders">
          {folders.map((f) => (
            <button
              key={f.name}
              onClick={() => setActiveFolder(f.name)}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[11px] transition-colors mb-0.5 ${
                activeFolder === f.name ? 'bg-primary/10 text-white' : 'text-[#9aacbf] hover:bg-white/[.03]'
              }`}
            >
              <f.icon className="w-4 h-4" />
              {f.name}
            </button>
          ))}
        </Card>

        {/* File table */}
        <Card flush>
          <div className="flex items-center gap-2 px-4 py-3 border-b border-line">
            <div className="flex items-center gap-2 h-9 flex-1 max-w-[240px] border border-line bg-panel rounded-[9px] px-2.5">
              <Search className="w-3.5 h-3.5 text-muted" />
              <input placeholder="Search files..." className="bg-transparent border-0 outline-none text-[11px] text-white w-full" />
            </div>
            <select className="c9-field">
              <option>All Types</option>
              <option>Audio</option>
              <option>Video</option>
              <option>Images</option>
              <option>Documents</option>
            </select>
            <select className="c9-field">
              <option>Newest First</option>
              <option>Oldest First</option>
              <option>Name A-Z</option>
              <option>Largest First</option>
            </select>
          </div>
          <table className="c9-table">
            <thead>
              <tr>
                <th style={{ width: '32px' }}><input type="checkbox" className="accent-[#7c3aed]" /></th>
                <th>File</th>
                <th>Type</th>
                <th>Size</th>
                <th>Modified</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {files.map((f) => (
                <tr key={f.id}>
                  <td><input type="checkbox" className="accent-[#7c3aed]" /></td>
                  <td>
                    <div className="flex items-center gap-2.5">
                      <span className="text-base">{f.emoji}</span>
                      <b className="text-[10px]">{f.name}</b>
                    </div>
                  </td>
                  <td className="text-muted text-[10px]">{f.type}</td>
                  <td className="text-[10px]">{f.size}</td>
                  <td className="text-muted text-[10px]">{f.modified}</td>
                  <td><MoreHorizontal className="w-4 h-4 text-muted cursor-pointer hover:text-white" /></td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Storage bar */}
          <div className="px-4 py-3 border-t border-line flex items-center gap-3">
            <HardDrive className="w-4 h-4 text-muted" />
            <span className="text-[10px] text-muted">Storage: 14.2 GB / 50 GB</span>
            <div className="flex-1 h-[7px] bg-[#0a1422] rounded-full overflow-hidden max-w-[200px]">
              <div className="h-full rounded-full bg-gradient-to-r from-[#7c3aed] to-[#06b6d4]" style={{ width: '28%' }} />
            </div>
            <span className="text-[9px] text-muted">28% used</span>
          </div>
        </Card>
      </div>
    </div>
  )
}
