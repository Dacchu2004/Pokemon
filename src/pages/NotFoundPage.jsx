import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
      <div className="space-y-2">
        <h1 className="text-6xl font-extrabold text-muted-foreground/30">
          404
        </h1>
        <h2 className="text-2xl font-bold">
          This Pokémon couldn't be found!
        </h2>
        <p className="text-muted-foreground max-w-sm">
          Maybe it fled? The page you're looking for doesn't exist or has been moved.
        </p>
      </div>

      <Button asChild>
        <Link to="/" className="gap-2">
          <Home className="h-4 w-4" />
          Return to Pokédex
        </Link>
      </Button>
    </div>
  );
}
