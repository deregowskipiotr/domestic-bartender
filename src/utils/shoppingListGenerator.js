// src/utils/shoppingListGenerator.js - STANDARDIZED UNITS
/**
 * 🛒 STANDARDIZED SHOPPING LIST GENERATOR
 * Uses consistent units: Spirits=40ml, Liqueurs=20ml, Mixers=100ml, etc.
 */

console.log("🛒 Standardized Shopping List Generator loaded");

// Standardized unit sizes
const STANDARD_UNITS = {
  spirits: 40, // 1 unit = 40ml
  liqueurs: 20, // 1 unit = 20ml
  mixers: 100, // 1 unit = 100ml
  syrups: 20, // 1 unit = 20ml
  fresh: 1, // 1 unit = 1 dash
  herbs: 1, // 1 unit = natural (sprig, leaf, etc.)
  garnishes: 1, // 1 unit = 1 piece
  other: 1, // 1 unit = 1 item
};

// Measurement patterns for conversion
const measurementPatterns = {
  dash: { conversion: 1 },
  drop: { conversion: 0.1 },
  splash: { conversion: 0.5 },
  tsp: { conversion: 5 },
  tbsp: { conversion: 15 },
  oz: { conversion: 40 }, // 1oz = 40ml = 1 spirit unit
  ml: { conversion: 1 },
  cl: { conversion: 10 },
  shot: { conversion: 40 },
  part: { conversion: 40 },
  cup: { conversion: 240 },
};

// Natural units for fresh ingredients
const naturalUnits = {
  // Citrus juices -> dashes
  "lime juice": { unit: "dash", category: "fresh" },
  "lemon juice": { unit: "dash", category: "fresh" },
  "orange juice": { unit: "dash", category: "fresh" },
  "grapefruit juice": { unit: "dash", category: "fresh" },

  // Herbs -> natural units
  mint: { unit: "sprig", category: "herbs" },
  "mint leaves": { unit: "sprig", category: "herbs" },
  basil: { unit: "leaf", category: "herbs" },
  rosemary: { unit: "sprig", category: "herbs" },
  thyme: { unit: "sprig", category: "herbs" },

  // Garnishes -> pieces
  cherry: { unit: "piece", category: "garnishes" },
  olive: { unit: "piece", category: "garnishes" },
  twist: { unit: "piece", category: "garnishes" },
  wedge: { unit: "piece", category: "garnishes" },
  wheel: { unit: "piece", category: "garnishes" },

  // Other fresh
  cucumber: { unit: "slice", category: "fresh" },
  ginger: { unit: "slice", category: "fresh" },
  "egg white": { unit: "egg white", category: "fresh" },
  "sugar cube": { unit: "cube", category: "fresh" },
};

// Ingredient categorization
const ingredientCategories = {
  spirits: [
    "vodka",
    "gin",
    "rum",
    "whiskey",
    "tequila",
    "brandy",
    "bourbon",
    "scotch",
  ],
  liqueurs: [
    "triple sec",
    "cointreau",
    "campari",
    "vermouth",
    "amaretto",
    "baileys",
    "kahlua",
  ],
  mixers: [
    "soda water",
    "tonic water",
    "ginger beer",
    "cola",
    "lemonade",
    "juice",
    "soda",
  ],
  syrups: [
    "simple syrup",
    "grenadine",
    "honey",
    "agave",
    "maple syrup",
    "sugar syrup",
  ],
  fresh: [
    "lime juice",
    "lemon juice",
    "orange juice",
    "grapefruit juice",
    "cucumber",
    "ginger",
  ],
  herbs: ["mint", "basil", "rosemary", "thyme"],
  garnishes: ["cherry", "olive", "twist", "wedge", "wheel"],
  other: ["bitters", "salt", "pepper", "ice", "egg white", "sugar cube"],
};

export const generateShoppingList = (selectedCocktails) => {
  console.log(
    "📦 Generating standardized shopping list for:",
    selectedCocktails?.length,
    "cocktails"
  );

  if (!selectedCocktails || selectedCocktails.length === 0) {
    return [];
  }

  try {
    // Step 1: Extract and normalize all ingredients
    const allIngredients = selectedCocktails.flatMap((cocktail) =>
      cocktail.ingredients.map((ingredient) => ({
        original: ingredient,
        cocktail: cocktail.name,
        normalized: normalizeIngredient(ingredient),
      }))
    );

    // Step 2: Group by ingredient
    const groupedIngredients = groupIngredients(allIngredients);

    // Step 3: Convert to standardized units
    const standardizedList = standardizeQuantities(groupedIngredients);

    // Step 4: Sort by category
    const sortedList = sortShoppingList(standardizedList);

    return sortedList;
  } catch (error) {
    console.error("💥 Error in generateShoppingList:", error);
    return getFallbackList(selectedCocktails);
  }
};

