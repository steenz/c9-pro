-- C9 PRO — Database Migration 002: Row-Level Security Policies
-- Phase 2: Authentication + Database Setup
--
-- This migration enables RLS on every table and defines policies
-- that enforce workspace isolation and role-based access.

-- ============================================================
-- HELPER: Check if user is member of a workspace
-- ============================================================
CREATE OR REPLACE FUNCTION is_workspace_member(check_workspace_id UUID)
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM workspace_members
    WHERE workspace_id = check_workspace_id
    AND user_id = auth.uid()
    AND status = 'active'
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Helper: Check if user is workspace owner or admin
CREATE OR REPLACE FUNCTION is_workspace_admin(check_workspace_id UUID)
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM workspace_members
    WHERE workspace_id = check_workspace_id
    AND user_id = auth.uid()
    AND status = 'active'
    AND role IN ('workspace_owner', 'workspace_admin')
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- ============================================================
-- PROFILES
-- ============================================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- ============================================================
-- WORKSPACES
-- ============================================================
ALTER TABLE workspaces ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Owners can read their workspaces" ON workspaces
  FOR SELECT USING (
    owner_id = auth.uid()
    OR is_workspace_member(id)
  );

CREATE POLICY "Users can create workspaces" ON workspaces
  FOR INSERT WITH CHECK (owner_id = auth.uid());

CREATE POLICY "Owners can update their workspaces" ON workspaces
  FOR UPDATE USING (owner_id = auth.uid());

CREATE POLICY "Owners can delete their workspaces" ON workspaces
  FOR DELETE USING (owner_id = auth.uid());

-- ============================================================
-- WORKSPACE MEMBERS
-- ============================================================
ALTER TABLE workspace_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Members can see their workspace members" ON workspace_members
  FOR SELECT USING (
    user_id = auth.uid()
    OR is_workspace_member(workspace_id)
  );

CREATE POLICY "Workspace admins can invite members" ON workspace_members
  FOR INSERT WITH CHECK (is_workspace_admin(workspace_id));

CREATE POLICY "Workspace admins can update member roles" ON workspace_members
  FOR UPDATE USING (is_workspace_admin(workspace_id));

CREATE POLICY "Workspace admins can remove members" ON workspace_members
  FOR DELETE USING (is_workspace_admin(workspace_id));

-- ============================================================
-- ARTISTS
-- ============================================================
ALTER TABLE artists ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Workspace members can read artists" ON artists
  FOR SELECT USING (is_workspace_member(workspace_id));

CREATE POLICY "Workspace members can create artists" ON artists
  FOR INSERT WITH CHECK (is_workspace_member(workspace_id));

CREATE POLICY "Workspace members can update artists" ON artists
  FOR UPDATE USING (is_workspace_member(workspace_id));

CREATE POLICY "Workspace admins can delete artists" ON artists
  FOR DELETE USING (is_workspace_admin(workspace_id));

-- ============================================================
-- RELEASES
-- ============================================================
ALTER TABLE releases ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Workspace members can read releases" ON releases
  FOR SELECT USING (is_workspace_member(workspace_id));

CREATE POLICY "Workspace members can create releases" ON releases
  FOR INSERT WITH CHECK (is_workspace_member(workspace_id));

CREATE POLICY "Workspace members can update releases" ON releases
  FOR UPDATE USING (is_workspace_member(workspace_id));

CREATE POLICY "Workspace admins can delete releases" ON releases
  FOR DELETE USING (is_workspace_admin(workspace_id));

-- ============================================================
-- TRACKS
-- ============================================================
ALTER TABLE tracks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Workspace members can read tracks" ON tracks
  FOR SELECT USING (is_workspace_member(workspace_id));

CREATE POLICY "Workspace members can create tracks" ON tracks
  FOR INSERT WITH CHECK (is_workspace_member(workspace_id));

CREATE POLICY "Workspace members can update tracks" ON tracks
  FOR UPDATE USING (is_workspace_member(workspace_id));

CREATE POLICY "Workspace admins can delete tracks" ON tracks
  FOR DELETE USING (is_workspace_admin(workspace_id));

-- ============================================================
-- CREDITS
-- ============================================================
ALTER TABLE credits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Workspace members can read credits" ON credits
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM tracks t
      WHERE t.id = credits.track_id
      AND is_workspace_member(t.workspace_id)
    )
  );

