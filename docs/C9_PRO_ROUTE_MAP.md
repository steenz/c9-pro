# C9 PRO — Route Map

**Date:** 2026-08-10

## Primary Routes

| Path | Module | Page | Status |
|------|--------|------|--------|
| `/dashboard` | Dashboard | Overview | ✅ Scaffolded |
| `/music` | Music | Overview | ✅ Scaffolded |
| `/podcasts` | Podcasts | Overview | ✅ Scaffolded |
| `/audiobooks` | Audiobooks | Overview | ✅ Scaffolded |
| `/radio` | Radio | Overview | ✅ Scaffolded |
| `/video` | Video | Overview | ✅ Scaffolded |
| `/media` | Media Library | Overview | ✅ Scaffolded |
| `/ai-studio` | AI Studio | Leema Chat | ✅ Scaffolded |
| `/analytics` | Analytics | Overview | ✅ Scaffolded |
| `/audience` | Audience CRM | Overview | ✅ Scaffolded |
| `/marketing` | Marketing | Overview | ✅ Scaffolded |
| `/monetization` | Monetization | Overview | ✅ Scaffolded |
| `/store` | Store | Overview | ✅ Scaffolded |
| `/copyright` | Copyright | Overview | ✅ Scaffolded |
| `/team` | Team | Overview | ✅ Scaffolded |
| `/finance` | Finance | Overview | ✅ Scaffolded |
| `/support` | Support | Overview | ✅ Scaffolded |
| `/settings` | Settings | Profile | ✅ Scaffolded |
| `/admin` | Admin | Control Center | ✅ Scaffolded |

## Planned Sub-routes (Phase 2+)

### Music
- `/music/albums` — Albums list
- `/music/singles` — Singles list
- `/music/eps` — EPs list
- `/music/tracks` — All tracks
- `/music/drafts` — Draft releases
- `/music/scheduled` — Scheduled releases
- `/music/upload` — Upload flow
- `/music/release-builder` — Release wizard (11 steps)
- `/music/release/:id` — Release detail
- `/music/track/:id` — Track editor
- `/music/analytics` — Music analytics

### Podcasts
- `/podcasts/show/:id` — Show details
- `/podcasts/show/:id/episodes` — Episode list
- `/podcasts/episode/:id/edit` — Episode editor
- `/podcasts/rss/:slug.xml` — RSS feed
- `/podcasts/analytics` — Podcast analytics

### Radio
- `/radio/station/:id` — Station details
- `/radio/studio/:id` — Live studio
- `/radio/schedule` — Schedule view

### Admin
- `/admin/users` — User management
- `/admin/verification` — Creator verification
- `/admin/moderation` — Content moderation
- `/admin/reports` — Platform reports
- `/admin/cms` — Platform CMS
- `/admin/system` — System health
- `/admin/audit` — Audit logs
- `/admin/feature-flags` — Feature flags

## Navigation Structure

```
Sidebar (250px)
├── Workspace Switcher
├── Primary Nav (18 items)
│   ├── Dashboard
│   ├── Music
│   ├── Podcasts
│   ├── Audiobooks
│   ├── Radio
│   ├── Video
│   ├── Media Library
│   ├── AI Studio (Leema badge)
│   ├── Analytics
│   ├── Audience
│   ├── Marketing
│   ├── Monetization
│   ├── Store
│   ├── Copyright
│   ├── Team
│   ├── Finance
│   ├── Support
│   └── Settings
└── Admin Nav (1 item, role-gated)
    └── Admin

Topbar
├── Search / Command (⌘K)
├── AI Studio button
├── Notifications (with badge)
├── Help
└── Profile (with dropdown)

Command Palette (⌘K)
├── Navigation (19 items)
└── Quick Actions (5 items)
```
