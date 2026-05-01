import { useState } from 'react';
import { usePokemon } from './hooks/usePokemon';
import PokemonCard from './components/PokemonCard';

function App() {
  const [offset, setOffset] = useState(0);
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedPokemon, setSelectedPokemon] = useState<any | null>(null);
  
  // Favorites Logic with LocalStorage Persistence (Requirement #6)
  const [favorites, setFavorites] = useState<number[]>(() => {
    const saved = localStorage.getItem('pokedex-favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const { pokemon, loading, error } = usePokemon(offset);

  const toggleFavorite = (id: number) => {
    const updated = favorites.includes(id) 
      ? favorites.filter(favId => favId !== id) 
      : [...favorites, id];
    setFavorites(updated);
    localStorage.setItem('pokedex-favorites', JSON.stringify(updated));
  };

  // Combined Filtering (Search + Type) (Requirement #3 & #4)
  const filteredPokemon = pokemon.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesType = selectedType === 'all' || p.types.some((t: any) => t.type.name === selectedType);
    return matchesSearch && matchesType;
  });

  const POKEMON_TYPES = ['all', 'fire', 'water', 'grass', 'electric', 'bug', 'normal', 'poison', 'fairy'];

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-5xl font-black text-red-600 drop-shadow-sm mb-4">Pokédex Lite</h1>
          <p className="text-gray-500 font-medium">Explore the world of Pokémon</p>
        </header>

        {/* Search & Filter Section */}
        <div className="mb-10 flex flex-col md:flex-row gap-4 max-w-3xl mx-auto">
          <div className="relative grow"> {/* Fixed: Changed flex-grow to grow */}
            <input
              type="text"
              placeholder="Search Pokémon..."
              className="w-full p-4 pl-6 rounded-2xl border-2 border-gray-200 focus:border-red-400 outline-none transition-all shadow-sm text-lg"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select 
            className="p-4 rounded-2xl border-2 border-gray-200 outline-none capitalize bg-white font-medium cursor-pointer"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            {POKEMON_TYPES.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        {error && <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6 text-center">{error}</div>}

        {loading ? (
          <div className="flex flex-col items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-red-600 mb-4"></div>
            <p className="text-gray-500 font-bold">Catching Pokémon...</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {filteredPokemon.map((p) => (
                <div key={p.id} onClick={() => setSelectedPokemon(p)} className="cursor-pointer">
                  <PokemonCard 
                    pokemon={p} 
                    isFavorite={favorites.includes(p.id)} 
                    onToggleFavorite={(e: any) => {
                      e.stopPropagation(); 
                      toggleFavorite(p.id);
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-6 mt-16">
              <button
                disabled={offset === 0}
                onClick={() => setOffset(prev => Math.max(0, prev - 20))}
                className="px-8 py-3 bg-white border-2 border-gray-200 rounded-xl disabled:opacity-30"
              >← Previous</button>
              <span className="font-bold">Page {Math.floor(offset / 20) + 1}</span>
              <button
                onClick={() => setOffset(prev => prev + 20)}
                className="px-8 py-3 bg-red-600 text-white font-bold rounded-xl"
              >Next →</button>
            </div>
          </>
        )}

        {/* Detail Modal (Requirement #7) */}
        {selectedPokemon && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full relative shadow-2xl">
              <button 
                onClick={() => setSelectedPokemon(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-black text-2xl"
              >✕</button>
              <img 
                src={selectedPokemon.sprites.other['official-artwork'].front_default} 
                className="w-48 h-48 mx-auto drop-shadow-lg" 
                alt={selectedPokemon.name}
              />
              <h2 className="text-3xl font-black text-center capitalize mb-6">{selectedPokemon.name}</h2>
              <div className="grid grid-cols-2 gap-4">
                {selectedPokemon.stats.map((s: any) => (
                  <div key={s.stat.name} className="bg-gray-50 p-3 rounded-xl text-center">
                    <p className="text-xs uppercase text-gray-400 font-bold">{s.stat.name}</p>
                    <p className="text-xl font-black text-gray-700">{s.base_stat}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;