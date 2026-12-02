# PokéDex — LocalStorage Edition

React + Vite project with Gallery, dynamic Pokémon detail route, create modal, reusable UI components, and localStorage.

## Run in VS Code
1. Extract this ZIP.
2. Open the `pokedex-localstorage` folder (the one containing `package.json`).
3. Open Terminal → New Terminal.
4. Run `npm install`
5. Run `npm run dev`
6. Open the localhost URL shown in the terminal.

## Routes
- `/` — Gallery
- `/pokemon/:id` — Pokémon detail
- `*` — NotFound
- `App` — layout, header, routes and create modal

## Storage
Custom Pokémon are saved in localStorage under `pokedex-created-pokemon`. They persist after refresh in the same browser. Official Pokémon are fetched from PokéAPI in batches of 24; use Load more to continue through the API collection.

## Form
Name and at least one type are required. Types: Grass, Water, Fire, Rock, Flying. Stats: level, HP, MP, attack, speed (whole numbers from 0 to 200).
