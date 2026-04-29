import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useFavorites } from "@/context/FavoritesContext";
import PokemonGrid from "@/components/pokemon/PokemonGrid";
import { fetchPokemonDetail } from "@/api/pokemon";
import { getPokemonSpriteUrl } from "@/lib/helpers";
import { Heart } from "lucide-react";

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  const navigate = useNavigate();

  const [pokemonList, setPokemonList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadFavorites() {
      if (favorites.length === 0) {
        setPokemonList([]);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const promises = favorites.map((id) => fetchPokemonDetail(id));
        const results = await Promise.all(promises);
        if (cancelled) return;

        const processed = results.map((data) => ({
          id: data.id,
          name: data.name,
          image:
            data.sprites?.other?.["official-artwork"]?.front_default ||
            data.sprites?.front_default ||
            getPokemonSpriteUrl(data.id),
          types: data.types.map((t) => t.type.name),
        }));

        setPokemonList(processed);
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Failed to load favorites");
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadFavorites();
    return () => {
      cancelled = true;
    };
  }, [favorites]);

  const handleSelectPokemon = useCallback(
    (id) => {
      navigate(`/pokemon/${id}`);
    },
    [navigate]
  );

  if (!isLoading && favorites.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
          <Heart className="h-10 w-10 text-muted-foreground" />
        </div>
        <h2 className="text-2xl font-bold">No favorites yet!</h2>
        <p className="text-muted-foreground max-w-sm">
          Start exploring and tap the heart icon on any Pokémon to add them to
          your collection.
        </p>
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors"
        >
          Explore Pokémon
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight">
          Your{" "}
          <span className="bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">
            Favorites
          </span>
        </h1>
        <p className="text-muted-foreground text-sm">
          {favorites.length} Pokémon in your collection
        </p>
      </div>

      <PokemonGrid
        pokemonList={pokemonList}
        isLoading={isLoading}
        error={error}
        onSelectPokemon={handleSelectPokemon}
      />
    </div>
  );
}
