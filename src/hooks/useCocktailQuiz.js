// src/hooks/useCocktailQuiz.js
import { useState } from "react";
import { findMatchingCocktails } from "../utils/cocktailMatcher";

/**
 * 🎪 CUSTOM HOOK: useCocktailQuiz
 * Manages the entire quiz state and cocktail matching
 */
export const useCocktailQuiz = (cocktailDatabase) => {
  const [userPreferences, setUserPreferences] = useState(null);
  const [matchedCocktails, setMatchedCocktails] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleQuizComplete = (preferences) => {
    console.log("📝 User preferences captured:", preferences);
    setUserPreferences(preferences);
    setIsLoading(true);
    setError(null);

    // Simulate API call delay
    setTimeout(() => {
      try {
        const matches = findMatchingCocktails(preferences, cocktailDatabase);
        console.log("🍸 Found cocktails:", matches.length);
        setMatchedCocktails(matches);
      } catch (err) {
        console.error("❌ Matching error:", err);
        setError("Failed to find cocktails. Please try again!");
      } finally {
        setIsLoading(false);
      }
    }, 1500);
  };

  const restartQuiz = () => {
    setUserPreferences(null);
    setMatchedCocktails([]);
    setIsLoading(false);
    setError(null);
  };

  return {
    userPreferences,
    matchedCocktails,
    isLoading,
    error,
    handleQuizComplete,
    restartQuiz,
  };
};
