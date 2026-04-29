import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PokemonGrid from "@/components/pokemon/PokemonGrid";
import SearchBar from "@/components/pokemon/SearchBar";
import TypeFilter from "@/components/pokemon/TypeFilter";
import Pagination from "@/components/pokemon/Pagination";
import { usePokemonList } from "@/hooks/usePokemonList";
import { usePokemonTypes } from "@/hooks/usePokemonTypes";
import { useDebounce } from "@/hooks/useDebounce";
import { fetchPokemonList, fetchPokemonByType, fetchMultiplePokemonDetails } from "@/api/pokemon";
import { extractIdFromUrl, getPokemonSpriteUrl } from "@/lib/helpers";
import { PAGE_SIZE } from "@/lib/constants";

export default function HomePage() {
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const [filteredPokemon, setFilteredPokemon] = useState([]);
  const [filteredTotal, setFilteredTotal] = useState(0);
  const [filteredLoading, setFilteredLoading] = useState(false);
  const [filteredError, setFilteredError] = useState(null);

  const searchIndexRef = useRef(null);

  const debouncedSearch = useDebounce(searchQuery, 300);
  const offset = (currentPage - 1) * PAGE_SIZE;

  const {
    pokemonList,
    totalCount,
    isLoading: listLoading,
    error: listError,
  } = usePokemonList(offset, PAGE_SIZE);

  const { types } = usePokemonTypes();

  const isFiltered = debouncedSearch.trim() !== "" || selectedType !== null;

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, selectedType]);

  useEffect(() => {
    if (!isFiltered) {
      setFilteredPokemon([]);
      setFilteredTotal(0);
      return;
    }

    let cancelled = false;

    async function loadFiltered() {
      setFilteredLoading(true);
      setFilteredError(null);

      try {
        let baseList;

        if (selectedType) {
          baseList = await fetchPokemonByType(selectedType);
        } else {
          if (!searchIndexRef.current) {
            const allData = await fetchPokemonList(0, 100000);
            searchIndexRef.current = allData.results;
          }
          baseList = searchIndexRef.current;
        }

        if (cancelled) return;

        let filtered = baseList;
        if (debouncedSearch.trim()) {
          const term = debouncedSearch.trim().toLowerCase();
          filtered = baseList.filter((p) => p.name.includes(term));
        }

        setFilteredTotal(filtered.length);

        const pageSlice = filtered.slice(offset, offset + PAGE_SIZE);

        if (pageSlice.length === 0) {
          setFilteredPokemon([]);
          setFilteredLoading(false);
          return;
        }

        const detailed = await fetchMultiplePokemonDetails(pageSlice);
        if (cancelled) return;

        const processed = detailed.map((data) => ({
          id: data.id,
          name: data.name,
          image:
            data.sprites?.other?.["official-artwork"]?.front_default ||
            data.sprites?.front_default ||
            getPokemonSpriteUrl(data.id),
          types: data.types.map((t) => t.type.name),
        }));

        setFilteredPokemon(processed);
      } catch (err) {
        if (!cancelled) {
          setFilteredError(err.message || "Failed to filter Pokémon");
        }
      } finally {
        if (!cancelled) {
          setFilteredLoading(false);
        }
      }
    }

    loadFiltered();
    return () => {
      cancelled = true;
    };
  }, [debouncedSearch, selectedType, offset]);

  const displayList = isFiltered ? filteredPokemon : pokemonList;
  const displayTotal = isFiltered ? filteredTotal : totalCount;
  const displayLoading = isFiltered ? filteredLoading : listLoading;
  const displayError = isFiltered ? filteredError : listError;
  const totalPages = Math.ceil(displayTotal / PAGE_SIZE);

  const handleSelectPokemon = useCallback((id) => {
    navigate(`/pokemon/${id}`);
  }, [navigate]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRetry = () => {
    setCurrentPage((p) => p);
    window.location.reload();
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2 py-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Explore the{" "}
          <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
            Pokémon
          </span>{" "}
          World
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base max-w-lg mx-auto">
          Browse, search, and discover your favorite Pokémon. Add them to your collection!
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
          />
          {displayTotal > 0 && !displayLoading && (
            <p className="text-sm text-muted-foreground shrink-0">
              {displayTotal.toLocaleString()} Pokémon found
            </p>
          )}
        </div>

        {types.length > 0 && (
          <TypeFilter
            types={types}
            selectedType={selectedType}
            onTypeSelect={setSelectedType}
          />
        )}
      </div>

      <PokemonGrid
        pokemonList={displayList}
        isLoading={displayLoading}
        error={displayError}
        onSelectPokemon={handleSelectPokemon}
        onRetry={handleRetry}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
