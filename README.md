# FarLabs Dashboard

A modern AI platform dashboard featuring API key management and an AI chat interface with animated thinking indicators.

---

## Tech Stack

| Layer | Library / Tool |
|---|---|
| Framework | [React 19](https://react.dev/) |
| Build tool | [Vite 8](https://vite.dev/) |
| Language | TypeScript 6 |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) |
| Routing | [TanStack Router v1](https://tanstack.com/router) |
| State management | [Jotai](https://jotai.org/) |

---

## Getting Started

```bash
npm install   # install dependencies
npm run dev   # start dev server  →  http://localhost:5173
npm run build # production build
npm run preview # preview production build
```

---

## Path Aliases

Configured in `tsconfig.app.json` and `vite.config.ts`:

| Alias | Resolves to |
|---|---|
| `@api` | `src/api/` |
| `@types` | `src/types/` |
| `@ui-kit` | `src/ui-kit/` |
| `@utils` | `src/utils/` |

Page-local state is imported via relative paths (`./store` inside each page).

---

## Project Structure

```
src/
├── api/                          # API layer (mock implementations)
│   ├── api-keys.ts               # CRUD functions for API keys
│   └── index.ts                  # Barrel  (@api alias root)
│
├── layout/                       # App shell
│   ├── RootLayout.tsx            # Sidebar + top bar + <Outlet>
│   └── menu/
│       ├── Sidebar.tsx           # Desktop collapsible sidebar
│       ├── MobileNav.tsx         # Mobile bottom navigation
│       └── icons.tsx             # All SVG icon components
│
├── mock/                         # Static mock data
│   ├── api-keys.ts               # Sample API key records
│   └── chat.ts                   # Model definitions + sample responses
│
├── pages/
│   ├── api-keys/
│   │   ├── ApiKeysPage.tsx       # Page root
│   │   ├── store/
│   │   │   ├── atoms.ts          # apiKeysAtom
│   │   │   ├── actions.ts        # Write atoms + useApiKeysStore hook
│   │   │   └── index.ts          # Barrel export
│   │   └── components/
│   │       ├── DesktopTable.tsx  # Table view (lg+)
│   │       ├── MobileCard.tsx    # Card list (mobile)
│   │       ├── StatusBadge.tsx   # Active / Expired badge
│   │       ├── ThreeDotTrigger.tsx
│   │       ├── menu-items.ts     # Row dropdown item builders
│   │       ├── CreateKeyModal.tsx
│   │       └── EditKeyModal.tsx
│   │
│   └── chat/
│       ├── ChatPage.tsx          # Page root
│       ├── store/
│       │   ├── atoms.ts          # messages, isThinking, selectedModel atoms
│       │   ├── actions.ts        # sendMessage, stopGenerating + useChatStore hook
│       │   └── index.ts          # Barrel export
│       └── components/
│           ├── ChatHeader.tsx        # Stats bar + thinking animation
│           ├── ChatInput.tsx         # Textarea + model selector + send/stop
│           ├── MessageList.tsx       # Scrollable history with auto-scroll
│           ├── MessageBubble.tsx     # User / assistant message renderer
│           ├── ModelSelector.tsx     # Upward dropdown model picker
│           ├── ModelIcon.tsx         # Coloured icons per model
│           ├── ThinkingBubble.tsx    # Wrapper shown while isThinking
│           └── ThinkingAnimation.tsx # 6x3 grid wave (Web Animations API + RAF)
│
├── types/                        # Shared TypeScript types
│   ├── api-keys.ts
│   ├── chat.ts
│   └── index.ts                  # Barrel  (@types alias root)
│
├── ui-kit/                       # Reusable UI primitives
│   ├── Button.tsx                # primary / ghost / icon variants
│   ├── Dropdown.tsx              # Click-outside-aware dropdown
│   ├── Modal.tsx                 # Backdrop modal with Escape-to-close
│   ├── Confirmation.tsx          # Confirm dialog + useConfirm() hook
│   └── index.ts                  # Barrel  (@ui-kit alias root)
│
├── utils/                        # Pure utility functions
│   ├── format.ts                 # truncate(), generateApiKey()
│   └── index.ts                  # Barrel  (@utils alias root)
│
├── router.tsx                    # TanStack Router — route tree
└── main.tsx                      # Entry point (RouterProvider)
```

---

## Architecture Notes

### Page-local state
Each page owns its Jotai atoms inside a `store/` sub-directory. There is no global store — imports are always relative (`./store` or `../store`). This keeps state co-located with the UI that uses it.

### UI Kit
`src/ui-kit/` contains generic, reusable components with no business logic. `useConfirm()` is the one exception — it uses a Jotai atom to open a confirmation dialog imperatively from anywhere in the tree via `await confirm(title, description)`.

### ThinkingAnimation
Uses **zero React state** after mount:
- **Grow phase** — Web Animations API staggers 18 cells in by Manhattan distance from the center-left origin cell.
- **Wave phase** — A single `requestAnimationFrame` loop writes `backgroundColor` directly to DOM refs at 60 fps with no re-renders. Color reacts to model changes via a `useRef` tracking the `baseColor` prop.
