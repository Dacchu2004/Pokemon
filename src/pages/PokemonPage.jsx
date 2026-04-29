import { useParams, useNavigate } from "react-router-dom";
import { usePokemonDetail } from "@/hooks/usePokemonDetail";
import PokemonDetail from "@/components/pokemon/PokemonDetail";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function PokemonPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { pokemon, isLoading, error } = usePokemonDetail(id);

  return (
    <div className="space-y-6">
      <Button
        variant="ghost"
        onClick={() => navigate(-1)}
        className="gap-2 text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      <PokemonDetail
        pokemon={pokemon}
        isLoading={isLoading}
        error={error}
      />
    </div>
  );
}
