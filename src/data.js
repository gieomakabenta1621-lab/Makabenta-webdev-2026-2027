export const TYPES = ['Grass','Water','Fire','Rock','Flying'];
export const STORAGE_KEY = 'pokedex-created-pokemon';
export function readCreatedPokemon(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]')}catch{return []}}
export function saveCreatedPokemon(p){const list=[p,...readCreatedPokemon()];localStorage.setItem(STORAGE_KEY,JSON.stringify(list));return list}
export function normalizePokemon(p){return {...p,types:(p.types||[]).map(t=>typeof t==='string'?t:(t.type?.name||t.name)).map(t=>t[0].toUpperCase()+t.slice(1))}}
