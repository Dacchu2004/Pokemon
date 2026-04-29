import PokemonCard from "./PokemonCard";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

function SkeletonCard() {
  return (
    <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
      <Skeleton className="h-1.5 w-full" />
      <div className="flex items-center justify-center px-6 pt-6 pb-2">
        <Skeleton className="h-32 w-32 rounded-full" />
      </div>
      <div className="space-y-2 px-4 pb-4">
        <Skeleton className="h-3 w-12" />
        <Skeleton className="h-5 w-24" />
        <div className="flex gap-1.5">
          <Skeleton className="h-5 w-14 rounded-full" />
          <Skeleton className="h-5 w-14 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export default function PokemonGrid({
  pokemonList,
  isLoading,
  error,
  onSelectPokemon,
  onRetry,
}) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {Array.from({ length: 12 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <AlertCircle className="h-12 w-12 text-destructive mb-4" />
        <h3 className="text-lg font-semibold mb-2">Failed to load Pokémon</h3>
        <p className="text-muted-foreground mb-4 max-w-md">
          Something went wrong while fetching data. Please check your connection
          and try again.
        </p>
        {onRetry && (
          <Button onClick={onRetry} variant="outline">
            Try Again
          </Button>
        )}
      </div>
    );
  }

  if (!pokemonList || pokemonList.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <SearchX className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">No Pokémon found</h3>
        <p className="text-muted-foreground">
          Try adjusting your search or filter to find what you're looking for.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      {pokemonList.map((pokemon) => (
        <PokemonCard
          key={pokemon.id}
          pokemon={pokemon}
          onSelect={onSelectPokemon}
        />
      ))}
    </div>
  );
}
