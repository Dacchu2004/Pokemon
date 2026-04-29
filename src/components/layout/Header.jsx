import { Link, useLocation } from "react-router-dom";
import { useFavorites } from "@/context/FavoritesContext";
import { Badge } from "@/components/ui/badge";
import { Heart, Home } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Header() {
  const { favorites } = useFavorites();
  const location = useLocation();

  const navLinks = [
    { path: "/", label: "Home", icon: Home },
    { path: "/favorites", label: "Favorites", icon: Heart },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
          >
            <svg
              viewBox="0 0 100 100"
              className="h-8 w-8 transition-transform duration-300 group-hover:rotate-45"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="4" className="text-foreground" />
              <path d="M2 50 H98" stroke="currentColor" strokeWidth="4" className="text-foreground" />
              <circle cx="50" cy="50" r="16" fill="white" stroke="currentColor" strokeWidth="4" className="text-foreground" />
              <circle cx="50" cy="50" r="8" fill="currentColor" className="text-foreground" />
              <path d="M2 50 A48 48 0 0 0 98 50" fill="#DC2626" opacity="0.9" />
            </svg>
            <span className="text-xl font-extrabold tracking-tight">
              Pokédex<span className="text-red-500"> Lite</span>
            </span>
          </Link>

          <nav className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              const Icon = link.icon;

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{link.label}</span>
                  {link.path === "/favorites" && favorites.length > 0 && (
                    <Badge
                      variant="secondary"
                      className={cn(
                        "h-5 min-w-5 px-1.5 text-[10px] font-bold",
                        isActive && "bg-primary-foreground/20 text-primary-foreground"
                      )}
                    >
                      {favorites.length}
                    </Badge>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
