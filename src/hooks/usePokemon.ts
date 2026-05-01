import { useState, useEffect } from 'react';
import { getPokemonList, getPokemonDetails } from '../api/pokeApi';
// Changed to 'import type' to satisfy your TS config
import type { PokemonDetail } from '../types/pokemon';

export const usePokemon = (offset: number) => {
  const [pokemon, setPokemon] = useState<PokemonDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getPokemonList(offset);
        const details = await Promise.all(
          data.results.map((p: { url: string }) => getPokemonDetails(p.url))
        );
        setPokemon(details);
      } catch (err) {
        setError('Failed to load Pokémon. Check your connection.');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [offset]);

  return { pokemon, loading, error };
};