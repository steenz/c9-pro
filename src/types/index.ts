// C9 PRO — Core Types

export type ReleaseType = 'single' | 'ep' | 'album' | 'compilation'
export type ReleaseStatus = 'draft' | 'review' | 'published' | 'scheduled' | 'archived'
export type ContentStatus = 'draft' | 'review' | 'published' | 'scheduled' | 'archived'
export type TransactionStatus = 'completed' | 'pending' | 'failed'
export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed'
export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent'
export type ClaimStatus = 'detected' | 'claimed' | 'disputed' | 'reviewing' | 'resolved' | 'appealed'
export type CampaignStatus = 'draft' | 'scheduled' | 'active' | 'completed' | 'paused'
export type CampaignChannel = 'email' | 'sms' | 'push' | 'social' | 'smart_link'
export type MemberRole = 'owner' | 'admin' | 'manager' | 'editor' | 'producer' | 'creator' | 'marketing' | 'finance' | 'support' | 'moderator' | 'advertiser' | 'viewer'
export type MemberStatus = 'active' | 'invited' | 'suspended'

export interface Profile {
  id: string
  email: string
  fullName: string
  avatarUrl?: string
  bio?: string
  role: MemberRole
  workspaceId: string
}

export interface Workspace {
  id: string
  name: string
  slug: string
  ownerId: string
  branding?: {
    logoUrl?: string
    primaryColor?: string
    accentColor?: string
  }
}

export interface Release {
  id: string
  title: string
  type: ReleaseType
  status: ReleaseStatus
  artistId: string
  artistName: string
  artworkUrl?: string
  releaseDate?: string
  tracks: Track[]
  metadata: ReleaseMetadata
  createdAt: string
  updatedAt: string
}

export interface Track {
  id: string
  releaseId: string
  title: string
  audioUrl?: string
  duration?: number
  isrc?: string
  genre?: string
  subgenre?: string
  language?: string
  explicit: boolean
  lyrics?: string
  credits: Credit[]
  royaltySplits: RoyaltySplit[]
}

export interface Credit {
  id: string
  trackId: string
  name: string
  role: string
  share?: number
}

export interface RoyaltySplit {
  id: string
  trackId: string
  recipientName: string
  recipientEmail?: string
  share: number
}

export interface ReleaseMetadata {
  upc?: string
  label?: string
  copyrightYear?: number
  copyrightOwner?: string
  composer?: string
  producer?: string
  territories?: string[]
}

export interface Podcast {
  id: string
  title: string
  description: string
  artworkUrl?: string
  rssUrl?: string
  language: string
  category: string
  explicit: boolean
  subscriberCount: number
  episodeCount: number
  status: ContentStatus
}

export interface PodcastEpisode {
  id: string
  podcastId: string
  seasonId?: string
  title: string
  description: string
  audioUrl?: string
  duration?: number
  episodeNumber: number
  seasonNumber: number
  status: ContentStatus
  publishedAt?: string
  hasTranscript: boolean
  hasChapters: boolean
}

export interface MediaAsset {
  id: string
  name: string
  type: 'audio' | 'video' | 'image' | 'document'
  mimeType: string
  size: number
  url: string
  folderId?: string
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface Transaction {
  id: string
  date: string
  source: string
  amount: number
  currency: string
  status: TransactionStatus
  type: 'credit' | 'debit'
  description?: string
}

export interface Wallet {
  id: string
  available: number
  pending: number
  lifetime: number
  currency: string
}

export interface Campaign {
  id: string
  name: string
  channel: CampaignChannel
  audience: string
  status: CampaignStatus
  sent: number
  opened: number
  scheduledAt?: string
  createdAt: string
}

export interface SupportTicket {
  id: string
  subject: string
  priority: TicketPriority
  status: TicketStatus
  assignedTo?: string
  createdAt: string
  category: string
}

export interface CopyrightClaim {
  id: string
  assetTitle: string
  claimType: string
  confidenceScore: number
  status: ClaimStatus
  filedDate: string
}

export interface TeamMember {
  id: string
  name: string
  email: string
  role: MemberRole
  status: MemberStatus
  lastActive: string
  avatarUrl?: string
}

export interface Notification {
  id: string
  type: string
  title: string
  message: string
  read: boolean
  createdAt: string
  category: 'security' | 'content' | 'music' | 'podcast' | 'finance' | 'copyright' | 'marketing' | 'team' | 'support' | 'moderation' | 'system'
}
