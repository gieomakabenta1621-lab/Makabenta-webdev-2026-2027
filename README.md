# PokéDex — Pokémon Explorer

A React + Vite Pokémon explorer using the public PokéAPI.

## Requirements
- Node.js (LTS recommended)
- VS Code

## Run locally

1. Extract the ZIP file.
2. Open the `pokemon-explorer` folder in VS Code.
3. Open Terminal → New Terminal.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

## Pages and components
- `/` — Home page and Pokémon listing.
- `*` — NotFound page for all unknown routes.
- `PokemonModal` — Pokémon details popup; it is a component, not a page.

## API
Uses `https://pokeapi.co/api/v2/pokemon` for the paginated Pokémon list and each Pokémon's detail endpoint for types, stats, images, height, and weight.

API documentation: https://pokeapi.co/docs/v2

## GitHub setup

Create a **private** GitHub repository named:

`makabenta-webdev-2026-2027`

Then, in this project terminal:

```bash
git init
git add .
git commit -m "Initial Pokémon Explorer React project"
git branch -M session_0
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/makabenta-webdev-2026-2027.git
git push -u origin session_0
```

Replace `YOUR-GITHUB-USERNAME` with your GitHub username. Create the private repository on GitHub first, and add the instructor/collaborator through **Settings → Collaborators** using their GitHub username or email.
