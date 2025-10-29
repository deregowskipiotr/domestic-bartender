// src/utils/cocktailMatcher.js
/**
 * 🧠 INTELLIGENT COCKTAIL MATCHING ALGORITHM
 * Advanced matching based on multiple factors
 */

import { analyzeCocktailIngredients } from "./ingredientChecker";

// Taste profile mapping for intelligent matching
const tasteMapping = {
  "refreshing & light": ["refreshing", "citrusy", "light", "bubbly"],
  "strong & bold": ["strong", "bold", "bitter", "herbal", "complex"],
  "sweet & fruity": ["sweet", "fruity", "tropical", "dessert-like"],
  "sour & tangy": ["sour", "tangy", "citrusy", "tart"],
};

// Difficulty mapping
const difficultyMapping = {
  "keep it simple": ["easy"],
  "something classic": ["easy", "medium"],
  "surprise me!": ["easy", "medium", "hard"],
};

export const findMatchingCocktails = (userPreferences, cocktailDatabase) => {
  if (!userPreferences || !userPreferences.spirits) {
    return cocktailDatabase.slice(0, 3); // Fallback
  }

  const scoredCocktails = cocktailDatabase.map((cocktail) => {
    let score = 0;
    const matches = [];

    if (userPreferences.ingredients && userPreferences.ingredients.length > 0) {
      const compatibility = analyzeCocktailIngredients(
        cocktail,
        userPreferences.ingredients
      );
      score += compatibility.compatibilityScore / 10; // Add up to 10 points
      matches.push(`compatibility:${compatibility.compatibilityScore}%`);
    }

    // 1. BASE SPIRIT MATCH (Most Important)
    if (userPreferences.spirits.includes(cocktail.baseSpirit)) {
      score += 10;
      matches.push(`spirit:${cocktail.baseSpirit}`);
    }

    // 2. TASTE PROFILE MATCH
    const userMood = userPreferences.mood;
    if (userMood && tasteMapping[userMood]) {
      const preferredTastes = tasteMapping[userMood];
      const tasteMatches = cocktail.tasteProfile.filter((taste) =>
        preferredTastes.includes(taste)
      );

      if (tasteMatches.length > 0) {
        score += 8;
        matches.push(`taste:${tasteMatches[0]}`);
      }
    }

    // 3. DIFFICULTY MATCH
    const userDifficulty = userPreferences.difficulty;
    if (userDifficulty && difficultyMapping[userDifficulty]) {
      const preferredDifficulties = difficultyMapping[userDifficulty];
      if (preferredDifficulties.includes(cocktail.difficulty)) {
        score += 6;
        matches.push(`difficulty:${cocktail.difficulty}`);
      }
    }

    return {
      ...cocktail,
      score,
      matches,
      displayScore: Math.min(100, Math.round((score / 30) * 100)), // Convert to percentage
    };
  });

  // Filter and sort by score
  const filteredAndSorted = scoredCocktails
    .filter((cocktail) => cocktail.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6); // Return top 6 matches

  console.log("🎯 Matching Results:", filteredAndSorted);
  return filteredAndSorted;
};
