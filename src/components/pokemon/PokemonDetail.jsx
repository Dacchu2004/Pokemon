import { Badge } from "@/components/ui/badge";
import PokemonStats from "./PokemonStats";
import FavoriteButton from "./FavoriteButton";
import { Skeleton } from "@/components/ui/skeleton";
import { capitalize, padId, formatHeight, formatWeight, formatAbilityName, formatMoveName } from "@/lib/helpers";
import { TYPE_COLORS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Ruler, Weight, Zap, Swords } from "lucide-react";

export default function PokemonDetail({ pokemon, isLoading, error }) {
  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in">
        <div className="flex flex-col md:flex-row gap-8">
          <Skeleton className="h-72 w-72 rounded-2xl mx-auto md:mx-0 shrink-0" />
          <div className="flex-1 space-y-4">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-6 w-24" />
            <div className="flex gap-2">
              <Skeleton className="h-6 w-16 rounded-full" />
              <Skeleton className="h-6 w-16 rounded-full" />
            </div>
            <div className="space-y-3 pt-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-3 w-full" />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <p className="text-lg text-destructive">{error}</p>
      </div>
    );
  }

  if (!pokemon) return null;

  const primaryType = pokemon.types?.[0];
  const typeColor = primaryType ? TYPE_COLORS[primaryType] : null;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
        <div
          className="relative shrink-0 w-64 h-64 md:w-72 md:h-72 rounded-2xl flex items-center justify-center overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${typeColor?.hex || "#A8A878"}22, ${typeColor?.hex || "#A8A878"}44)`,
          }}
        >
          <img
            src={pokemon.image}
            alt={`Image of ${capitalize(pokemon.name)}`}
            className="h-56 w-56 md:h-64 md:w-64 object-contain drop-shadow-xl transition-transform duration-500 hover:scale-105"
            onError={(e) => {
              e.target.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`;
            }}
          />
        </div>

        <div className="flex-1 space-y-4 text-center md:text-left">
          <div className="flex items-start justify-center md:justify-between">
            <div>
              <p className="text-sm font-mono text-muted-foreground mb-1">
                #{padId(pokemon.id)}
              </p>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                {capitalize(pokemon.name)}
              </h1>
            </div>
            <div className="hidden md:block">
              <FavoriteButton pokemonId={pokemon.id} size="lg" />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {pokemon.types.map((type) => {
              const color = TYPE_COLORS[type];
              return (
                <Badge
                  key={type}
                  className={cn(color?.bg, color?.text, "border-0 px-3 py-1 text-sm")}
                >
                  {capitalize(type)}
                </Badge>
              );
            })}
          </div>

          <div className="md:hidden flex justify-center">
            <FavoriteButton pokemonId={pokemon.id} size="lg" />
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
              <Ruler className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Height</p>
                <p className="text-sm font-semibold">{formatHeight(pokemon.height)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
              <Weight className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Weight</p>
                <p className="text-sm font-semibold">{formatWeight(pokemon.weight)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border bg-card p-6">
        <PokemonStats stats={pokemon.stats} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border bg-card p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
            <Zap className="h-4 w-4" />
            Abilities
          </h3>
          <div className="flex flex-wrap gap-2">
            {pokemon.abilities.map((ability) => (
              <Badge
                key={ability.name}
                variant={ability.isHidden ? "outline" : "secondary"}
                className="text-sm"
              >
                {formatAbilityName(ability.name)}
                {ability.isHidden && (
                  <span className="ml-1 text-[10px] opacity-60">(Hidden)</span>
                )}
              </Badge>
            ))}
          </div>
        </div>

        <div className="rounded-xl border bg-card p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
            <Swords className="h-4 w-4" />
            Moves
          </h3>
          <div className="flex flex-wrap gap-2">
            {pokemon.moves.map((move) => (
              <Badge key={move} variant="secondary" className="text-sm">
                {formatMoveName(move)}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
