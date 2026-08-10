# C9 PRO — Creator Operating System

Professional media management platform for creators, labels, podcasts, radio, audiobooks, and more.

## Tech Stack

- **React 18** + **Vite 5** + **TypeScript**
- **Tailwind CSS** with C9 PRO design system
- **React Router** for navigation
- **TanStack Query** for data fetching
- **Zustand** for state management
- **Recharts** for analytics charts
- **Lucide React** for icons
- **Sonner** for toast notifications
- **cmdk** for command palette
- **Framer Motion** for animations
- **Zod** + **React Hook Form** for forms

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run typecheck
```

## Project Structure

```
src/
  components/
    layout/     — App shell, sidebar, topbar, command palette
    ui/         — Shared UI components (cards, metrics, badges, states)
  config/
    navigation.ts — Sidebar + command palette nav config
  pages/        — Module pages (one per C9 PRO module)
  services/     — API service layer (Supabase / adapters)
  stores/       — Zustand stores
  types/        — TypeScript types and schemas
  utils/        — Utility functions
```

## Modules

1. Dashboard
2. Music
3. Podcasts
4. Audiobooks
5. Radio
6. Video
7. Media Library
8. AI Studio (Leema)
9. Analytics
10. Audience CRM
11. Marketing
12. Monetization
13. Store
14. Copyright
15. Team
16. Finance
17. Support
18. Settings
19. Admin

## License

Proprietary — C9 PRO
