# Plan: Popup Chatbot Onboarding ("Mati") with Branching

## Goal

Replace the standalone `/onboarding` page with a **popup chatbot modal** that launches from the landing page CTAs. The bot asks **Provider vs. Seeker** first, then branches into 8–10 questions (including a global country dropdown) before routing the user to `/dashboard`.

## What changes

### 1. New component: `src/components/OnboardingChatbot.tsx`
A controlled modal (`open` + `onOpenChange` props) using the existing shadcn `Dialog` primitive, styled with the project's glassmorphism + Indigo/Violet design tokens.

**Structure**
- Header: "Mati · AI Concierge" avatar + online dot + step counter + progress bar (matches current `/onboarding` design).
- Scrollable chat body: bot bubbles, user bubbles, typing indicator (reuses current bubble styling).
- Sticky input area: renders the right answer widget per question type.
- Mobile: full-screen sheet. Desktop: centered modal, ~max-w-lg, rounded-3xl, shadow-glow.

**Answer widget types**
- `chips` — pill buttons (existing pattern)
- `slider` — budget slider (existing pattern)
- `dropdown-search` — searchable country select (NEW; built with `Command` primitive already in `src/components/ui/command.tsx`)
- `multi-chips` — multi-select chips with a "Continue" button (NEW; for amenities, lifestyle tags)

### 2. Branching question engine

Single `questions` array of typed step objects, each with optional `branch: "provider" | "seeker" | "both"`. The runner skips steps whose branch doesn't match the user's role answer.

**Flow**

```text
Q1  Role            → "I have a room (Provider)" | "I'm looking for a room (Seeker)"
Q2  Country         → searchable dropdown, full ISO list
Q3  City            → free-text chip input (with common-city suggestions)
Q4a Provider only:  Property type → "1BHK | 2BHK | 3BHK | Studio | PG"
Q4b Seeker only:    Move-in date → "This month | Next month | 2-3 months | Flexible"
Q5  Budget          → slider (₹/$/€ — currency derived from country)
Q6  Food preference → chips
Q7  Sleep schedule  → chips
Q8  Cleanliness     → chips ("Spotless | Tidy | Relaxed")
Q9  Social vibe     → chips ("Quiet & focused | Balanced | Social & lively")
Q10 Gender pref     → chips ("Same gender | Any | No preference")
```

After Q10: short "Finding your matches…" loader, then close modal + `navigate({ to: "/dashboard" })` and persist answers via a placeholder hook `handleOnboardingComplete(answers)` ready for backend wiring.

### 3. Country data

New file `src/lib/countries.ts` — full ISO 3166 country list (~250 entries) as `{ code, name, flag, currency }`. Used by the dropdown widget; flag emoji shown next to name; currency drives Q5's prefix symbol.

### 4. Landing page wiring (`src/routes/index.tsx`)

Convert `Index` to a client component holding `const [chatOpen, setChatOpen] = useState(false)`. Replace the three current `<Link to="/onboarding">` instances with buttons that call `setChatOpen(true)`:
- "Get Started Free" hero CTA
- "I need a Room" card → opens chatbot pre-seeded with `role: "seeker"` (Q1 auto-answered, starts at Q2)
- "I have a Room" card → opens chatbot pre-seeded with `role: "provider"`

Render `<OnboardingChatbot open={chatOpen} onOpenChange={setChatOpen} initialRole={...} />` once at the bottom of `Index`.

### 5. Login redirect (`src/routes/login.tsx`)

`src/routes/login.tsx:29` currently does `navigate({ to: "/onboarding" })`. Change to `navigate({ to: "/" })` with a query flag `?start=1` so the landing page auto-opens the chatbot for newly-authenticated users.

### 6. Delete `/onboarding` route

Remove `src/routes/onboarding.tsx`. The TanStack Router Vite plugin will regenerate `routeTree.gen.ts` automatically — we do not edit that file by hand. Update the `settings.tsx` "Re-run onboarding" row to also open the chatbot (lift state via a tiny zustand-free pattern: navigate to `/?start=1`).

## Files

**Created**
- `src/components/OnboardingChatbot.tsx` — the modal + question engine
- `src/lib/countries.ts` — ISO country list

**Edited**
- `src/routes/index.tsx` — wire CTAs to open the modal, support `?start=1`
- `src/routes/login.tsx` — redirect to `/?start=1` instead of `/onboarding`
- `src/routes/settings.tsx` — "Re-run onboarding" → `/?start=1`

**Deleted**
- `src/routes/onboarding.tsx`

## Design notes

- Reuses existing tokens: `glass`, `bg-gradient-primary`, `shadow-glow`, `animate-fade-up`, bot/user bubble styles — visual continuity with current Mati screen.
- Bot bubbles fade-up on appear; typing indicator (3 bouncing dots) shown for ~600ms between questions.
- Progress bar reflects branch-aware total (8 questions per path, not 10).
- Dropdown uses cmdk-style searchable list with sticky search input — feels native on mobile.
- Modal closes on Escape and on backdrop click (with a confirm if mid-flow).
- All answers stored in `useState<Record<string, string | number | string[]>>`; `handleOnboardingComplete` placeholder logs payload — ready for your Prisma API.

## Out of scope (for this pass)

- Real backend persistence of answers (placeholder hook only).
- Computing a real match score from answers (stays mocked on `/dashboard`).
- Internationalised currency conversion beyond symbol prefix.