const normalizeIngredient = (ingredient) => {
  const lowerIngredient = ingredient.toLowerCase().trim();

  let quantity = 1;
  let unit = "";
  let name = ingredient;
  let category = "other";

  console.log(`🔍 Normalizing: "${ingredient}"`);

  // First, determine category
  for (const [cat, keywords] of Object.entries(ingredientCategories)) {
    if (keywords.some((keyword) => lowerIngredient.includes(keyword))) {
      category = cat;
      break;
    }
  }

  // Check for natural units
  let useNaturalUnit = false;
  for (const [keyword, naturalData] of Object.entries(naturalUnits)) {
    if (lowerIngredient.includes(keyword)) {
      unit = naturalData.unit;
      useNaturalUnit = true;
      category = naturalData.category; // Override category
      break;
    }
  }

  // Extract measurement if not using natural unit
  if (!useNaturalUnit) {
    for (const [pattern, data] of Object.entries(measurementPatterns)) {
      const regex = new RegExp(`(\\d+(?:\\.\\d+)?)\\s*${pattern}`, "i");
      const match = ingredient.match(regex);

      if (match) {
        quantity = parseFloat(match[1]) * data.conversion; // Convert to ml
        name = ingredient.replace(match[0], "").trim();
        break;
      }
    }

    // Default quantities based on category
    if (quantity === 1 && unit === "") {
      switch (category) {
        case "spirits":
          quantity = 40; // Default 1 unit spirit
          break;
        case "liqueurs":
          quantity = 20; // Default 1 unit liqueur
          break;
        case "mixers":
          quantity = 100; // Default 1 unit mixer
          break;
        case "syrups":
          quantity = 20; // Default 1 unit syrup
          break;
      }
    }
  }

  // Clean up name
  name = name
    .replace(/^of\s+/i, "")
    .replace(/\s+for\s+garnish$/i, "")
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/^,\s+|\s+,$/g, "")
    .trim();

  if (!name) name = "ingredient";

  const result = {
    original: ingredient,
    name: name,
    quantity: quantity,
    unit: unit,
    category: category,
    useNaturalUnit: useNaturalUnit,
  };

  console.log(
    `✅ Normalized: ${result.quantity}ml ${result.name} [${result.category}]`
  );
  return result;
};

const groupIngredients = (ingredients) => {
  const groups = {};

  ingredients.forEach((ingredient) => {
    const key = `${ingredient.normalized.name.toLowerCase()}_${
      ingredient.normalized.category
    }`;

    if (!groups[key]) {
      groups[key] = {
        name: ingredient.normalized.name,
        category: ingredient.normalized.category,
        totalQuantity: 0,
        unit: ingredient.normalized.unit,
        cocktails: new Set([ingredient.cocktail]),
        useNaturalUnit: ingredient.normalized.useNaturalUnit,
      };
    }

    groups[key].totalQuantity += ingredient.normalized.quantity;
    groups[key].cocktails.add(ingredient.cocktail);
  });

  return Object.values(groups);
};

const standardizeQuantities = (groupedIngredients) => {
  return groupedIngredients.map((group) => {
    const standardUnitSize = STANDARD_UNITS[group.category] || 1;
    let unitCount = 0;
    let displayText = "";

    if (group.useNaturalUnit) {
      // For natural units, just count the items
      unitCount = Math.ceil(group.totalQuantity);
      displayText = `${unitCount} ${group.unit}${
        unitCount > 1 && group.unit !== "piece" ? "s" : ""
      }`;
    } else {
      // Convert ml to standardized units
      unitCount = Math.ceil(group.totalQuantity / standardUnitSize);

      switch (group.category) {
        case "spirits":
          displayText = `${unitCount * 40} ml`;
          break;
        case "liqueurs":
          displayText = `${unitCount * 20} ml`;
          break;
        case "mixers":
          displayText = `${unitCount * 100} ml`;
          break;
        case "syrups":
          displayText = `${unitCount * 20} ml`;
          break;
        case "fresh":
          displayText = `${unitCount} dash${unitCount > 1 ? "es" : ""}`;
          break;
        default:
          displayText = `${unitCount} item${unitCount > 1 ? "s" : ""}`;
      }
    }

    return {
      ...group,
      displayQuantity: displayText,
      unitCount: unitCount,
      cocktails: Array.from(group.cocktails),
      priority: calculatePriority(group),
    };
  });
};

const calculatePriority = (ingredient) => {
  const categoryPriority = {
    spirits: 100,
    liqueurs: 90,
    syrups: 80,
    mixers: 70,
    fresh: 60,
    herbs: 55,
    other: 50,
    garnishes: 40,
  };

  return (
    (categoryPriority[ingredient.category] || 50) +
    ingredient.cocktails.length * 5
  );
};

const sortShoppingList = (shoppingList) => {
  const categoryOrder = [
    "spirits",
    "liqueurs",
    "syrups",
    "mixers",
    "fresh",
    "herbs",
    "other",
    "garnishes",
  ];

  return shoppingList.sort((a, b) => {
    const categoryA = categoryOrder.indexOf(a.category);
    const categoryB = categoryOrder.indexOf(b.category);

    if (categoryA !== categoryB) {
      return categoryA - categoryB;
    }

    return b.priority - a.priority;
  });
};

const getFallbackList = (selectedCocktails) => {
  return selectedCocktails.flatMap((cocktail) =>
    cocktail.ingredients.map((ingredient) => ({
      name: ingredient,
      displayQuantity: "1 unit",
      cocktails: [cocktail.name],
      category: "other",
      priority: 50,
    }))
  );
};

export const getCategoryEmoji = (category) => {
  const emojis = {
    spirits: "🥃",
    liqueurs: "🍶",
    mixers: "🥤",
    fresh: "🍋",
    herbs: "🌿",
    garnishes: "✨",
    syrups: "🍯",
    other: "📦",
  };
  return emojis[category] || "📦";
};

// Helper to explain the unit system
export const getUnitSystemExplanation = () => {
  return {
    spirits: "1 unit = 40ml (standard spirit measure)",
    liqueurs: "1 unit = 20ml (standard liqueur measure)",
    mixers: "1 unit = 100ml (standard mixer portion)",
    syrups: "1 unit = 20ml (standard sweetener measure)",
    fresh: "1 unit = 1 dash (approx 10ml of juice)",
    herbs: "1 unit = natural (sprig, leaf, etc.)",
    garnishes: "1 unit = 1 piece",
  };
};
