import { useState } from 'react'
import { PageHeader, Card } from '@/components/ui'
import {
  MessageSquare,
  Music,
  Mic,
  Sparkles,
  BarChart3,
  Image as ImageIcon,
  Languages,
  Shield,
  Plus,
  Paperclip,
  Send,
  Wand2,
} from 'lucide-react'

interface AITool {
  id: string
  name: string
  description: string
  icon: any
  badge?: string
}

const aiTools: AITool[] = [
  { id: 'chat', name: 'Chat', description: 'General AI Assistant', icon: MessageSquare },
  { id: 'music', name: 'Music AI', description: 'Melody & Track Gen', icon: Music, badge: 'PRO' },
  { id: 'podcast', name: 'Podcast AI', description: 'Show Scripts & Editing', icon: Mic },
  { id: 'marketing', name: 'Marketing AI', description: 'Social & Launch Copy', icon: Sparkles },
  { id: 'analytics', name: 'Analytics AI', description: 'Audience Insights', icon: BarChart3 },
  { id: 'image', name: 'Image AI', description: 'Cover Art & Banners', icon: ImageIcon },
  { id: 'translation', name: 'Translation', description: 'Multi-lingual Lyrics', icon: Languages },
  { id: 'copyright', name: 'Copyright', description: 'Conflict & Licensing', icon: Shield, badge: 'NEW' },
]

const promptChips = [
  { label: 'Generate podcast intro script for Ep 12', tool: 'podcast' },
  { label: 'Create album cover prompt in Cyberpunk style', tool: 'image' },
  { label: 'Write promotional launch tweet for new single', tool: 'marketing' },
  { label: 'Analyze top streaming countries & listeners', tool: 'analytics' },
  { label: 'Translate song lyrics to French & Swahili', tool: 'translation' },
  { label: 'Check track audio stem for copyright risks', tool: 'copyright' },
]

