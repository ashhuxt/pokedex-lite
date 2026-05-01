const BASE_URL = 'https://pokeapi.co/api/v2';

export const getPokemonList = async (offset: number, limit: number = 20) => {
  const response = await fetch(`${BASE_URL}/pokemon?offset=${offset}&limit=${limit}`);
  if (!response.ok) throw new Error('Failed to fetch list');
  return response.json();
};

export const getPokemonDetails = async (url: string) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch details');
  return response.json();
};