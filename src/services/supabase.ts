import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import type { Database } from '@/types/database'

type Release = Database['public']['Tables']['releases']['Row']
type ReleaseInsert = Database['public']['Tables']['releases']['Insert']
type Track = Database['public']['Tables']['tracks']['Row']
type Podcast = Database['public']['Tables']['podcasts']['Row']
type PodcastEpisode = Database['public']['Tables']['podcast_episodes']['Row']
type MediaAsset = Database['public']['Tables']['media_assets']['Row']
type Transaction = Database['public']['Tables']['transactions']['Row']
type Wallet = Database['public']['Tables']['wallets']['Row']
type Campaign = Database['public']['Tables']['campaigns']['Row']
type SupportTicket = Database['public']['Tables']['support_tickets']['Row']
type TeamMember = Database['public']['Tables']['team_members']['Row']
type Product = Database['public']['Tables']['products']['Row']
type CopyrightClaim = Database['public']['Tables']['copyright_claims']['Row']
type AIConversation = Database['public']['Tables']['ai_conversations']['Row']
type AIMessage = Database['public']['Tables']['ai_messages']['Row']
type Notification = Database['public']['Tables']['notifications']['Row']

// ============================================================
// MUSIC SERVICE
// ============================================================
export const musicService = {
  async listReleases(workspaceId: string, filter?: { status?: string; type?: string }) {
    if (!isSupabaseConfigured()) return []
    let query = supabase.from('releases').select('*').eq('workspace_id', workspaceId).order('created_date', { ascending: false })
    if (filter?.status) query = query.eq('status', filter.status)
    if (filter?.type) query = query.eq('type', filter.type)
    const { data, error } = await query
    if (error) throw error
    return data as Release[]
  },

  async getRelease(id: string) {
    if (!isSupabaseConfigured()) return null
    const { data, error } = await supabase.from('releases').select('*, tracks(*)').eq('id', id).single()
    if (error) throw error
    return data
  },

  async createRelease(release: ReleaseInsert) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { data, error } = await supabase.from('releases').insert(release).select().single()
    if (error) throw error
    return data as Release
  },

  async updateRelease(id: string, updates: Partial<Release>) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { data, error } = await supabase.from('releases').update(updates).eq('id', id).select().single()
    if (error) throw error
    return data as Release
  },

  async deleteRelease(id: string) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { error } = await supabase.from('releases').delete().eq('id', id)
    if (error) throw error
  },

  async publishRelease(id: string) {
    return this.updateRelease(id, { status: 'published' })
  },

  async scheduleRelease(id: string, date: string) {
    return this.updateRelease(id, { status: 'scheduled', release_date: date })
  },

  async listTracks(releaseId: string) {
    if (!isSupabaseConfigured()) return []
    const { data, error } = await supabase.from('tracks').select('*').eq('release_id', releaseId).order('track_number')
    if (error) throw error
    return data as Track[]
  },
}

// ============================================================
// PODCAST SERVICE
// ============================================================
export const podcastService = {
  async listShows(workspaceId: string) {
    if (!isSupabaseConfigured()) return []
    const { data, error } = await supabase.from('podcasts').select('*').eq('workspace_id', workspaceId).order('created_date', { ascending: false })
    if (error) throw error
    return data as Podcast[]
  },

  async createShow(podcast: Database['public']['Tables']['podcasts']['Insert']) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { data, error } = await supabase.from('podcasts').insert(podcast).select().single()
    if (error) throw error
    return data as Podcast
  },

  async listEpisodes(podcastId: string) {
    if (!isSupabaseConfigured()) return []
    const { data, error } = await supabase.from('podcast_episodes').select('*').eq('podcast_id', podcastId).order('episode_number', { ascending: false })
    if (error) throw error
    return data as PodcastEpisode[]
  },

  async createEpisode(episode: Database['public']['Tables']['podcast_episodes']['Insert']) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { data, error } = await supabase.from('podcast_episodes').insert(episode).select().single()
    if (error) throw error
    return data as PodcastEpisode
  },

  async publishEpisode(id: string) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { data, error } = await supabase.from('podcast_episodes').update({ status: 'published', published_at: new Date().toISOString() }).eq('id', id).select().single()
    if (error) throw error
    return data as PodcastEpisode
  },
}

