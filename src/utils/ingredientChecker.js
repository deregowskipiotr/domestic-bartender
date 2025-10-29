// src/utils/ingredientChecker.js
/**
 * 🧠 SMART INGREDIENT CHECKER
 * Analyzes cocktails and suggests substitutions based on available ingredients
 */

import {
  findSubstitutions,
  canMakeWithSubstitutions,
} from "../data/ingredientSubstitutions";

export const analyzeCocktailIngredients = (
  cocktail,
  userAvailableIngredients = []
) => {
  const available = userAvailableIngredients.map((ing) => ing.toLowerCase());

  // Check which ingredients are missing
  const missingIngredients = cocktail.ingredients.filter(
    (cocktailIngredient) => {
      const ingredient = cocktailIngredient.toLowerCase();

      // Check if any available ingredient matches or contains the cocktail ingredient
      return !available.some(
        (availableIngredient) =>
          ingredient.includes(availableIngredient) ||
          availableIngredient.includes(ingredient) ||
          // Handle measurements (e.g., "2oz vodka" should match "vodka")
          available.some((avail) => ingredient.includes(avail))
      );
    }
  );

  // Get substitution suggestions for missing ingredients
  const substitutionSuggestions = missingIngredients.map((ingredient) => ({
    original: ingredient,
    substitution: findSubstitutions(ingredient),
    canSubstitute: true,
  }));

  // Calculate compatibility score
  const compatibilityScore = Math.max(0, 100 - missingIngredients.length * 25);

  return {
    canMake: missingIngredients.length === 0,
    canMakeWithSubstitutions: missingIngredients.length <= 2,
    missingIngredients,
    substitutionSuggestions,
    compatibilityScore,
    message: getCompatibilityMessage(
      missingIngredients.length,
      compatibilityScore
    ),
  };
};

const getCompatibilityMessage = (missingCount, score) => {
  if (score === 100) return "You have all ingredients! 🎉";
  if (score >= 75) return "Almost there! Minor substitutions needed 👍";
  if (score >= 50) return "Some substitutions required 🤔";
  if (score >= 25) return "Multiple substitutions needed 🧪";
  return "Heavy substitutions required - consider another cocktail 🔄";
};

// Check multiple cocktails and rank by compatibility
export const rankCocktailsByIngredientCompatibility = (
  cocktails,
  availableIngredients
) => {
  return cocktails
    .map((cocktail) => ({
      ...cocktail,
      compatibility: analyzeCocktailIngredients(cocktail, availableIngredients),
    }))
    .sort(
      (a, b) =>
        b.compatibility.compatibilityScore - a.compatibility.compatibilityScore
    );
};
