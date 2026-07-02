# AnimeVerse — Immersive Anime Discovery Portal

**AnimeVerse** is a modern, premium, dark-themed anime discovery web application and visual encyclopedia. Users can immediately search titles, browse categories, toggle advanced filters, bookmark favorites locally, and view rich detailed pages.

Detail pages adapt their color schemes, buttons, highlights, shadows, and interactive background particle systems dynamically depending on the selected anime (e.g. customized themes for *Naruto*, *One Piece*, *Attack on Titan*, *Demon Slayer*, and *Jujutsu Kaisen*).

---

## 🌟 Key Features

1. **Cinematic Hero Carousel**: A rotating widescreen presentation highlighting three masterpieces (*Jujutsu Kaisen*, *One Piece*, and *Demon Slayer*) with active matching canvas particles.
2. **Dynamic Anime Themes**: Seamless transition of CSS variables (`--anime-primary`, etc.) when visiting detailed pages, altering the entire website's visual color layout to match each anime.
3. **Interactive Particle Engine**: An HTML5 canvas-driven system generating dynamic particles (autumn leaves for Naruto, rising water bubbles for One Piece, embers for Demon Slayer, cursed clouds for Jujutsu Kaisen).
4. **Advanced Query Filters**: Narrow down catalogue grids by rating scores, release years, genre matrices, and popularity ranks.
5. **Robust Caching & Offline Safety**: 
   - **React Query** caching staggers API requests to prevent Jikan (MyAnimeList) 429 rate limits.
   - Built-in fallback database matches queries to local data if connection drops or rate limits are reached.
6. **Local Bookmarks Drawer**: Toggle favorites on cards or details pages; list and remove items directly inside a custom dropdown menu backed by `localStorage`.

---

## 🛠️ Technology Stack

- **Core**: React 19 + TypeScript + Vite 6
- **Styling**: Tailwind CSS v4 (mapped with CSS custom variables)
- **Animations**: Framer Motion 11
- **API Fetching**: TanStack React Query v5
- **Icons**: Lucide React
- **Router**: React Router DOM v7

---

## 🚀 Getting Started

### 1. Prerequisite
Ensure you have Node.js installed (v18 or higher recommended).

### 2. Installation
Clone the repository and install npm packages:
```bash
npm install
```

### 3. Run Development Server
Start the local Vite server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build Production Bundle
Compile TypeScript and bundle assets for production hosting:
```bash
npm run build
```
The output assets will be generated inside the `dist/` directory.

---

## 🌐 API Details

AnimeVerse retrieves real data dynamically from the **Jikan API v4** (a free, open-source PHP/JSON API for MyAnimeList).
- **Base Endpoint**: `https://api.jikan.moe/v4`
- **Rate Limits**: 3 requests/second, 60 requests/minute.
- **Fallbacks**: In the event of 429 errors, the application seamlessly switches to a highly descriptive mock dataset of popular series to maintain a high-quality user experience.