// ============================================================
// MEDIA SERVICE
// ============================================================
export const mediaService = {
  async listAssets(workspaceId: string, folderId?: string) {
    if (!isSupabaseConfigured()) return []
    let query = supabase.from('media_assets').select('*').eq('workspace_id', workspaceId).order('created_date', { ascending: false })
    if (folderId) query = query.eq('folder_id', folderId)
    const { data, error } = await query
    if (error) throw error
    return data as MediaAsset[]
  },

  async uploadAsset(file: File, workspaceId: string, userId: string, folderId?: string) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const filePath = `${workspaceId}/${folderId || 'root'}/${Date.now()}-${file.name}`
    const { error: uploadError } = await supabase.storage.from('media').upload(filePath, file)
    if (uploadError) throw uploadError
    const { data: { publicUrl } } = supabase.storage.from('media').getPublicUrl(filePath)
    const { data, error } = await supabase.from('media_assets').insert({
      name: file.name,
      type: file.type.split('/')[0],
      mime_type: file.type,
      size: file.size,
      url: publicUrl,
      workspace_id: workspaceId,
      created_by: userId,
      folder_id: folderId,
    }).select().single()
    if (error) throw error
    return data as MediaAsset
  },

  async deleteAsset(id: string) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { error } = await supabase.from('media_assets').delete().eq('id', id)
    if (error) throw error
  },
}

// ============================================================
// FINANCE SERVICE
// ============================================================
export const financeService = {
  async getWallet(userId: string) {
    if (!isSupabaseConfigured()) return null
    const { data, error } = await supabase.from('wallets').select('*').eq('user_id', userId).single()
    if (error && error.code !== 'PGRST116') throw error
    return data as Wallet | null
  },

  async listTransactions(walletId: string) {
    if (!isSupabaseConfigured()) return []
    const { data, error } = await supabase.from('transactions').select('*').eq('wallet_id', walletId).order('created_date', { ascending: false })
    if (error) throw error
    return data as Transaction[]
  },

  async requestPayout(walletId: string, amount: number) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { data, error } = await supabase.from('transactions').insert({
      wallet_id: walletId,
      source: 'payout_request',
      amount: -amount,
      type: 'debit',
      status: 'pending',
      description: `Payout request of $${amount}`,
    }).select().single()
    if (error) throw error
    return data as Transaction
  },
}

// ============================================================
// CAMPAIGN SERVICE
// ============================================================
export const campaignService = {
  async listCampaigns(workspaceId: string) {
    if (!isSupabaseConfigured()) return []
    const { data, error } = await supabase.from('campaigns').select('*').eq('workspace_id', workspaceId).order('created_date', { ascending: false })
    if (error) throw error
    return data as Campaign[]
  },

  async createCampaign(campaign: Database['public']['Tables']['campaigns']['Insert']) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { data, error } = await supabase.from('campaigns').insert(campaign).select().single()
    if (error) throw error
    return data as Campaign
  },

  async launchCampaign(id: string) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { data, error } = await supabase.from('campaigns').update({ status: 'active' }).eq('id', id).select().single()
    if (error) throw error
    return data as Campaign
  },
}

// ============================================================
// SUPPORT SERVICE
// ============================================================
export const supportService = {
  async listTickets(workspaceId: string) {
    if (!isSupabaseConfigured()) return []
    const { data, error } = await supabase.from('support_tickets').select('*').eq('workspace_id', workspaceId).order('created_date', { ascending: false })
    if (error) throw error
    return data as SupportTicket[]
  },

  async createTicket(ticket: Database['public']['Tables']['support_tickets']['Insert']) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { data, error } = await supabase.from('support_tickets').insert(ticket).select().single()
    if (error) throw error
    return data as SupportTicket
  },

  async closeTicket(id: string) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { data, error } = await supabase.from('support_tickets').update({ status: 'closed' }).eq('id', id).select().single()
    if (error) throw error
    return data as SupportTicket
  },
}

// ============================================================
// TEAM SERVICE
// ============================================================
export const teamService = {
  async listMembers(workspaceId: string) {
    if (!isSupabaseConfigured()) return []
    const { data, error } = await supabase.from('team_members').select('*').eq('workspace_id', workspaceId).order('created_date')
    if (error) throw error
    return data as TeamMember[]
  },

  async inviteMember(workspaceId: string, email: string, role: string, inviterId: string) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { data, error } = await supabase.from('team_members').insert({
      workspace_id: workspaceId,
      user_id: inviterId, // will be updated when user accepts
      name: email.split('@')[0],
      email,
      role,
      status: 'invited',
    }).select().single()
    if (error) throw error
    return data as TeamMember
  },

  async updateMemberRole(id: string, role: string) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { data, error } = await supabase.from('team_members').update({ role }).eq('id', id).select().single()
    if (error) throw error
    return data as TeamMember
  },

  async removeMember(id: string) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { error } = await supabase.from('team_members').delete().eq('id', id)
    if (error) throw error
  },
}

