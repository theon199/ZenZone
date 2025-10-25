# ZenZone

Welcome to ZenZone, a premium, single-user, local-first application for discovering, cataloging, and journaling about your personal "zen spots."

This project is built with SvelteKit, Tailwind CSS, and Leaflet.js, with all data managed through a reactive Svelte store that persists to `localStorage`.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or later)
- [npm](https://www.npmjs.com/)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/zenzone.git
   cd zenzone
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

### Running the Development Server

Once the dependencies are installed, you can start the development server:

```bash
npm run dev
```

By default, the application will be available at `http://localhost:5173`. You can also start the server and open the application in a new browser tab with:

```bash
npm run dev -- --open
```

## Key Files & Directories

- **`src/lib/store.js`**: The heart of the application. This file manages all application data using Svelte's `writable` stores, handles persistence to `localStorage`, and exports functions for data manipulation.

- **`src/lib/components/`**: This directory contains all the reusable Svelte components:
  - `Header.svelte`: The main navigation header.
  - `AmbientPlayer.svelte`: The `Tone.js` powered ambient sound player.
  - `SpotCard.svelte`: The card component for displaying a single zen spot.
  - `Map.svelte`: The reusable `Leaflet.js` map component.

- **`src/routes/`**: This directory contains all the application's pages:
  - `+page.svelte`: The main dashboard.
  - `/spots`: The list of all your zen spots.
  - `/spots/[id]`: The detail and edit page for a single zen spot.
  - `/spots/new`: The page for adding a new zen spot.
  - `/map`: A full-screen map view of all your zen spots.

## Building for Production

To create a production-ready version of the application, run:

```bash
npm run build
```

You can preview the production build with `npm run preview`.