CREATE POLICY "Workspace members can create credits" ON credits
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM tracks t
      WHERE t.id = credits.track_id
      AND is_workspace_member(t.workspace_id)
    )
  );

CREATE POLICY "Workspace members can update credits" ON credits
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM tracks t
      WHERE t.id = credits.track_id
      AND is_workspace_member(t.workspace_id)
    )
  );

CREATE POLICY "Workspace admins can delete credits" ON credits
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM tracks t
      WHERE t.id = credits.track_id
      AND is_workspace_admin(t.workspace_id)
    )
  );

-- ============================================================
-- ROYALTY SPLITS
-- ============================================================
ALTER TABLE royalty_splits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Workspace members can read royalty splits" ON royalty_splits
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM tracks t
      WHERE t.id = royalty_splits.track_id
      AND is_workspace_member(t.workspace_id)
    )
  );

CREATE POLICY "Workspace members can create royalty splits" ON royalty_splits
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM tracks t
      WHERE t.id = royalty_splits.track_id
      AND is_workspace_member(t.workspace_id)
    )
  );

CREATE POLICY "Workspace members can update royalty splits" ON royalty_splits
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM tracks t
      WHERE t.id = royalty_splits.track_id
      AND is_workspace_member(t.workspace_id)
    )
  );

-- ============================================================
-- PODCASTS
-- ============================================================
ALTER TABLE podcasts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Workspace members can read podcasts" ON podcasts
  FOR SELECT USING (is_workspace_member(workspace_id));

CREATE POLICY "Workspace members can create podcasts" ON podcasts
  FOR INSERT WITH CHECK (is_workspace_member(workspace_id));

CREATE POLICY "Workspace members can update podcasts" ON podcasts
  FOR UPDATE USING (is_workspace_member(workspace_id));

CREATE POLICY "Workspace admins can delete podcasts" ON podcasts
  FOR DELETE USING (is_workspace_admin(workspace_id));

-- ============================================================
-- PODCAST EPISODES
-- ============================================================
ALTER TABLE podcast_episodes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Workspace members can read episodes" ON podcast_episodes
  FOR SELECT USING (is_workspace_member(workspace_id));

CREATE POLICY "Workspace members can create episodes" ON podcast_episodes
  FOR INSERT WITH CHECK (is_workspace_member(workspace_id));

CREATE POLICY "Workspace members can update episodes" ON podcast_episodes
  FOR UPDATE USING (is_workspace_member(workspace_id));

CREATE POLICY "Workspace admins can delete episodes" ON podcast_episodes
  FOR DELETE USING (is_workspace_admin(workspace_id));

-- ============================================================
-- MEDIA ASSETS
-- ============================================================
ALTER TABLE media_folders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Workspace members can read folders" ON media_folders
  FOR SELECT USING (is_workspace_member(workspace_id));

CREATE POLICY "Workspace members can create folders" ON media_folders
  FOR INSERT WITH CHECK (is_workspace_member(workspace_id));

CREATE POLICY "Workspace members can update folders" ON media_folders
  FOR UPDATE USING (is_workspace_member(workspace_id));

CREATE POLICY "Workspace admins can delete folders" ON media_folders
  FOR DELETE USING (is_workspace_admin(workspace_id));

ALTER TABLE media_assets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Workspace members can read assets" ON media_assets
  FOR SELECT USING (is_workspace_member(workspace_id));

CREATE POLICY "Workspace members can create assets" ON media_assets
  FOR INSERT WITH CHECK (is_workspace_member(workspace_id));

CREATE POLICY "Workspace members can update assets" ON media_assets
  FOR UPDATE USING (is_workspace_member(workspace_id));

CREATE POLICY "Workspace admins can delete assets" ON media_assets
  FOR DELETE USING (is_workspace_admin(workspace_id));

-- ============================================================
-- WALLETS & TRANSACTIONS
-- ============================================================
ALTER TABLE wallets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read their own wallet" ON wallets
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can create their own wallet" ON wallets
  FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update their own wallet" ON wallets
  FOR UPDATE USING (user_id = auth.uid());

ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read their own transactions" ON transactions
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM wallets w
      WHERE w.id = transactions.wallet_id
      AND w.user_id = auth.uid()
    )
  );

-- ============================================================
-- CAMPAIGNS
-- ============================================================
ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Workspace members can read campaigns" ON campaigns
  FOR SELECT USING (is_workspace_member(workspace_id));

CREATE POLICY "Marketing/Managers can create campaigns" ON campaigns
  FOR INSERT WITH CHECK (is_workspace_member(workspace_id));

CREATE POLICY "Marketing/Managers can update campaigns" ON campaigns
  FOR UPDATE USING (is_workspace_member(workspace_id));

CREATE POLICY "Workspace admins can delete campaigns" ON campaigns
  FOR DELETE USING (is_workspace_admin(workspace_id));

-- ============================================================
-- SUPPORT TICKETS
-- ============================================================
ALTER TABLE support_tickets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own tickets" ON support_tickets
  FOR SELECT USING (
    created_by = auth.uid()
    OR is_workspace_member(workspace_id)
  );

CREATE POLICY "Users can create tickets" ON support_tickets
  FOR INSERT WITH CHECK (created_by = auth.uid());

CREATE POLICY "Support staff can update tickets" ON support_tickets
  FOR UPDATE USING (is_workspace_member(workspace_id));

-- ============================================================
-- TEAM MEMBERS
-- ============================================================
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Workspace members can see team" ON team_members
  FOR SELECT USING (is_workspace_member(workspace_id));

CREATE POLICY "Workspace admins can add members" ON team_members
  FOR INSERT WITH CHECK (is_workspace_admin(workspace_id));

CREATE POLICY "Workspace admins can update members" ON team_members
  FOR UPDATE USING (is_workspace_admin(workspace_id));

CREATE POLICY "Workspace admins can remove members" ON team_members
  FOR DELETE USING (is_workspace_admin(workspace_id));

-- ============================================================
-- COPYRIGHT CLAIMS
-- ============================================================
ALTER TABLE copyright_claims ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Workspace members can read claims" ON copyright_claims
  FOR SELECT USING (is_workspace_member(workspace_id));

CREATE POLICY "Workspace members can create claims" ON copyright_claims
  FOR INSERT WITH CHECK (is_workspace_member(workspace_id));

CREATE POLICY "Workspace members can update claims" ON copyright_claims
  FOR UPDATE USING (is_workspace_member(workspace_id));

-- ============================================================
-- PRODUCTS
-- ============================================================
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Workspace members can read products" ON products
  FOR SELECT USING (is_workspace_member(workspace_id));

CREATE POLICY "Workspace members can create products" ON products
  FOR INSERT WITH CHECK (is_workspace_member(workspace_id));

CREATE POLICY "Workspace members can update products" ON products
  FOR UPDATE USING (is_workspace_member(workspace_id));

CREATE POLICY "Workspace admins can delete products" ON products
  FOR DELETE USING (is_workspace_admin(workspace_id));

-- ============================================================
-- ORDERS
-- ============================================================
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Workspace members can read orders" ON orders
  FOR SELECT USING (is_workspace_member(workspace_id));

CREATE POLICY "Workspace members can create orders" ON orders
  FOR INSERT WITH CHECK (is_workspace_member(workspace_id));

-- ============================================================
-- AI CONVERSATIONS & MESSAGES
-- ============================================================
ALTER TABLE ai_conversations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own AI conversations" ON ai_conversations
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can create AI conversations" ON ai_conversations
  FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own AI conversations" ON ai_conversations
  FOR UPDATE USING (user_id = auth.uid());

CREATE POLICY "Users can delete own AI conversations" ON ai_conversations
  FOR DELETE USING (user_id = auth.uid());

ALTER TABLE ai_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read their AI messages" ON ai_messages
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM ai_conversations c
      WHERE c.id = ai_messages.conversation_id
      AND c.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create AI messages" ON ai_messages
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM ai_conversations c
      WHERE c.id = ai_messages.conversation_id
      AND c.user_id = auth.uid()
    )
  );

-- ============================================================
-- NOTIFICATIONS
-- ============================================================
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own notifications" ON notifications
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can create own notifications" ON notifications
  FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own notifications" ON notifications
  FOR UPDATE USING (user_id = auth.uid());

CREATE POLICY "Users can delete own notifications" ON notifications
  FOR DELETE USING (user_id = auth.uid());