export function AIStudioPage() {
  const [selectedToolId, setSelectedToolId] = useState<string>('chat')
  const [inputText, setInputText] = useState<string>('')
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([])

  const selectedTool = aiTools.find((t) => t.id === selectedToolId) || aiTools[0]

  const handleChipClick = (promptLabel: string) => {
    setInputText(promptLabel)
  }

  const handleSend = () => {
    if (!inputText.trim()) return

    const newMessages = [
      ...messages,
      { role: 'user' as const, content: inputText },
      {
        role: 'assistant' as const,
        content: `I'm processing your request with Leema ${selectedTool.name}... Here is a preliminary creative draft based on "${inputText}".`,
      },
    ]

    setMessages(newMessages)
    setInputText('')
  }

  const handleNewChat = () => {
    setMessages([])
    setInputText('')
  }

  return (
    <div className="space-y-5 flex flex-col h-[calc(100vh-6rem)] min-h-[650px]">
      <PageHeader
        title="Leema AI"
        subtitle="Your AI creative assistant"
        actions={
          <button
            onClick={handleNewChat}
            className="c9-btn c9-btn-primary flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" /> New Chat
          </button>
        }
      />

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-4 flex-1 min-h-0">
        {/* Left Sidebar - AI Tools */}
        <Card className="p-3 overflow-y-auto flex flex-col justify-between">
          <div>
            <div className="text-[10px] font-bold text-muted uppercase tracking-wider mb-2 px-2">
              AI Tools
            </div>
            <div className="space-y-1">
              {aiTools.map((tool) => {
                const Icon = tool.icon
                const isActive = selectedToolId === tool.id

                return (
                  <button
                    key={tool.id}
                    onClick={() => setSelectedToolId(tool.id)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-purple-950 to-indigo-900 border border-purple-500/40 text-white shadow-md'
                        : 'text-slate-300 hover:bg-panel-2 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-7 h-7 rounded-lg grid place-items-center flex-shrink-0 ${
                          isActive
                            ? 'bg-primary text-white'
                            : 'bg-panel-3 text-muted'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate leading-tight">
                          {tool.name}
                        </div>
                        <div className="text-[9px] text-muted truncate">
                          {tool.description}
                        </div>
                      </div>
                    </div>

                    {tool.badge && (
                      <span className="text-[8px] font-extrabold px-1.5 py-0.5 rounded bg-cyan/20 text-cyan border border-cyan/30 ml-1">
                        {tool.badge}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-line text-[10px] text-muted flex items-center gap-2 px-2">
            <Wand2 className="w-3.5 h-3.5 text-cyan" />
            <span>Leema Engine v2.4 Active</span>
          </div>
        </Card>

        {/* Right Main Area */}
        <Card className="flex flex-col justify-between p-6 relative overflow-hidden bg-panel/90 border border-line">
          {/* Main Hero & Chat View Area */}
          <div className="flex-1 flex flex-col justify-center items-center overflow-y-auto max-h-[calc(100vh-280px)] px-2 my-auto">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center text-center max-w-lg mx-auto my-auto space-y-6">
                {/* Glowing Orb Animation Container */}
                <div className="relative w-28 h-28 grid place-items-center my-2">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-600 via-cyan-400 to-indigo-600 animate-pulse blur-xl opacity-60" />
                  <div className="relative w-24 h-28 rounded-full bg-gradient-to-br from-purple-500 via-indigo-600 to-cyan-500 p-0.5 shadow-2xl flex items-center justify-center">
                    <div className="w-full h-full rounded-full bg-[#07101d] grid place-items-center">
                      <Sparkles className="w-10 h-10 text-cyan animate-bounce" />
                    </div>
                  </div>
                </div>

                {/* Hero Greeting & Heading */}
                <div>
                  <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-purple-400 via-cyan-300 to-white bg-clip-text text-transparent m-0">
                    Hi Creator
                  </h1>
                  <p className="text-base text-slate-300 mt-2 font-medium">
                    What should we work on today?
                  </p>
                </div>

                {/* Prompt Chips */}
                <div className="w-full">
                  <div className="text-[10px] font-bold text-muted uppercase tracking-wider mb-3">
                    Suggested prompts for {selectedTool.name}
                  </div>
                  <div className="flex flex-wrap justify-center gap-2">
                    {promptChips.map((chip, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleChipClick(chip.label)}
                        className="text-xs bg-panel border border-line hover:border-primary/50 hover:bg-primary/10 text-slate-200 px-3.5 py-2 rounded-xl transition-all text-left shadow-sm flex items-center gap-2"
                      >
                        <Sparkles className="w-3 h-3 text-cyan flex-shrink-0" />
                        <span>{chip.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* Chat Thread View */
              <div className="w-full space-y-4 py-4">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex gap-3 ${
                      msg.role === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {msg.role === 'assistant' && (
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-cyan-500 grid place-items-center text-white flex-shrink-0 shadow-md">
                        <Sparkles className="w-4 h-4" />
                      </div>
                    )}
                    <div
                      className={`p-3.5 rounded-2xl max-w-xl text-xs leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-primary text-white rounded-br-none'
                          : 'bg-panel-2 border border-line text-slate-200 rounded-bl-none'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bottom Chat Input Bar */}
          <div className="pt-4 border-t border-line/80 mt-auto">
            <div className="flex items-center gap-2 bg-panel border border-line focus-within:border-primary/60 rounded-2xl p-2 shadow-lg transition-all">
              <button
                type="button"
                className="p-2 text-muted hover:text-white rounded-xl hover:bg-panel-3 transition-colors"
                title="Attach audio or asset file"
              >
                <Paperclip className="w-4 h-4" />
              </button>

              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={`Ask Leema anything about ${selectedTool.name}...`}
                className="flex-1 bg-transparent border-none outline-none text-xs text-white placeholder:text-muted px-2"
              />

              <button
                type="button"
                className="p-2 text-muted hover:text-white rounded-xl hover:bg-panel-3 transition-colors"
                title="Voice input"
              >
                <Mic className="w-4 h-4" />
              </button>

              <button
                onClick={handleSend}
                disabled={!inputText.trim()}
                className={`p-2.5 rounded-xl transition-all ${
                  inputText.trim()
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-cyan-glow scale-105'
                    : 'bg-panel-3 text-muted cursor-not-allowed'
                }`}
                title="Send to Leema AI"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
