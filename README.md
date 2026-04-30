# Pokédex Lite

A responsive Pokémon encyclopedia built with React. Browse, search, filter, and favorite your Pokémon.

🔗 **Live Demo:** [pokedex-lite.vercel.app](https://pokemon-sooty-zeta.vercel.app/)

---

## Screenshots

| Home Page                 | Search & Filter                | Detail View             | Favorites                |
| ------------------------- | ------------------------------ | ----------------------- | ------------------------ |
| Browse all 1,350+ Pokémon | Search by name, filter by type | Stats, abilities, moves | Your personal collection |

---

## Tech Stack

| Technology                   | Purpose           | Why Chosen                           |
| ---------------------------- | ----------------- | ------------------------------------ |
| **Vite**                     | Build tool        | Fast HMR, modern ESM bundling        |
| **React.js**                 | UI library        | Component architecture, virtual DOM  |
| **Tailwind CSS v4**          | Styling           | Utility-first, responsive design     |
| **shadcn/ui**                | Component library | Owned code, accessible, customizable |
| **React Router v6**          | Routing           | Client-side navigation               |
| **Context API + useReducer** | State management  | Built-in, sufficient for scale       |
| **PokéAPI**                  | Data source       | Comprehensive Pokémon data           |

---

## Features

### Core

- [x] Browse 1,350+ Pokémon in a responsive grid (1-4 columns)
- [x] Paginated navigation with numbered pages and Previous/Next controls
- [x] Search Pokémon by name with debounced input (300ms)
- [x] Filter by type (18 types) with colored badge pills
- [x] Combined search + type filtering
- [x] Detailed view per Pokémon — stats, abilities, moves, height, weight
- [x] Animated stat bars with color coding and staggered transitions
- [x] Favorites system with localStorage persistence
- [x] Favorites count badge in navigation header

### Design & UX

- [x] Skeleton loading placeholders (not spinners)
- [x] Error states with retry button
- [x] Empty state messages with CTAs
- [x] Card hover animations (lift + shadow)
- [x] Type-colored accent bars on cards
- [x] Responsive layout (mobile → desktop)
- [x] Sticky header with blur backdrop
- [x] Pokéball animated logo
- [x] Inter font from Google Fonts
- [x] Image lazy loading
- [x] Fallback sprites on image load errors

### Architecture

- [x] Separated API layer (single responsibility)
- [x] Custom hooks for data fetching (usePokemonList, usePokemonDetail, usePokemonTypes, useDebounce)
- [x] Context + useReducer for global favorites state
- [x] Domain-grouped component structure
- [x] Environment variables for API configuration
- [x] Event propagation handled (favorite click ≠ card click)

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/pokedex-lite.git
cd pokedex-lite
npm install
```

### Environment Setup

Copy the example environment file:

```bash
cp .env.example .env
```

### Development

```bash
npm run dev
```

Opens on [http://localhost:5173](http://localhost:5173)

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## Project Structure

```
src/
├── api/
│   └── pokemon.js           # All PokéAPI fetch functions
├── components/
│   ├── layout/
│   │   ├── Header.jsx       # Sticky nav with Pokéball logo
│   │   ├── Footer.jsx       # Attribution bar
│   │   └── Layout.jsx       # Header + Outlet + Footer
│   ├── pokemon/
│   │   ├── PokemonCard.jsx  # Card with image, types, favorite
│   │   ├── PokemonGrid.jsx  # Responsive grid + loading/error states
│   │   ├── PokemonDetail.jsx# Full detail view with stats
│   │   ├── PokemonStats.jsx # Animated stat bars
│   │   ├── SearchBar.jsx    # Controlled search input
│   │   ├── TypeFilter.jsx   # Scrollable type badge row
│   │   ├── Pagination.jsx   # Page numbers with ellipsis
│   │   └── FavoriteButton.jsx# Heart toggle with context
│   └── ui/                  # shadcn/ui components (owned)
├── context/
│   └── FavoritesContext.jsx  # useReducer + localStorage
├── hooks/
│   ├── useDebounce.js       # Debounce rapidly-changing values
│   ├── usePokemonList.js    # Paginated list with parallel fetch
│   ├── usePokemonDetail.js  # Single Pokémon full details
│   └── usePokemonTypes.js   # All type names (fetch once)
├── lib/
│   ├── utils.js             # cn() class merge utility
│   ├── constants.js         # Type colors, stat labels, page size
│   └── helpers.js           # Format functions (capitalize, padId, etc.)
├── pages/
│   ├── HomePage.jsx         # Search + filter + grid + pagination
│   ├── PokemonPage.jsx      # Detail view via route param
│   ├── FavoritesPage.jsx    # Favorited Pokémon collection
│   └── NotFoundPage.jsx     # 404 page
├── App.jsx                  # Routes + providers
├── main.jsx                 # Entry point
└── index.css                # Tailwind + CSS variables
```

---

## Challenges Faced & Solutions

1. **PokéAPI's two-step fetch** — The list endpoint returns only names/URLs, not images or types. Solved with `Promise.all()` to fetch all 20 details in parallel, reducing load time from 20x to ~1x a single request.

2. **Combining search + type filtering** — PokéAPI doesn't support server-side search with partial matching. Implemented a dual-mode approach: server-side pagination for normal browsing, client-side filtering when search or type filter is active.

3. **Favorite button propagation** — Clicking the heart icon on a card was also triggering card navigation. Fixed with `event.stopPropagation()` on the favorite button handler.

4. **Page reset on filter change** — Selecting a type filter while on page 5 could show an empty page if the filtered set had fewer pages. Added automatic page reset to 1 when any filter changes.

---

## What I'd Improve With More Time

- Implement a caching layer to avoid re-fetching previously viewed pages/details
- Add dark mode toggle with CSS variable theme switching
- Infinite scroll option as alternative to pagination
- Unit tests with Vitest and React Testing Library
- More animation polish (page transitions, staggered card entrance)
- Evolution chain display on the detail page
- PWA support for offline browsing

---

## Author

**Dharshan S**

- GitHub: [github.com/Dacchu2004](https://github.com/Dacchu2004)

---

_Built with ❤️ and [PokéAPI](https://pokeapi.co/)_
