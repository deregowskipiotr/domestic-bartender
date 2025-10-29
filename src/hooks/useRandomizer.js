// src/hooks/useRandomizer.js
import { useState } from "react";

/**
 * 🎲 DRINK RANDOMIZER HOOK
 * Provides random cocktail selection functionality
 */
export const useRandomizer = (cocktailDatabase) => {
  const [randomCocktail, setRandomCocktail] = useState(null);
  const [recentRandoms, setRecentRandoms] = useState([]);

  const getRandomCocktail = () => {
    console.log("🎲 Getting random cocktail...");

    if (!cocktailDatabase || cocktailDatabase.length === 0) {
      console.warn("❌ No cocktail database available");
      return null;
    }

    // Filter out recently shown cocktails to avoid repeats
    const availableCocktails = cocktailDatabase.filter(
      (cocktail) => !recentRandoms.includes(cocktail.id)
    );

    // If all cocktails have been shown recently, reset the recent list
    const sourceArray =
      availableCocktails.length > 0 ? availableCocktails : cocktailDatabase;

    const randomIndex = Math.floor(Math.random() * sourceArray.length);
    const selectedCocktail = sourceArray[randomIndex];

    console.log("✅ Random cocktail selected:", selectedCocktail.name);

    // Add to recent randoms (keep last 3 to avoid immediate repeats)
    setRecentRandoms((prev) => {
      const newRecents = [...prev, selectedCocktail.id].slice(-3);
      console.log("📝 Recent randoms updated:", newRecents);
      return newRecents;
    });

    setRandomCocktail(selectedCocktail);
    return selectedCocktail;
  };

  const clearRandomCocktail = () => {
    console.log("🗑️ Clearing random cocktail");
    setRandomCocktail(null);
  };

  return {
    randomCocktail,
    getRandomCocktail,
    clearRandomCocktail,
    recentRandoms,
  };
};
