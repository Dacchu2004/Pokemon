import { Heart } from "lucide-react";
import { useFavorites } from "@/context/FavoritesContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function FavoriteButton({ pokemonId, size = "sm" }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(pokemonId);

  const handleClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    toggleFavorite(pokemonId);
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleClick}
      className={cn(
        "rounded-full transition-all duration-200 hover:scale-110",
        size === "lg" ? "h-12 w-12" : "h-8 w-8",
        favorited
          ? "text-red-500 hover:text-red-600"
          : "text-muted-foreground hover:text-red-400"
      )}
      aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
    >
      <Heart
        className={cn(
          "transition-all duration-200",
          size === "lg" ? "h-6 w-6" : "h-4 w-4",
          favorited && "fill-current scale-110"
        )}
      />
    </Button>
  );
}
