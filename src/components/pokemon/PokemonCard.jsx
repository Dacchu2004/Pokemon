import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import FavoriteButton from "./FavoriteButton";
import { capitalize, padId } from "@/lib/helpers";
import { TYPE_COLORS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function PokemonCard({ pokemon, onSelect }) {
  const handleCardClick = () => {
    if (onSelect) onSelect(pokemon.id);
  };

  const primaryType = pokemon.types?.[0];
  const typeColor = primaryType ? TYPE_COLORS[primaryType] : null;

  return (
    <Card
      onClick={handleCardClick}
      className={cn(
        "group relative cursor-pointer overflow-hidden transition-all duration-300",
        "hover:shadow-xl hover:shadow-black/10 hover:-translate-y-2",
        "border-2 border-transparent hover:border-primary/20"
      )}
    >
      <div
        className="h-1.5 w-full"
        style={{ backgroundColor: typeColor?.hex || "#A8A878" }}
      />

      <div className="absolute right-2 top-3 z-10">
        <FavoriteButton pokemonId={pokemon.id} size="sm" />
      </div>
      <div className="relative flex items-center justify-center px-6 pt-4 pb-2">
        <div className="absolute inset-x-8 top-4 bottom-4 rounded-full bg-muted/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <img
          src={pokemon.image}
          alt={`Image of ${capitalize(pokemon.name)}`}
          loading="lazy"
          className="relative h-32 w-32 object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-110"
          onError={(e) => {
            e.target.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`;
          }}
        />
      </div>

      <CardContent className="space-y-2 px-4 pb-4 pt-0">
        <p className="text-xs font-mono text-muted-foreground">
          #{padId(pokemon.id)}
        </p>
        <h3 className="text-lg font-bold tracking-tight">
          {capitalize(pokemon.name)}
        </h3>

        <div className="flex flex-wrap gap-1.5">
          {pokemon.types?.map((type) => {
            const color = TYPE_COLORS[type];
            return (
              <Badge
                key={type}
                className={cn(color?.bg, color?.text, "border-0 text-[11px]")}
              >
                {capitalize(type)}
              </Badge>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
