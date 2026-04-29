import { useState, useEffect } from "react";
import { fetchPokemonList, fetchMultiplePokemonDetails } from "@/api/pokemon";
import { extractIdFromUrl, getPokemonSpriteUrl } from "@/lib/helpers";

export function usePokemonList(offset, limit) {
  const [pokemonList, setPokemonList] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadPokemon() {
      setIsLoading(true);
      setError(null);

      try {
        const listData = await fetchPokemonList(offset, limit);
        if (cancelled) return;

        setTotalCount(listData.count);

        // Fetch full details in parallel for type badges on cards
        const detailedList = await fetchMultiplePokemonDetails(listData.results);
        if (cancelled) return;

        const processed = detailedList.map((data) => ({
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
          setError(err.message || "Failed to load Pokémon");
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadPokemon();
    return () => {
      cancelled = true;
    };
  }, [offset, limit]);

  return { pokemonList, totalCount, isLoading, error };
}
