
/**
 * 🍸 COCKTAIL DATABASE - WINDOWS OPTIMIZED
 * Starting with 12 essential cocktails
 */

export const cocktailDatabase = [
  // VODKA COCKTAILS
  {
    id: 1,
    name: "Moscow Mule",
    baseSpirit: "vodka",
    ingredients: [
      "2oz vodka",
      "0.5oz fresh lime juice",
      "4-6oz ginger beer",
      "Lime wedge for garnish",
      "Ice",
    ],
    tasteProfile: ["refreshing", "spicy", "citrusy"],
    difficulty: "easy",
    instructions: [
      "Fill a copper mug with fresh ice cubes",
      "Pour 2oz of vodka over the ice",
      "Add 0.5oz of freshly squeezed lime juice",
      "Top with 4-6oz of chilled ginger beer",
      "Gently stir to combine the ingredients",
      "Garnish with a fresh lime wedge on the rim",
    ],
    glassware: "copper mug",
    strength: "medium",
  },
  {
    id: 2,
    name: "Cosmopolitan",
    baseSpirit: "vodka",
    ingredients: ["vodka", "triple sec", "cranberry juice", "lime juice"],
    tasteProfile: ["sweet", "tart", "fruity"],
    difficulty: "medium",
    instructions: [
      "Shake all ingredients with ice",
      "Strain into chilled martini glass",
      "Garnish with lime twist",
    ],
    glassware: "martini",
    strength: "medium",
  },

  // GIN COCKTAILS
  {
    id: 3,
    name: "Gin & Tonic",
    baseSpirit: "gin",
    ingredients: ["gin", "tonic water", "lime wedge"],
    tasteProfile: ["refreshing", "bitter", "citrusy"],
    difficulty: "easy",
    instructions: [
      "Fill highball glass with ice",
      "Add 2oz gin",
      "Top with tonic water",
      "Squeeze lime wedge and drop in",
    ],
    glassware: "highball",
    strength: "medium",
  },
  {
    id: 4,
    name: "Negroni",
    baseSpirit: "gin",
    ingredients: ["gin", "campari", "sweet vermouth", "orange peel"],
    tasteProfile: ["bitter", "herbal", "strong"],
    difficulty: "easy",
    instructions: [
      "Add all ingredients to mixing glass with ice",
      "Stir well for 30 seconds",
      "Strain into rocks glass",
      "Garnish with orange peel",
    ],
    glassware: "rocks",
    strength: "strong",
  },

  // RUM COCKTAILS
  {
    id: 5,
    name: "Mojito",
    baseSpirit: "rum",
    ingredients: [
      "2oz white rum",
      "1oz fresh lime juice",
      "2 tsp white sugar",
      "6-8 mint leaves",
      "Soda water",
      "Ice",
    ],
    tasteProfile: ["refreshing", "sweet", "citrusy"],
    difficulty: "medium",
    instructions: [
      "Place mint leaves and 1oz lime juice in a glass",
      "Add 2 teaspoons of white sugar",
      "Gently muddle to release mint oils (don't tear leaves)",
      "Fill the glass ¾ full with crushed ice",
      "Pour 2oz white rum over the ice",
      "Top with soda water and stir gently",
      "Garnish with a mint sprig and lime wheel",
    ],
    glassware: "highball",
    strength: "medium",
  },
  {
    id: 6,
    name: "Daiquiri",
    baseSpirit: "rum",
    ingredients: ["white rum", "lime juice", "simple syrup"],
    tasteProfile: ["sour", "sweet", "refreshing"],
    difficulty: "easy",
    instructions: [
      "Shake all ingredients with ice",
      "Strain into chilled coupe glass",
      "No garnish needed",
    ],
    glassware: "coupe",
    strength: "medium",
  },

  // WHISKEY COCKTAILS
  {
    id: 7,
    name: "Old Fashioned",
    baseSpirit: "whiskey",
    ingredients: ["bourbon", "sugar cube", "bitters", "orange twist"],
    tasteProfile: ["strong", "bitter", "complex"],
    difficulty: "medium",
    instructions: [
      "Muddle sugar cube with bitters",
      "Add bourbon and ice",
      "Stir gently",
      "Garnish with orange twist",
    ],
    glassware: "rocks",
    strength: "strong",
  },
  {
    id: 8,
    name: "Whiskey Sour",
    baseSpirit: "whiskey",
    ingredients: ["bourbon", "lemon juice", "simple syrup", "egg white"],
    tasteProfile: ["sour", "sweet", "creamy"],
    difficulty: "medium",
    instructions: [
      "Dry shake all ingredients without ice",
      "Add ice and shake again",
      "Strain into rocks glass",
      "Garnish with cherry",
    ],
    glassware: "rocks",
    strength: "medium",
  },

  // TEQUILA COCKTAILS
  {
    id: 9,
    name: "Margarita",
    baseSpirit: "tequila",
    ingredients: ["tequila", "triple sec", "lime juice", "salt"],
    tasteProfile: ["sour", "citrusy", "refreshing"],
    difficulty: "easy",
    instructions: [
      "Rim glass with salt",
      "Shake all ingredients with ice",
      "Strain into glass",
      "Garnish with lime wedge",
    ],
    glassware: "margarita",
    strength: "medium",
  },
  {
    id: 10,
    name: "Paloma",
    baseSpirit: "tequila",
    ingredients: ["tequila", "grapefruit soda", "lime juice", "salt"],
    tasteProfile: ["refreshing", "citrusy", "bubbly"],
    difficulty: "easy",
    instructions: [
      "Rim glass with salt",
      "Add tequila and lime juice",
      "Top with grapefruit soda",
      "Stir gently",
    ],
    glassware: "highball",
    strength: "medium",
  },

  // NON-ALCOHOLIC
  {
    id: 11,
    name: "Virgin Mojito",
    baseSpirit: "non-alcoholic",
    ingredients: ["lime", "mint", "sugar", "soda water"],
    tasteProfile: ["refreshing", "sweet", "citrusy"],
    difficulty: "easy",
    instructions: [
      "Muddle mint with lime and sugar",
      "Add ice and soda water",
      "Stir gently",
      "Garnish with mint sprig",
    ],
    glassware: "highball",
    strength: "non-alcoholic",
  },
  {
    id: 12,
    name: "Shirley Temple",
    baseSpirit: "non-alcoholic",
    ingredients: ["ginger ale", "grenadine", "maraschino cherry"],
    tasteProfile: ["sweet", "fruity", "bubbly"],
    difficulty: "easy",
    instructions: [
      "Fill glass with ice",
      "Add ginger ale",
      "Top with grenadine",
      "Garnish with cherry",
    ],
    glassware: "highball",
    strength: "non-alcoholic",
  },
];

// Helper function
export const getCocktailsBySpirit = (spirit) => {
  return cocktailDatabase.filter(cocktail => cocktail.baseSpirit === spirit)
}


