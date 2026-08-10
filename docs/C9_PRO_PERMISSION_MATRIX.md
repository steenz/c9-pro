# C9 PRO — Permission Matrix

**Date:** 2026-08-10

## Roles (14 total)

| Role | Level | Scope |
|------|-------|-------|
| Super Admin | Platform | Full platform control |
| Platform Admin | Platform | Platform administration |
| Workspace Owner | Workspace | Full workspace control |
| Workspace Admin | Workspace | Workspace management |
| Manager | Workspace | Content management |
| Editor | Workspace | Content editing |
| Producer | Workspace | Content production |
| Creator/Artist | Workspace | Own content |
| Marketing | Workspace | Marketing + audience |
| Finance | Workspace | Financial access |
| Support | Workspace | Support tickets |
| Moderator | Workspace | Content moderation |
| Advertiser | Workspace | Ad campaigns |
| Viewer | Workspace | Read-only |

## Permission Matrix

| Permission | Super Admin | Platform Admin | Owner | WS Admin | Manager | Editor | Producer | Creator | Marketing | Finance | Support | Moderator | Advertiser | Viewer |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| music.view | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| music.create | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — | — | — | — | — | — |
| music.edit | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | own | — | — | — | — | — | — |
| music.delete | ✓ | ✓ | ✓ | ✓ | — | — | — | own | — | — | — | — | — | — |
| music.publish | ✓ | ✓ | ✓ | ✓ | ✓ | — | — | — | — | — | — | — | — | — |
| podcast.view | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| podcast.create | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — | — | — | — | — | — |
| podcast.edit | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | own | — | — | — | — | — | — |
| podcast.publish | ✓ | ✓ | ✓ | ✓ | ✓ | — | — | — | — | — | — | — | — | — |
| finance.view | ✓ | ✓ | ✓ | ✓ | ✓ | — | — | ✓ | — | ✓ | — | — | — | — |
| finance.withdraw | ✓ | ✓ | ✓ | — | — | — | — | — | — | ✓ | — | — | — | — |
| team.view | ✓ | ✓ | ✓ | ✓ | ✓ | — | — | — | — | — | — | — | — | — |
| team.manage | ✓ | ✓ | ✓ | ✓ | — | — | — | — | — | — | — | — | — | — |
| team.invite | ✓ | ✓ | ✓ | ✓ | — | — | — | — | — | — | — | — | — | — |
| admin.users | ✓ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — |
| admin.moderation | ✓ | ✓ | — | — | — | — | — | — | — | — | — | ✓ | — | — |
| admin.finance | ✓ | ✓ | — | — | — | — | — | — | — | — | — | — | — | — |
| copyright.view | ✓ | ✓ | ✓ | ✓ | ✓ | — | — | ✓ | — | — | — | ✓ | — | — |
| copyright.manage | ✓ | ✓ | ✓ | ✓ | — | — | — | — | — | — | — | ✓ | — | — |
| analytics.view | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | — | ✓ | — | ✓ |
| marketing.create | ✓ | ✓ | ✓ | ✓ | ✓ | — | — | — | ✓ | — | — | — | — | — |
| marketing.launch | ✓ | ✓ | ✓ | ✓ | — | — | — | — | ✓ | — | — | — | — | — |
| ads.create | ✓ | ✓ | ✓ | ✓ | — | — | — | — | — | — | — | — | ✓ | — |
| store.manage | ✓ | ✓ | ✓ | ✓ | ✓ | — | — | — | — | — | — | — | — | — |
| support.respond | ✓ | ✓ | ✓ | ✓ | — | — | — | — | — | — | ✓ | — | — | — |

## Security Architecture

### Frontend Guards
- Route-level permission checks
- Component-level conditional rendering
- Menu visibility based on role
- Action button visibility

### Backend Enforcement (RLS)
- Row-level security on all tables
- Workspace membership checks
- Role permission checks via join tables
- Ownership checks on content
- Admin-only tables with platform-level checks

### Principle
**Frontend guards are NOT the security boundary. Backend RLS is the security boundary.**
