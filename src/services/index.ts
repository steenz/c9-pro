// C9 PRO — Service Layer
// All external dependencies isolated behind service interfaces
// Per directive: "Every external dependency must be isolated behind a service interface"

// ---- Auth Service ----
export interface AuthService {
  register(email: string, password: string, fullName: string): Promise<Profile>
  login(email: string, password: string): Promise<Profile>
  logout(): Promise<void>
  resetPassword(email: string): Promise<void>
  getCurrentUser(): Profile | null
  onAuthChange(cb: (user: Profile | null) => void): () => void
}

// ---- Music Service ----
export interface MusicService {
  listReleases(filter?: { status?: ReleaseStatus; type?: ReleaseType }): Promise<Release[]>
  getRelease(id: string): Promise<Release | null>
  createRelease(data: Partial<Release>): Promise<Release>
  updateRelease(id: string, data: Partial<Release>): Promise<Release>
  deleteRelease(id: string): Promise<void>
  publishRelease(id: string): Promise<Release>
  scheduleRelease(id: string, date: string): Promise<Release>
}

// ---- Podcast Service ----
export interface PodcastService {
  listShows(): Promise<Podcast[]>
  getShow(id: string): Promise<Podcast | null>
  createShow(data: Partial<Podcast>): Promise<Podcast>
  listEpisodes(podcastId: string): Promise<PodcastEpisode[]>
  createEpisode(data: Partial<PodcastEpisode>): Promise<PodcastEpisode>
  publishEpisode(id: string): Promise<PodcastEpisode>
  generateRss(podcastId: string): Promise<string>
}

// ---- Media Service ----
export interface MediaService {
  listAssets(folderId?: string, type?: string): Promise<MediaAsset[]>
  uploadAsset(file: File, folderId?: string): Promise<MediaAsset>
  deleteAsset(id: string): Promise<void>
  renameAsset(id: string, name: string): Promise<MediaAsset>
  moveAsset(id: string, folderId: string): Promise<MediaAsset>
}

// ---- Finance Service ----
export interface FinanceService {
  getWallet(): Promise<Wallet>
  listTransactions(filter?: { status?: TransactionStatus }): Promise<Transaction[]>
  requestPayout(amount: number): Promise<Transaction>
  getEarnings(range: { from: string; to: string }): Promise<{ total: number; bySource: Record<string, number> }>
}

// ---- AI Service (Leema) ----
export interface AIService {
  chat(message: string, context?: Record<string, unknown>): Promise<string>
  generateContent(type: string, params: Record<string, unknown>): Promise<string>
  analyzeAnalytics(range: { from: string; to: string }): Promise<string>
  generateTranscript(audioUrl: string): Promise<string>
}

// ---- Analytics Service ----
export interface AnalyticsService {
  getOverview(range: { from: string; to: string }): Promise<{
    listeners: number
    streams: number
    revenue: number
    downloads: number
    followers: number
  }>
  getRevenueSeries(range: { from: string; to: string }): Promise<{ date: string; value: number }[]>
  getGeography(): Promise<{ country: string; count: number }[]>
  getDevices(): Promise<{ device: string; percentage: number }[]>
}

// ---- Audience Service ----
export interface AudienceService {
  listFollowers(): Promise<{ id: string; name: string; country: string; joined: string; engagement: number }[]>
  listSegments(): Promise<{ id: string; name: string; count: number; type: string }[]>
  createSegment(name: string, conditions: Record<string, unknown>): Promise<void>
}

// ---- Marketing Service ----
export interface MarketingService {
  listCampaigns(): Promise<Campaign[]>
  createCampaign(data: Partial<Campaign>): Promise<Campaign>
  launchCampaign(id: string): Promise<Campaign>
}

// ---- Copyright Service ----
export interface CopyrightService {
  listClaims(): Promise<CopyrightClaim[]>
  fileClaim(data: Partial<CopyrightClaim>): Promise<CopyrightClaim>
  disputeClaim(id: string, evidence: string): Promise<void>
  resolveClaim(id: string, decision: string): Promise<void>
}

// ---- Team Service ----
export interface TeamService {
  listMembers(): Promise<TeamMember[]>
  inviteMember(email: string, role: MemberRole): Promise<void>
  updateMemberRole(id: string, role: MemberRole): Promise<void>
  removeMember(id: string): Promise<void>
}

// ---- Support Service ----
export interface SupportService {
  listTickets(): Promise<SupportTicket[]>
  createTicket(subject: string, priority: TicketPriority, category: string): Promise<SupportTicket>
  respondToTicket(id: string, message: string): Promise<void>
  closeTicket(id: string): Promise<void>
}

// Type imports
import type {
  Profile, Release, ReleaseStatus, ReleaseType,
  Podcast, PodcastEpisode, MediaAsset, Transaction, TransactionStatus,
  Wallet, Campaign, CopyrightClaim, TeamMember, MemberRole,
  SupportTicket, TicketPriority,
} from '@/types'
