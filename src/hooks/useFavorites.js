// src/hooks/useFavorites.js - PRODUCTION VERSION
import { useState, useEffect } from "react";

export const useFavorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load favorites from local storage on mount
  useEffect(() => {
    try {
      const savedFavorites = localStorage.getItem(
        "domestic-bartender-favorites"
      );

      if (savedFavorites) {
        const parsedFavorites = JSON.parse(savedFavorites);

        if (Array.isArray(parsedFavorites) && parsedFavorites.length > 0) {
          setFavorites(parsedFavorites);
        }
      }
    } catch (error) {
      console.error("Error loading favorites:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save favorites to local storage whenever they change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(
          "domestic-bartender-favorites",
          JSON.stringify(favorites)
        );
      } catch (error) {
        console.error("Error saving favorites:", error);
      }
    }
  }, [favorites, isLoaded]);

  const addFavorite = (cocktail) => {
    setFavorites((prev) => {
      if (!prev.some((fav) => fav.id === cocktail.id)) {
        return [...prev, cocktail];
      }
      return prev;
    });
  };

  const removeFavorite = (cocktailId) => {
    setFavorites((prev) => prev.filter((fav) => fav.id !== cocktailId));
  };

  const toggleFavorite = (cocktail) => {
    const isCurrentlyFavorite = favorites.some((fav) => fav.id === cocktail.id);

    if (isCurrentlyFavorite) {
      removeFavorite(cocktail.id);
    } else {
      addFavorite(cocktail);
    }
  };

  const isFavorite = (cocktailId) => {
    return favorites.some((fav) => fav.id === cocktailId);
  };

  const clearFavorites = () => {
    setFavorites([]);
  };

  return {
    favorites,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
    clearFavorites,
  };
};
