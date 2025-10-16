# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

CreatorPulse is a daily newsletter draft automation tool for independent content creators. It aggregates content from Twitter handles and RSS feeds, detects trending topics, and generates AI-powered newsletter drafts delivered via email at 8am daily. The frontend is built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

**Core Value Proposition:** Reduces newsletter drafting time from 2-3 hours to under 20 minutes by automating research, aggregation, and draft writing while maintaining the creator's authentic voice.

## Development Commands

### Running the Application
- `npm run dev` - Start development server (localhost:3000)
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Type check without emitting files

### Testing Individual Features
Since this is a frontend-only application with no test suite configured, test features manually by:
1. Running `npm run dev`
2. Navigating to specific routes:
   - `/` - Landing page
   - `/auth/login` - Login page
   - `/auth/signup` - Signup page
   - `/onboarding` - Onboarding flow
   - `/dashboard` - Main dashboard
   - `/dashboard/sources` - Source management
   - `/dashboard/voice` - Voice training
   - `/dashboard/drafts` - Draft management
   - `/dashboard/analytics` - Analytics
   - `/dashboard/settings` - Settings

## Architecture & Structure

### Key Architectural Patterns

**1. App Router Architecture (Next.js 14)**
- Uses Next.js 14 App Router with file-based routing in `app/` directory
- Each route is defined by a `page.tsx` file within its directory
- Layouts are defined with `layout.tsx` (see `app/layout.tsx` for root layout)

**2. Type System**
- Centralized type definitions in `types/index.ts`
- Key domain models: `User`, `Source`, `Draft`, `Newsletter`, `Trend`, `UsageStats`
- Form types: `AuthFormData`, `SourceFormData`, `DeliverySettings`
- All components use strict TypeScript typing

**3. Component Structure**
- `components/ui/` - Base UI components (Button, Input, Card, Badge, ProgressBar)
- `components/layout/` - Layout components (DashboardLayout, Sidebar)
- Component pattern: Functional components with TypeScript interfaces for props

**4. Dashboard Layout Pattern**
All dashboard pages use a consistent layout structure:
```tsx
<DashboardLayout>
  {/* Page content */}
</DashboardLayout>
```
The `DashboardLayout` component includes the sidebar navigation and provides a fixed left margin (`lg:pl-64`) for the main content area.

**5. Styling System**
- Tailwind CSS with custom configuration in `tailwind.config.js`
- Global styles in `styles/globals.css` include custom CSS component classes (`.btn`, `.card`, `.badge`, `.input`)
- Utility function `cn()` in `lib/utils.ts` for conditional class merging using `clsx`
- **Dual styling approach:** Components can use either:
  - CSS classes from `globals.css` (e.g., `btn btn-primary btn-md` in HTML)
  - Component-based variants (e.g., `<Button variant="primary" size="md">` in React)
- Design system colors (see `tailwind.config.js` for full palette):
  - Primary: Blue shades (50-900), main: #0ea5e9 (500), #0284c7 (600)
  - Success: Green shades (50-900), main: #22c55e (500)
  - Warning: Amber shades (50-900), main: #f59e0b (500)
  - Error: Red shades (50-900), main: #ef4444 (500)
  - Gray: Neutral shades (50-900) for text and backgrounds
- Custom animations defined in `tailwind.config.js`: `fade-in`, `slide-up`, `pulse-slow`
- Gradient utilities: `.gradient-primary`, `.gradient-success`, `.gradient-warning`

### Critical Implementation Details

**Path Aliases (tsconfig.json)**
The project uses TypeScript path aliases for cleaner imports:
- `@/*` - Root directory
- `@/components/*` - Components directory
- `@/lib/*` - Library/utilities directory
- `@/types/*` - Type definitions directory

When importing, always use these aliases instead of relative paths:
```tsx
// Good
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import type { User } from '@/types'

// Avoid
import { Button } from '../../components/ui/Button'
```

**Client vs Server Components**
The Sidebar component uses `'use client'` directive because it manages state (`useState` for mobile menu) and uses `usePathname()` hook. Follow this pattern:
- Add `'use client'` at the top of files that use React hooks, event handlers, or browser APIs
- Keep page components as Server Components by default unless they need interactivity
- Components in `components/ui/` that accept event handlers should be Client Components

**Form Validation Utilities**
Key validation functions in `lib/utils.ts`:
- `validateEmail(email: string)` - Email format validation
- `validateTwitterHandle(handle: string)` - Twitter handle validation (1-15 chars, alphanumeric + underscore)
- `validateRSSUrl(url: string)` - RSS feed URL validation (checks for 'rss', 'feed', or 'xml' in URL)

**State Management**
- Uses React hooks for local state management
- React Hook Form configured for form handling (with Zod resolvers available in dependencies)
- No global state management library is currently configured (Context API should be used if needed)

### Backend Integration Notes

**Important:** This is a frontend-only repository. The actual backend API does not exist yet according to the PRD. The application is designed to integrate with a REST API that will:
- Handle authentication (POST `/api/auth/login`, POST `/api/auth/signup`)
- Manage sources (GET/POST `/api/sources`)
- Deliver drafts (GET `/api/drafts`)
- Collect feedback (POST `/api/drafts/{id}/feedback`)

When implementing API calls, the base URL should come from environment variable:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Product Requirements Context

