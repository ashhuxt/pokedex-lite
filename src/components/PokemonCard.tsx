// src/components/PokemonCard.tsx

interface Props {
  pokemon: any;
  isFavorite: boolean; // Add this line
  onToggleFavorite: (e: any) => void; // Add this line
}

const PokemonCard = ({ pokemon, isFavorite, onToggleFavorite }: Props) => {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group relative">
      {/* Favorite Button */}
      <button 
        onClick={onToggleFavorite}
        className="absolute top-4 right-4 text-2xl z-10 hover:scale-120 transition-transform"
      >
        {isFavorite ? '❤️' : '🤍'}
      </button>

      <div className="flex flex-col items-center">
        <img 
          src={pokemon.sprites.other['official-artwork'].front_default} 
          className="w-32 h-32 object-contain group-hover:scale-110 transition-transform mb-4" 
          alt={pokemon.name} 
        />
        <p className="text-gray-400 font-bold text-xs uppercase tracking-widest mb-1">
          #{String(pokemon.id).padStart(3, '0')}
        </p>
        <h3 className="text-xl font-black capitalize text-gray-800">{pokemon.name}</h3>
        
        <div className="flex gap-2 mt-3">
          {pokemon.types.map((t: any) => (
            <span 
              key={t.type.name} 
              className="px-3 py-1 rounded-full text-[10px] font-black uppercase bg-gray-100 text-gray-600"
            >
              {t.type.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;