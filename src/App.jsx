import { useEffect, useMemo, useState } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'

const API = 'https://pokeapi.co/api/v2'
const TYPE_COLORS = {
  normal: '#a8a77a', fire: '#ee8130', water: '#6390f0', electric: '#f7d02c',
  grass: '#7ac74c', ice: '#96d9d6', fighting: '#c22e28', poison: '#a33ea1',
  ground: '#e2bf65', flying: '#a98ff3', psychic: '#f95587', bug: '#a6b91a',
  rock: '#b6a136', ghost: '#735797', dragon: '#6f35fc', dark: '#705746',
  steel: '#b7b7ce', fairy: '#d685ad'
}

function PokemonModal({ pokemon, onClose }) {
  useEffect(() => {
    if (!pokemon) return
    const onKey = (event) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [pokemon, onClose])

  if (!pokemon) return null
  const image = pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section className="modal" role="dialog" aria-modal="true" aria-label={`${pokemon.name} details`}>
        <button className="close-button" onClick={onClose} aria-label="Close modal">×</button>
        <div className="modal-top">
          <div className="modal-art">
            <img src={image} alt={pokemon.name} />
          </div>
          <div className="modal-heading">
            <span className="pokemon-number">No. {String(pokemon.id).padStart(3, '0')}</span>
            <h2>{pokemon.name}</h2>
            <div className="type-list">
              {pokemon.types.map(({ type }) => (
                <span key={type.name} className="type-pill" style={{ background: TYPE_COLORS[type.name] || '#888' }}>
                  {type.name}
                </span>
              ))}
            </div>
            <p className="modal-description">Discover this Pokémon's battle statistics.</p>
          </div>
        </div>
        <h3 className="stats-title">Base Stats</h3>
        <div className="stats-list">
          {pokemon.stats.map(({ stat, base_stat }) => (
            <div className="stat-row" key={stat.name}>
              <span>{stat.name.replace('-', ' ')}</span>
              <strong>{base_stat}</strong>
              <div className="stat-track">
                <div className="stat-fill" style={{ width: `${Math.min(base_stat / statsMax * 100, 100)}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="extra-info">
          <div><span>Height</span><strong>{(pokemon.height / 10).toFixed(1)} m</strong></div>
          <div><span>Weight</span><strong>{(pokemon.weight / 10).toFixed(1)} kg</strong></div>
          <div><span>Base XP</span><strong>{pokemon.base_experience ?? '—'}</strong></div>
        </div>
      </section>
    </div>
  )
}
const statsMax = 150

function Home() {
  const [pokemon, setPokemon] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState('')
  const [offset, setOffset] = useState(0)
  const [search, setSearch] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedPokemon, setSelectedPokemon] = useState(null)

  async function loadPokemon(start, isMore = false) {
    try {
      isMore ? setLoadingMore(true) : setLoading(true)
      setError('')
      const response = await fetch(`${API}/pokemon?limit=24&offset=${start}`)
      if (!response.ok) throw new Error('Could not fetch Pokémon list.')
      const data = await response.json()
      const details = await Promise.all(
        data.results.map(async (item) => {
          const result = await fetch(item.url)
          if (!result.ok) throw new Error('Could not fetch Pokémon details.')
          return result.json()
        })
      )
      setPokemon((current) => isMore ? [...current, ...details] : details)
      setOffset(start + data.results.length)
    } catch (err) {
      setError('Unable to load Pokémon. Please check your internet connection and try again.')
    } finally {
      setLoading(false)
      setLoadingMore(false)
    }
  }

  useEffect(() => { loadPokemon(0) }, [])

  const types = useMemo(() => ['all', ...new Set(pokemon.flatMap(p => p.types.map(t => t.type.name)))].sort((a, b) => a === 'all' ? -1 : a.localeCompare(b)), [pokemon])
  const filtered = pokemon.filter(p => {
    const matchesName = p.name.toLowerCase().includes(search.toLowerCase())
    const matchesType = selectedType === 'all' || p.types.some(t => t.type.name === selectedType)
    return matchesName && matchesType
  })

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="/" aria-label="Pokédex home"><span className="brand-ball">◉</span> PokéDex</a>
        <span className="header-note">Gotta catch 'em all!</span>
      </header>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">WELCOME, TRAINER!</span>
          <h1>Explore the world<br /><em>of Pokémon.</em></h1>
          <p>Discover Pokémon, learn their types, and check their battle stats.</p>
          <a href="#pokedex" className="hero-button">Explore Pokédex <span>↓</span></a>
        </div>
        <div className="hero-pokeball"><div className="hero-ball-inner">P</div></div>
        <div className="hero-spark spark-one">✦</div><div className="hero-spark spark-two">✧</div>
      </section>

      <section className="dex-section" id="pokedex">
        <div className="section-heading">
          <div><span className="eyebrow">YOUR NEXT ADVENTURE</span><h2>Pokédex</h2></div>
          <span className="count-label">{pokemon.length} Pokémon loaded</span>
        </div>
        <div className="toolbar">
          <div className="search-wrap"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search Pokémon..." /></div>
          <select value={selectedType} onChange={e => setSelectedType(e.target.value)} aria-label="Filter by type">
            {types.map(type => <option key={type} value={type}>{type === 'all' ? 'All types' : type[0].toUpperCase() + type.slice(1)}</option>)}
          </select>
        </div>

        {error && <div className="error-box">{error} <button onClick={() => loadPokemon(0)}>Retry</button></div>}
        {loading ? <div className="loading"><div className="spinner" />Loading Pokémon...</div> : (
          <>
            <div className="pokemon-grid">
              {filtered.map(p => {
                const image = p.sprites?.other?.['official-artwork']?.front_default || p.sprites?.front_default
                return (
                  <button className="pokemon-card" key={p.id} onClick={() => setSelectedPokemon(p)}>
                    <span className="card-number">#{String(p.id).padStart(3, '0')}</span>
                    <div className="card-image"><img src={image} alt={p.name} loading="lazy" /></div>
                    <h3>{p.name}</h3>
                    <div className="type-list card-types">
                      {p.types.map(({ type }) => <span key={type.name} className="type-pill" style={{ background: TYPE_COLORS[type.name] || '#888' }}>{type.name}</span>)}
                    </div>
                    <span className="view-details">View details ↗</span>
                  </button>
                )
              })}
            </div>
            {filtered.length === 0 && <div className="empty-state">No Pokémon found. Try another search or type.</div>}
            {selectedType === 'all' && !search && (
              <div className="load-more-wrap"><button className="load-more" onClick={() => loadPokemon(offset, true)} disabled={loadingMore}>{loadingMore ? 'Loading...' : 'Load More Pokémon'}</button></div>
            )}
          </>
        )}
      </section>
      <footer>Made for Pokémon Trainers · Data provided by <a href="https://pokeapi.co/" target="_blank" rel="noreferrer">PokéAPI</a></footer>
      <PokemonModal pokemon={selectedPokemon} onClose={() => setSelectedPokemon(null)} />
    </main>
  )
}

function NotFound() {
  const navigate = useNavigate()
  return (
    <main className="not-found">
      <div className="not-found-ball">?</div>
      <span className="eyebrow">404 — PAGE NOT FOUND</span>
      <h1>Oops! You got lost.</h1>
      <p>This page doesn't exist in this Pokédex.</p>
      <button className="load-more" onClick={() => navigate('/')}>Back to Home</button>
    </main>
  )
}

export default function App() {
  return <Routes><Route path="/" element={<Home />} /><Route path="*" element={<NotFound />} /></Routes>
}