**User Workflow:**
1. **Onboarding:** Connect 5 Twitter handles + 5 RSS feeds, upload 20+ past newsletters for voice training
2. **Daily Delivery:** Receive AI-generated newsletter draft via email at 8am
3. **Review & Edit:** Review draft in 15-20 minutes, make inline edits
4. **Feedback:** Mark draft with 👍 (accept) or 👎 (reject)
5. **Publish:** Copy final draft to Substack/Beehiiv

**Key Metrics (from PRD):**
- Target draft acceptance rate: ≥70%
- Target review time: ≤20 minutes
- Target engagement uplift: ≥2× baseline open rates/CTR

**Draft Structure:**
Each newsletter draft includes:
- Intro (2-3 sentences)
- 5-7 curated story summaries with links
- "Trends to Watch" section (top 3 trending topics)
- Closing line

## Design System Guidelines

**Typography:**
- Font: Inter (loaded via Google Fonts in `styles/globals.css` via `@import`)
- Font family fallback: `'Inter', system-ui, sans-serif`
- Use semantic HTML heading hierarchy (h1 → h2 → h3)

**Responsive Breakpoints:**
- sm: 640px
- md: 768px
- lg: 1024px (sidebar transition point - important for dashboard layout)
- xl: 1280px

**Component Styling Patterns:**

1. **Buttons** (4 variants × 3 sizes):
   - Variants: `primary` (blue), `secondary` (gray), `outline` (bordered), `ghost` (transparent)
   - Sizes: `sm` (h-8), `md` (h-10), `lg` (h-12)
   - Usage: `<Button variant="primary" size="lg">` or CSS class `btn btn-primary btn-lg`

2. **Cards**:
   - Base: `.card` class or Card component
   - Sub-parts: `.card-header` (bordered top), `.card-content` (padded body)
   - Styling: rounded-xl, border, shadow-sm

3. **Badges** (4 color variants):
   - Variants: `success`, `warning`, `error`, `gray`
   - Usage: `.badge badge-success` or `<Badge variant="success">`
   - Style: rounded-full, text-xs

4. **Inputs**:
   - Base: `.input` class provides consistent styling
   - Focus state: primary-500 border and ring
   - Disabled state: gray background with cursor-not-allowed

**Custom Utilities:**
- `.text-balance` - Better text wrapping
- `.animate-in` - Fade in animation
- `.animate-slide-up` - Slide up animation
- Custom scrollbar styling (webkit-specific)

## Common Pitfalls

1. **Path Imports:** Always use `@/` path aliases instead of relative imports
2. **Layout Nesting:** Dashboard pages must wrap content in `<DashboardLayout>` component (provides sidebar + left padding)
3. **Type Safety:** Never use `any` types - define proper interfaces in `types/index.ts`
4. **Mobile Responsiveness:** All components must be mobile-first (test at 375px width minimum)
5. **Server vs Client Components:** Be mindful of Next.js 14 Server/Client component boundaries - use `'use client'` directive only when needed (forms, interactive elements, hooks like `useState`, `usePathname`)
6. **Styling Consistency:** Use either CSS classes (`.btn`, `.card`) OR component variants (`<Button variant="...">`), but be consistent within a file. Landing page uses CSS classes, components use React props.
7. **Icon Imports:** Icons come from `lucide-react` - import named exports (e.g., `import { Mail, Settings } from 'lucide-react'`)
8. **Color References:** Use Tailwind color classes (e.g., `text-primary-600`, `bg-success-50`) instead of arbitrary values to maintain consistency with the design system
9. **React.forwardRef:** UI components that need ref forwarding (like Button) use `React.forwardRef` pattern - maintain this for consistency

## Development Workflow Best Practices

1. **Adding New Pages:**
   - Create directory in `app/` with `page.tsx`
   - Use `<DashboardLayout>` for authenticated pages
   - Define page metadata with Next.js `Metadata` export

2. **Creating Components:**
   - Add to appropriate directory (`ui/` for reusable, `layout/` for structural)
   - Define TypeScript interface for props
   - Use `cn()` utility for conditional styling

3. **Adding Types:**
   - Define all new types in `types/index.ts`
   - Export as named exports
   - Document complex types with JSDoc comments

4. **Styling:**
   - Use Tailwind utility classes primarily
   - For common patterns, use CSS component classes from `globals.css` (`.btn`, `.card`, `.badge`, `.input`)
   - Reference design system colors from `tailwind.config.js` (primary, success, warning, error, gray with full shade ranges)
   - Custom animations and gradients are available in `globals.css`

## Navigation Structure

The Sidebar component (at `components/layout/Sidebar.tsx`) defines the main navigation:
- Dashboard (`/dashboard`) - Overview, stats, recent drafts
- Sources (`/dashboard/sources`) - Manage Twitter/RSS sources
- Voice Training (`/dashboard/voice`) - Upload newsletter samples
- Drafts (`/dashboard/drafts`) - Review and edit drafts
- Analytics (`/dashboard/analytics`) - Performance metrics
- Settings (`/dashboard/settings`) - User preferences

Sidebar behavior:
- Fixed at 256px width (`w-64`) on desktop (lg breakpoint and above)
- Mobile: Hidden by default, slides in when hamburger menu clicked
- Active route highlighting: Uses `usePathname()` to match current route and applies `bg-primary-50` + border
- Mobile overlay: Dark background when menu is open on mobile
