// src/data/ingredientSubstitutions.js
/**
 * 🍋 INGREDIENT SUBSTITUTION DATABASE
 * Smart alternatives for common cocktail ingredients
 */

export const ingredientSubstitutions = {
  // SPIRITS BASE
  vodka: {
    substitutes: ["gin", "white rum", "tequila blanco"],
    reason: "Clear spirits with similar alcohol content",
    notes: "Will change the flavor profile but maintain drink structure",
  },
  gin: {
    substitutes: ["vodka", "white rum", "tequila blanco"],
    reason: "Alternative clear spirits",
    notes: "Gin has botanicals that vodka lacks - expect different flavor",
  },
  rum: {
    substitutes: ["whiskey", "brandy", "vodka with simple syrup"],
    reason: "Brown spirits or sweetened alternatives",
    notes: "Dark rum has caramel notes, light rum is more neutral",
  },
  whiskey: {
    substitutes: ["dark rum", "brandy", "bourbon"],
    reason: "Similar aged spirit profiles",
    notes: "Bourbon is sweeter, Scotch is smokier",
  },
  tequila: {
    substitutes: ["mezcal", "white rum", "gin"],
    reason: "Alternative agave or clear spirits",
    notes: "Mezcal has smoky notes, rum is sweeter",
  },

  // CITRUS & JUICES
  "lime juice": {
    substitutes: [
      "lemon juice",
      "white wine vinegar (small amount)",
      "citrus syrup",
    ],
    reason: "Similar acidity and citrus notes",
    notes: "Use 3/4 lemon juice to 1 lime juice - lemon is less acidic",
  },
  "lemon juice": {
    substitutes: [
      "lime juice",
      "white wine vinegar + water",
      "citric acid solution",
    ],
    reason: "Citrus acidity replacement",
    notes: "Lime juice is more acidic - adjust to taste",
  },
  "orange juice": {
    substitutes: ["pineapple juice", "apple juice", "grapefruit juice"],
    reason: "Fruity, slightly sweet alternatives",
    notes: "Pineapple is sweeter, grapefruit is more bitter",
  },

  // SWEETENERS
  "simple syrup": {
    substitutes: [
      "honey syrup",
      "maple syrup",
      "agave syrup",
      "sugar dissolved in warm water",
    ],
    reason: "Liquid sweeteners",
    notes:
      "Honey and maple add distinct flavors - use 3/4 amount as they're sweeter",
  },
  sugar: {
    substitutes: ["honey", "maple syrup", "agave nectar", "stevia"],
    reason: "Sweetening alternatives",
    notes: "Liquid sweeteners mix better in cold drinks",
  },

  // MIXERS & SODAS
  "tonic water": {
    substitutes: ["soda water", "ginger ale", "club soda"],
    reason: "Carbonated mixers",
    notes: "Tonic has quinine bitterness - soda water is neutral",
  },
  "ginger beer": {
    substitutes: [
      "ginger ale",
      "soda water + ginger syrup",
      "spicy ginger ale",
    ],
    reason: "Ginger-flavored carbonation",
    notes: "Ginger beer is spicier - ginger ale is sweeter",
  },
  "soda water": {
    substitutes: ["tonic water", "club soda", "sparkling water"],
    reason: "Carbonated water alternatives",
    notes: "All provide bubbles without sweetening",
  },

  // LIQUEURS & FORTIFIED WINES
  "triple sec": {
    substitutes: [
      "cointreau",
      "grand marnier",
      "orange curacao",
      "orange juice + simple syrup",
    ],
    reason: "Orange-flavored liqueur alternatives",
    notes: "Cointreau is higher quality, Grand Marnier has cognac base",
  },
  vermouth: {
    substitutes: ["white wine", "sherry", "lillet blanc"],
    reason: "Fortified wine alternatives",
    notes: "Dry white wine works in a pinch but is less complex",
  },

  // HERBS & GARNISHES
  mint: {
    substitutes: ["basil", "thyme", "rosemary", "lemon balm"],
    reason: "Fresh herbal alternatives",
    notes:
      "Basil works surprisingly well in mojitos! Use half the amount for stronger herbs",
  },
  basil: {
    substitutes: ["mint", "thyme", "oregano"],
    reason: "Herbal fresh notes",
    notes: "Mint is sweeter, thyme is earthier",
  },

  // SPECIALTY INGREDIENTS
  "egg white": {
    substitutes: [
      "aquafaba (chickpea liquid)",
      "commercial foamer",
      "omit for non-foamy version",
    ],
    reason: "Cocktail foaming agents",
    notes: "Aquafaba works great - use 2oz per egg white",
  },
  bitters: {
    substitutes: [
      "angostura alternatives",
      "herbal tincture",
      "omit if unavailable",
    ],
    reason: "Aromatic flavor enhancers",
    notes: "Bitters add complexity but drink works without them",
  },
};

// Smart substitution finder
export const findSubstitutions = (missingIngredient) => {
  const ingredient = missingIngredient.toLowerCase();

  // Direct match
  if (ingredientSubstitutions[ingredient]) {
    return ingredientSubstitutions[ingredient];
  }

  // Partial match (e.g., "fresh lime juice" should match "lime juice")
  for (const [key, value] of Object.entries(ingredientSubstitutions)) {
    if (ingredient.includes(key) || key.includes(ingredient)) {
      return value;
    }
  }

  // No match found
  return {
    substitutes: [
      "experiment with similar flavors",
      "omit and adjust to taste",
    ],
    reason: "No specific substitution found",
    notes: "Try reducing other ingredients to balance the flavor",
  };
};

// Check if cocktail can be made with substitutions
export const canMakeWithSubstitutions = (cocktail, availableIngredients) => {
  const missing = cocktail.ingredients.filter(
    (ingredient) =>
      !availableIngredients.some(
        (available) =>
          ingredient.toLowerCase().includes(available.toLowerCase()) ||
          available.toLowerCase().includes(ingredient.toLowerCase())
      )
  );

  return {
    canMake: missing.length <= 2, // Allow up to 2 substitutions
    missingIngredients: missing,
    substitutions: missing.map(findSubstitutions),
  };
};
