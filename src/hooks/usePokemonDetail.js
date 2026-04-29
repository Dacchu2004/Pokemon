import { useState, useEffect } from "react";
import { fetchPokemonDetail } from "@/api/pokemon";
import { getPokemonSpriteUrl } from "@/lib/helpers";

export function usePokemonDetail(nameOrId) {
  const [pokemon, setPokemon] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!nameOrId) return;

    let cancelled = false;

    async function loadDetail() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await fetchPokemonDetail(nameOrId);
        if (cancelled) return;

        setPokemon({
          id: data.id,
          name: data.name,
          image:
            data.sprites?.other?.["official-artwork"]?.front_default ||
            data.sprites?.front_default ||
            getPokemonSpriteUrl(data.id),
          types: data.types.map((t) => t.type.name),
          stats: data.stats.map((s) => ({
            name: s.stat.name,
            value: s.base_stat,
          })),
          abilities: data.abilities.map((a) => ({
            name: a.ability.name,
            isHidden: a.is_hidden,
          })),
          height: data.height,
          weight: data.weight,
          moves: data.moves.slice(0, 10).map((m) => m.move.name),
          baseExperience: data.base_experience,
        });
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Failed to load Pokémon details");
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadDetail();
    return () => {
      cancelled = true;
    };
  }, [nameOrId]);

  return { pokemon, isLoading, error };
}
