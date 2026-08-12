// C9 PRO — Database Types (Generated from Supabase schema)
// This file defines the TypeScript types for all database tables

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          bio: string | null
          role: string
          workspace_id: string | null
          created_date: string
          updated_date: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          bio?: string | null
          role?: string
          workspace_id?: string | null
        }
        Update: {
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          bio?: string | null
          role?: string
          workspace_id?: string | null
        }
      }
      workspaces: {
        Row: {
          id: string
          name: string
          slug: string
          owner_id: string
          branding: JsonValue | null
          created_date: string
          updated_date: string
        }
        Insert: {
          name: string
          slug: string
          owner_id: string
          branding?: JsonValue | null
        }
        Update: {
          name?: string
          slug?: string
          branding?: JsonValue | null
        }
      }
      workspace_members: {
        Row: {
          id: string
          workspace_id: string
          user_id: string
          role: string
          status: string
          invited_by: string | null
          created_date: string
          updated_date: string
        }
        Insert: {
          workspace_id: string
          user_id: string
          role: string
          status?: string
          invited_by?: string | null
        }
        Update: {
          role?: string
          status?: string
        }
      }
      artists: {
        Row: {
          id: string
          name: string
          bio: string | null
          image_url: string | null
          workspace_id: string
          created_date: string
          updated_date: string
        }
        Insert: {
          name: string
          workspace_id: string
          bio?: string | null
          image_url?: string | null
        }
        Update: {
          name?: string
          bio?: string | null
          image_url?: string | null
        }
      }
      releases: {
        Row: {
          id: string
          title: string
          type: string
          status: string
          artist_id: string
          artist_name: string
          artwork_url: string | null
          release_date: string | null
          upc: string | null
          label: string | null
          metadata: JsonValue | null
          workspace_id: string
          created_by: string
          created_date: string
          updated_date: string
        }
        Insert: {
          title: string
          type: string
          status?: string
          artist_id: string
          artist_name: string
          workspace_id: string
          created_by: string
          artwork_url?: string | null
          release_date?: string | null
          upc?: string | null
          label?: string | null
          metadata?: JsonValue | null
        }
        Update: {
          title?: string
          type?: string
          status?: string
          artwork_url?: string | null
          release_date?: string | null
          metadata?: JsonValue | null
        }
      }
      tracks: {
        Row: {
          id: string
          release_id: string
          title: string
          audio_url: string | null
          duration: number | null
          isrc: string | null
          genre: string | null
          subgenre: string | null
          language: string | null
          explicit: boolean
          lyrics: string | null
          track_number: number
          workspace_id: string
          created_date: string
          updated_date: string
        }
        Insert: {
          release_id: string
          title: string
          workspace_id: string
          track_number: number
          audio_url?: string | null
          duration?: number | null
          isrc?: string | null
          genre?: string | null
          explicit?: boolean
          lyrics?: string | null
        }
        Update: {
          title?: string
          audio_url?: string | null
          duration?: number | null
          lyrics?: string | null
          genre?: string | null
        }
      }
      credits: {
        Row: {
          id: string
          track_id: string
          name: string
          role: string
          share: number | null
          created_date: string
        }
        Insert: {
          track_id: string
          name: string
          role: string
          share?: number | null
        }
        Update: {
          name?: string
          role?: string
          share?: number | null
        }
      }
      royalty_splits: {
        Row: {
          id: string
          track_id: string
          recipient_name: string
          recipient_email: string | null
          share: number
          created_date: string
        }
        Insert: {
          track_id: string
          recipient_name: string
          share: number
          recipient_email?: string | null
        }
        Update: {
          recipient_name?: string
          share?: number
        }
      }
      podcasts: {
        Row: {
          id: string
          title: string
          description: string
          artwork_url: string | null
          rss_url: string | null
          language: string
          category: string
          explicit: boolean
          subscriber_count: number
          episode_count: number
          status: string
          workspace_id: string
          created_date: string
          updated_date: string
        }
        Insert: {
          title: string
          description: string
          workspace_id: string
          language?: string
          category?: string
          explicit?: boolean
        }
        Update: {
          title?: string
          description?: string
          artwork_url?: string | null
          status?: string
        }
      }
      podcast_episodes: {
        Row: {
          id: string
          podcast_id: string
          season_id: string | null
          title: string
          description: string
          audio_url: string | null
          duration: number | null
          episode_number: number
          season_number: number
          status: string
          published_at: string | null
          has_transcript: boolean
          has_chapters: boolean
          workspace_id: string
          created_date: string
          updated_date: string
        }
        Insert: {
          podcast_id: string
          title: string
          description: string
          episode_number: number
          season_number: number
          workspace_id: string
          audio_url?: string | null
          duration?: number | null
          status?: string
        }
        Update: {
          title?: string
          description?: string
          audio_url?: string | null
          status?: string
          published_at?: string | null
        }
      }
      media_assets: {
        Row: {
          id: string
          name: string
          type: string
          mime_type: string
          size: number
          url: string
          folder_id: string | null
          tags: string[] | null
          workspace_id: string
          created_by: string
          created_date: string
          updated_date: string
        }
        Insert: {
          name: string
          type: string
          mime_type: string
          size: number
          url: string
          workspace_id: string
          created_by: string
          folder_id?: string | null
          tags?: string[] | null
        }
        Update: {
          name?: string
          tags?: string[] | null
          folder_id?: string | null
        }
      }
      media_folders: {
        Row: {
          id: string
          name: string
          parent_id: string | null
          workspace_id: string
          created_date: string
        }
        Insert: {
          name: string
          workspace_id: string
          parent_id?: string | null
        }
        Update: {
          name?: string
        }
      }
      wallets: {
        Row: {
          id: string
          user_id: string
          available: number
          pending: number
          lifetime: number
          currency: string
          created_date: string
          updated_date: string
        }
        Insert: {
          user_id: string
          available?: number
          pending?: number
          lifetime?: number
          currency?: string
        }
        Update: {
          available?: number
          pending?: number
          lifetime?: number
        }
      }
      transactions: {
        Row: {
          id: string
          wallet_id: string
          source: string
          amount: number
          currency: string
          status: string
          type: string
          description: string | null
          created_date: string
        }
        Insert: {
          wallet_id: string
          source: string
          amount: number
          currency?: string
          status?: string
          type: string
          description?: string | null
        }
        Update: {
          status?: string
          amount?: number
        }
      }
      campaigns: {
        Row: {
          id: string
          name: string
          channel: string
          audience: string
          status: string
          sent: number
          opened: number
          scheduled_at: string | null
          workspace_id: string
          created_date: string
        }
        Insert: {
          name: string
          channel: string
          audience: string
          workspace_id: string
          status?: string
          sent?: number
          opened?: number
        }
        Update: {
          name?: string
          status?: string
          scheduled_at?: string | null
        }
      }
      support_tickets: {
        Row: {
          id: string
          subject: string
          priority: string
          status: string
          category: string
          assigned_to: string | null
          workspace_id: string
          created_by: string
          created_date: string
          updated_date: string
        }
        Insert: {
          subject: string
          priority: string
          category: string
          workspace_id: string
          created_by: string
          status?: string
        }
        Update: {
          status?: string
          assigned_to?: string | null
        }
      }
      team_members: {
        Row: {
          id: string
          workspace_id: string
          user_id: string
          name: string
          email: string
          role: string
          status: string
          last_active: string | null
          avatar_url: string | null
          created_date: string
        }
        Insert: {
          workspace_id: string
          user_id: string
          name: string
          email: string
          role: string
          status?: string
        }
        Update: {
          role?: string
          status?: string
          last_active?: string | null
        }
      }
      copyright_claims: {
        Row: {
          id: string
          asset_title: string
          claim_type: string
          confidence_score: number
          status: string
          filed_date: string
          workspace_id: string
          created_date: string
        }
        Insert: {
          asset_title: string
          claim_type: string
          confidence_score: number
          workspace_id: string
          status?: string
        }
        Update: {
          status?: string
        }
      }
      products: {
        Row: {
          id: string
          name: string
          type: string
          price: number
          stock: number | null
          status: string
          images: string[] | null
          workspace_id: string
          created_date: string
          updated_date: string
        }
        Insert: {
          name: string
          type: string
          price: number
          workspace_id: string
          stock?: number | null
          status?: string
          images?: string[] | null
        }
        Update: {
          name?: string
          price?: number
          stock?: number | null
          status?: string
        }
      }
      orders: {
        Row: {
          id: string
          customer_id: string | null
          total: number
          status: string
          items: JsonValue | null
          workspace_id: string
          created_date: string
        }
        Insert: {
          total: number
          workspace_id: string
          status?: string
          customer_id?: string | null
          items?: JsonValue | null
        }
        Update: {
          status?: string
        }
      }
      ai_conversations: {
        Row: {
          id: string
          user_id: string
          workspace_id: string
          title: string
          created_date: string
        }
        Insert: {
          user_id: string
          workspace_id: string
          title: string
        }
        Update: {
          title?: string
        }
      }
      ai_messages: {
        Row: {
          id: string
          conversation_id: string
          role: string
          content: string
          tokens: number | null
          created_date: string
        }
        Insert: {
          conversation_id: string
          role: string
          content: string
          tokens?: number | null
        }
        Update: {}
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          type: string
          title: string
          message: string
          read: boolean
          category: string
          created_date: string
        }
        Insert: {
          user_id: string
          type: string
          title: string
          message: string
          category: string
          read?: boolean
        }
        Update: {
          read?: boolean
        }
      }
    }
    Views: {}
    Functions: {
      get_workspace_members: {
        Args: { workspace_id: string }
        Returns: unknown[]
      }
    }
    Enums: {
      release_status: 'draft' | 'review' | 'published' | 'scheduled' | 'archived'
      content_status: 'draft' | 'review' | 'published' | 'scheduled' | 'archived'
      transaction_status: 'completed' | 'pending' | 'failed'
      ticket_status: 'open' | 'in_progress' | 'resolved' | 'closed'
      member_status: 'active' | 'invited' | 'suspended'
    }
  }
}

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue }
