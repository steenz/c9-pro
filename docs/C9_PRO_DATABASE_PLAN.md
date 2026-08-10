# C9 PRO — Database Plan

**Date:** 2026-08-10

## Architecture

C9 PRO uses Base44's built-in entity system (PostgreSQL-backed) with row-level security (RLS).

All tables include auto-generated fields: `id`, `created_date`, `updated_date`, `created_by`.

## Core Tables

### Authentication & Workspaces
| Table | Purpose | Key Fields |
|-------|---------|------------|
| profiles | User profiles | email, full_name, avatar_url, bio, role |
| workspaces | Workspace definitions | name, slug, owner_id, branding |
| workspace_members | Membership links | workspace_id, user_id, role, status |
| roles | Role definitions | name, level, scope |
| permissions | Permission catalog | name, description |
| role_permissions | Role↔permission mapping | role_id, permission_id |

### Music
| Table | Purpose | Key Fields |
|-------|---------|------------|
| artists | Artist profiles | name, bio, image_url, workspace_id |
| labels | Record labels | name, logo_url, workspace_id |
| albums | Album releases | title, artist_id, type, status, artwork_url, release_date, upc |
| releases | Release records | album_id, type, status, metadata |
| tracks | Individual tracks | release_id, title, audio_url, duration, isrc, genre, explicit |
| lyrics | Track lyrics | track_id, text, language |
| credits | Track credits | track_id, name, role, share |
| royalty_splits | Royalty distribution | track_id, recipient_name, recipient_email, share |

### Podcasts
| Table | Purpose | Key Fields |
|-------|---------|------------|
| podcasts | Podcast shows | title, description, artwork_url, rss_url, language, category, explicit |
| podcast_seasons | Show seasons | podcast_id, number, title, description |
| podcast_episodes | Episodes | podcast_id, season_id, title, audio_url, duration, episode_number, status |
| podcast_guests | Guest records | episode_id, name, bio, image_url |
| podcast_sponsors | Sponsor info | podcast_id, name, logo_url, deal_type, amount |
| podcast_rss | RSS config | podcast_id, feed_url, last_synced |

### Audiobooks
| Table | Purpose | Key Fields |
|-------|---------|------------|
| audiobooks | Book records | title, author, narrator, cover_url, description, status |
| audiobook_chapters | Chapter tracks | audiobook_id, number, title, audio_url, duration |
| narration_jobs | AI narration | audiobook_id, chapter_id, voice_config, status, result_url |

### Radio
| Table | Purpose | Key Fields |
|-------|---------|------------|
| radio_stations | Station configs | name, description, logo_url, status, stream_url |
| radio_programs | Show programs | station_id, name, host, description, schedule |
| radio_schedules | Time slots | station_id, program_id, day, start_time, end_time |
| radio_playlists | Music playlists | station_id, name, tracks[], auto DJ |
| radio_djs | DJ profiles | name, bio, image_url, station_id |
| radio_sessions | Live sessions | station_id, dj_id, start_time, end_time, listener_count |

### Video
| Table | Purpose | Key Fields |
|-------|---------|------------|
| videos | Video records | title, description, video_url, thumbnail_url, duration, status, type |
| video_captions | Caption tracks | video_id, language, caption_url |
| video_live_sessions | Live streams | video_id, stream_key, start_time, end_time, viewer_count |

### Media
| Table | Purpose | Key Fields |
|-------|---------|------------|
| media_assets | File records | name, type, mime_type, size, url, folder_id, tags[] |
| media_folders | Folder structure | name, parent_id, workspace_id |
| media_tags | Tag definitions | name, color |
| media_versions | File versions | asset_id, version_number, url, size |

### Audience
| Table | Purpose | Key Fields |
|-------|---------|------------|
| followers | Follower records | user_id, source, followed_at |
| subscribers | Subscriber records | user_id, plan, subscribed_at, status |
| audience_segments | Segment defs | name, conditions, count |
| audience_segment_members | Membership | segment_id, follower_id |

### Marketing
| Table | Purpose | Key Fields |
|-------|---------|------------|
| campaigns | Campaign defs | name, channel, audience, status, schedule |
| campaign_audiences | Audience links | campaign_id, segment_id |
| campaign_messages | Message content | campaign_id, subject, body, channel |
| marketing_events | Event tracking | campaign_id, event_type, recipient, timestamp |

### Finance
| Table | Purpose | Key Fields |
|-------|---------|------------|
| wallets | User wallets | user_id, available, pending, lifetime, currency |
| transactions | All transactions | wallet_id, source, amount, type, status, description |
| earnings | Revenue records | source, amount, workspace_id, content_id |
| payouts | Payout requests | wallet_id, amount, status, processed_at |
| withdrawals | Withdrawal records | wallet_id, amount, method, status |
| invoices | Invoice records | number, amount, status, issued_at |
| tax_records | Tax tracking | period, amount, jurisdiction |

### Store
| Table | Purpose | Key Fields |
|-------|---------|------------|
| products | Product defs | name, type, price, stock, status, images[] |
| orders | Customer orders | customer_id, total, status, items[] |
| order_items | Line items | order_id, product_id, quantity, price |
| coupons | Discount codes | code, type, value, expires_at, usage_limit |
| inventory | Stock tracking | product_id, quantity, location |

### Copyright
| Table | Purpose | Key Fields |
|-------|---------|------------|
| copyright_assets | Protected works | title, type, fingerprint, owner_id |
| claims | Copyright claims | asset_id, claim_type, confidence, status, filed_date |
| disputes | Dispute records | claim_id, evidence, status |
| appeals | Appeal records | claim_id, reason, status |
| licenses | License records | asset_id, licensee, terms, expires_at |

### Support
| Table | Purpose | Key Fields |
|-------|---------|------------|
| support_tickets | Ticket records | subject, priority, status, category, assigned_to |
| support_messages | Conversation | ticket_id, sender_id, message, sent_at |

### AI
| Table | Purpose | Key Fields |
|-------|---------|------------|
| ai_conversations | Chat sessions | user_id, workspace_id, title, created_at |
| ai_messages | Chat messages | conversation_id, role, content, tokens |
| ai_jobs | Async AI jobs | type, status, input, output, created_at |
| ai_automations | Automation defs | trigger, action, workspace_id |
| ai_prompts | Prompt library | name, content, category |
| ai_usage | Usage tracking | user_id, tokens, cost, timestamp |

### Admin
| Table | Purpose | Key Fields |
|-------|---------|------------|
| reports | Platform reports | type, reporter_id, target_id, reason, status |
| moderation_cases | Moderation queue | content_type, content_id, action, status |
| verification_requests | Creator verification | user_id, status, documents, submitted_at |
| audit_logs | Audit trail | actor_id, action, target_type, target_id, metadata, timestamp |
| feature_flags | Feature toggles | key, enabled, description, rollout_percentage |
| system_events | System events | type, severity, message, timestamp |

### Notifications
| Table | Purpose | Key Fields |
|-------|---------|------------|
| notifications | User notifications | user_id, type, title, message, read, category |
| notification_preferences | User prefs | user_id, category, channels[] |

## Total: ~60 tables across 13 domains

## RLS Strategy

- **Workspace tables**: Check `workspace_id` against `workspace_members`
- **Content tables**: Check ownership or workspace membership
- **Finance tables**: Strict ownership + role check
- **Admin tables**: Platform admin role check
- **AI tables**: Conversation ownership
- **Support tables**: Ticket ownership or support role

## Indexes

- All `workspace_id` foreign keys
- All `status` fields used in filters
- All `created_date` fields used in sorting
- Composite indexes on (workspace_id, status) for content tables
- Full-text indexes on searchable text fields
