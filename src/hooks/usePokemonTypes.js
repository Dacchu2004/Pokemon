import { useState, useEffect } from "react";
import { fetchPokemonTypes } from "@/api/pokemon";

export function usePokemonTypes() {
  const [types, setTypes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadTypes() {
      setIsLoading(true);
      try {
        const data = await fetchPokemonTypes();
        if (!cancelled) {
          setTypes(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Failed to load types");
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadTypes();
    return () => {
      cancelled = true;
    };
  }, []);

  return { types, isLoading, error };
}