// ============================================================
// STORE SERVICE
// ============================================================
export const storeService = {
  async listProducts(workspaceId: string) {
    if (!isSupabaseConfigured()) return []
    const { data, error } = await supabase.from('products').select('*').eq('workspace_id', workspaceId).order('created_date', { ascending: false })
    if (error) throw error
    return data as Product[]
  },

  async createProduct(product: Database['public']['Tables']['products']['Insert']) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { data, error } = await supabase.from('products').insert(product).select().single()
    if (error) throw error
    return data as Product
  },

  async updateProduct(id: string, updates: Partial<Product>) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { data, error } = await supabase.from('products').update(updates).eq('id', id).select().single()
    if (error) throw error
    return data as Product
  },

  async deleteProduct(id: string) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { error } = await supabase.from('products').delete().eq('id', id)
    if (error) throw error
  },
}

// ============================================================
// COPYRIGHT SERVICE
// ============================================================
export const copyrightService = {
  async listClaims(workspaceId: string) {
    if (!isSupabaseConfigured()) return []
    const { data, error } = await supabase.from('copyright_claims').select('*').eq('workspace_id', workspaceId).order('filed_date', { ascending: false })
    if (error) throw error
    return data as CopyrightClaim[]
  },

  async fileClaim(claim: Database['public']['Tables']['copyright_claims']['Insert']) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { data, error } = await supabase.from('copyright_claims').insert(claim).select().single()
    if (error) throw error
    return data as CopyrightClaim
  },

  async updateClaimStatus(id: string, status: string) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { data, error } = await supabase.from('copyright_claims').update({ status }).eq('id', id).select().single()
    if (error) throw error
    return data as CopyrightClaim
  },
}

// ============================================================
// AI SERVICE (Leema)
// ============================================================
export const aiService = {
  async listConversations(userId: string) {
    if (!isSupabaseConfigured()) return []
    const { data, error } = await supabase.from('ai_conversations').select('*').eq('user_id', userId).order('created_date', { ascending: false })
    if (error) throw error
    return data as AIConversation[]
  },

  async createConversation(userId: string, workspaceId: string, title: string) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { data, error } = await supabase.from('ai_conversations').insert({
      user_id: userId,
      workspace_id: workspaceId,
      title,
    }).select().single()
    if (error) throw error
    return data as AIConversation
  },

  async listMessages(conversationId: string) {
    if (!isSupabaseConfigured()) return []
    const { data, error } = await supabase.from('ai_messages').select('*').eq('conversation_id', conversationId).order('created_date')
    if (error) throw error
    return data as AIMessage[]
  },

  async addMessage(conversationId: string, role: string, content: string, tokens?: number) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { data, error } = await supabase.from('ai_messages').insert({
      conversation_id: conversationId,
      role,
      content,
      tokens,
    }).select().single()
    if (error) throw error
    return data as AIMessage
  },
}

// ============================================================
// NOTIFICATION SERVICE
// ============================================================
export const notificationService = {
  async list(userId: string, unreadOnly = false) {
    if (!isSupabaseConfigured()) return []
    let query = supabase.from('notifications').select('*').eq('user_id', userId).order('created_date', { ascending: false })
    if (unreadOnly) query = query.eq('read', false)
    const { data, error } = await query
    if (error) throw error
    return data as Notification[]
  },

  async markAsRead(id: string) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { error } = await supabase.from('notifications').update({ read: true }).eq('id', id)
    if (error) throw error
  },

  async markAllAsRead(userId: string) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const { error } = await supabase.from('notifications').update({ read: true }).eq('user_id', userId).eq('read', false)
    if (error) throw error
  },
}

// ============================================================
// WORKSPACE SERVICE
// ============================================================
export const workspaceService = {
  async listForUser(userId: string) {
    if (!isSupabaseConfigured()) return []
    const { data, error } = await supabase
      .from('workspaces')
      .select('*, workspace_members!inner(*)')
      .eq('workspace_members.user_id', userId)
    if (error) throw error
    return data
  },

  async create(name: string, ownerId: string) {
    if (!isSupabaseConfigured()) throw new Error('Supabase not configured')
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    const { data: ws, error: wsError } = await supabase.from('workspaces').insert({
      name,
      slug,
      owner_id: ownerId,
    }).select().single()
    if (wsError) throw wsError

    // Add owner as workspace member
    await supabase.from('workspace_members').insert({
      workspace_id: ws.id,
      user_id: ownerId,
      role: 'workspace_owner',
      status: 'active',
    })

    // Update profile with workspace_id
    await supabase.from('profiles').update({ workspace_id: ws.id }).eq('id', ownerId)

    return ws
  },
}
