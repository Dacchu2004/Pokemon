import { createContext, useContext, useReducer, useEffect } from "react";

const FavoritesContext = createContext(null);

function getInitialFavorites() {
  try {
    const stored = localStorage.getItem("pokedex-favorites");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
  }
  return [];
}
function favoritesReducer(state, action) {
  switch (action.type) {
    case "ADD_FAVORITE":
      if (state.favorites.includes(action.payload)) return state;
      return { favorites: [...state.favorites, action.payload] };
    case "REMOVE_FAVORITE":
      return {
        favorites: state.favorites.filter((id) => id !== action.payload),
      };
    default:
      return state;
  }
}

export function FavoritesProvider({ children }) {
  const [state, dispatch] = useReducer(favoritesReducer, {
    favorites: getInitialFavorites(),
  });
  useEffect(() => {
    localStorage.setItem("pokedex-favorites", JSON.stringify(state.favorites));
  }, [state.favorites]);

  const toggleFavorite = (id) => {
    if (state.favorites.includes(id)) {
      dispatch({ type: "REMOVE_FAVORITE", payload: id });
    } else {
      dispatch({ type: "ADD_FAVORITE", payload: id });
    }
  };

  const isFavorite = (id) => state.favorites.includes(id);

  return (
    <FavoritesContext.Provider
      value={{
        favorites: state.favorites,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
}
