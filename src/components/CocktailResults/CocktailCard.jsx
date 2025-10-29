// src/components/CocktailResults/CocktailCard.jsx - COMPACT VERSION
import { motion as Motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import SubstitutionSuggestions from "../UI/SubstitutionSuggestions";
import ShoppingList from "../ShoppingList/ShoppingList";
import { useFavorites } from "../../hooks/useFavorites";

const CocktailCard = ({ cocktail, index }) => {
  const [activeView, setActiveView] = useState("ingredients");
  const [showShoppingList, setShowShoppingList] = useState(false);
  const [selectedForShopping, setSelectedForShopping] = useState([]);
  const { isFavorite, toggleFavorite } = useFavorites();

  const toggleCocktailForShopping = () => {
    console.log("🛒 Toggling cocktail for shopping:", cocktail.name);
    setSelectedForShopping((prev) => {
      const isSelected = prev.some((c) => c.id === cocktail.id);
      if (isSelected) {
        console.log("❌ Removing from shopping list");
        return prev.filter((c) => c.id !== cocktail.id);
      } else {
        console.log("✅ Adding to shopping list");
        return [...prev, cocktail];
      }
    });
  };

  const openShoppingList = () => {
    console.log(
      "📋 Opening shopping list with:",
      selectedForShopping.length,
      "items"
    );
    if (selectedForShopping.length > 0) {
      setShowShoppingList(true);
    } else {
      console.log("⚠️ No items selected for shopping list");
    }
  };

  const getDifficultyEmoji = (difficulty) => {
    const emojis = {
      easy: "🟢",
      medium: "🟡",
      hard: "🔴",
    };
    return emojis[difficulty] || "⚪";
  };

  const getStrengthEmoji = (strength) => {
    const emojis = {
      light: "🍹",
      medium: "🍸",
      strong: "🥃",
      "non-alcoholic": "🫖",
    };
    return emojis[strength] || "🍹";
  };

  return (
    <Motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100 w-full max-w-md" // Reduced width
    >
      {/* Card Header - Compact */}
      <div className="bg-gradient-to-r from-gray-500 to-gray-900 p-4 text-white relative">
        {" "}
        {/* Reduced padding */}
        <h3 className="text-xl font-bold mb-3 truncate">
          {cocktail.name}
        </h3>{" "}
        {/* Smaller font */}
        <div className="flex justify-between items-center text-xs">
          {" "}
          {/* Smaller text and gap */}
          <div className="flex items-center justify-between gap-4 min-w-0">
            <span className="bg-white bg-opacity-20 px-2 py-1 rounded-full capitalize text-xs truncate flex-shrink-0">
              {cocktail.baseSpirit}
            </span>
            <span className="bg-white bg-opacity-20 px-1 py-1 rounded-full flex-shrink-0">
              {getStrengthEmoji(cocktail.strength)}
            </span>
          </div>
          <span className="bg-white bg-opacity-20 px-2 py-1 rounded-full flex items-center gap-1 flex-shrink-0 text-xs">
            {getDifficultyEmoji(cocktail.difficulty)}
            <span className="capitalize truncate">{cocktail.difficulty}</span>
          </span>
          <div className="flex gap-4 items-center flex-shrink-0">
            <span className="text-xs text-white text-opacity-70 whitespace-nowrap">
              🥛 {cocktail.glassware}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(cocktail);
              }}
              className="text-xl transition-transform hover:scale-110 flex-shrink-0" // Smaller icon
              title={
                isFavorite(cocktail.id)
                  ? "Remove from favorites"
                  : "Add to favorites"
              }
            >
              {isFavorite(cocktail.id) ? "❤️" : "🤍"}
            </button>
          </div>
        </div>
      </div>

      {/* Card Body - Compact */}
      <div className="p-4">
        {" "}
        {/* Reduced padding */}
        {/* Taste Profile - Compact */}
        <div className="mb-3">
          {" "}
          {/* Reduced margin */}
          <h4 className="font-semibold text-gray-700 mb-1 text-xs uppercase tracking-wide">
            {" "}
            {/* Smaller text */}
            Flavor Profile
          </h4>
          <div className="flex flex-wrap gap-1">
            {" "}
            {/* Smaller gap */}
            {cocktail.tasteProfile.map((taste) => (
              <span
                key={taste}
                className="px-2 py-1 bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800 rounded-full text-xs font-medium border border-amber-200" // Smaller padding and text
              >
                {taste}
              </span>
            ))}
          </div>
        </div>
        {/* Compatibility Score - Compact */}
        {cocktail.displayScore && (
          <div className="mb-3 p-2 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200">
            {" "}
            {/* Reduced padding and margin */}
            <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-700 text-xs">
                {" "}
                {/* Smaller text */}
                Match Score:
              </span>
              <div className="flex items-center gap-1">
                {" "}
                {/* Smaller gap */}
                <div className="w-16 bg-gray-200 rounded-full h-1.5">
                  {" "}
                  {/* Smaller bar */}
                  <div
                    className="bg-green-500 h-1.5 rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(100, cocktail.displayScore)}%`,
                    }}
                  ></div>
                </div>
                <span className="font-bold text-green-600 text-xs">
                  {" "}
                  {/* Smaller text */}
                  {cocktail.displayScore}%
                </span>
              </div>
            </div>
            <p className="text-gray-600 text-xs mt-0.5">
              {" "}
              {/* Smaller text and margin */}
              Based on your preferences
            </p>
          </div>
        )}
        {/* Toggle Buttons - Compact */}
        <div className="flex gap-1 mb-4">
          {" "}
          {/* Reduced gap and margin */}
          <button
            onClick={() => setActiveView("ingredients")}
            className={`flex-1 py-2 rounded-lg font-semibold transition-all text-sm ${
              activeView === "ingredients"
                ? "bg-blue-500 text-white shadow-md"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            📋 Ingredients
          </button>
          <button
            onClick={() => setActiveView("instructions")}
            className={`flex-1 py-2 rounded-lg font-semibold transition-all text-sm ${
              activeView === "instructions"
                ? "bg-green-500 text-white shadow-md"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            🍳 Instructions
          </button>
        </div>
        {/* Content Area - Compact */}
        <div className="min-h-[120px]">
          {" "}
          {/* Reduced height */}
          <AnimatePresence mode="wait">
            {activeView === "ingredients" && (
              <Motion.div
                key="ingredients"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h4 className="font-semibold text-gray-800 mb-2 text-sm">
                  {" "}
                  {/* Smaller text */}
                  What you'll need:
                </h4>
                <ul className="space-y-1.5">
                  {" "}
                  {/* Reduced spacing */}
                  {cocktail.ingredients.map((ingredient, i) => (
                    <Motion.li
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-2 p-2 bg-blue-50 rounded-lg border border-blue-100 text-sm" // Smaller padding and text
                    >
                      <span className="w-5 h-5 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                        {" "}
                        {/* Smaller circle */}
                        {i + 1}
                      </span>
                      <span className="text-gray-700 font-medium truncate">
                        {ingredient}
                      </span>
                    </Motion.li>
                  ))}
                </ul>
              </Motion.div>
            )}

            {activeView === "instructions" && (
              <Motion.div
                key="instructions"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h4 className="font-semibold text-gray-800 mb-2 text-sm">
                  {" "}
                  {/* Smaller text */}
                  How to make it:
                </h4>
                <ol className="space-y-2">
                  {" "}
                  {/* Reduced spacing */}
                  {cocktail.instructions.map((step, i) => (
                    <Motion.li
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex gap-2 p-2 bg-green-50 rounded-lg border border-green-100 text-sm" // Smaller padding and text
                    >
                      <span className="w-5 h-5 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                        {" "}
                        {/* Smaller circle */}
                        {i + 1}
                      </span>
                      <span className="text-gray-700 leading-relaxed text-sm line-clamp-2">
                        {" "}
                        {/* Smaller text and line clamp */}
                        {step}
                      </span>
                    </Motion.li>
                  ))}
                </ol>

                <Motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-3 p-2 bg-amber-50 border border-amber-200 rounded-lg text-xs" // Smaller padding and text
                >
                  <h5 className="font-semibold text-amber-800 mb-1 flex items-center gap-1">
                    💡 Pro Tip
                  </h5>
                  <p className="text-amber-700">
                    Serve in a chilled {cocktail.glassware} for the best
                    experience!
                  </p>
                </Motion.div>
              </Motion.div>
            )}
          </AnimatePresence>
        </div>
        {/* Shopping List section - Compact */}
        <div className="mt-4 space-y-2">
          {" "}
          {/* Reduced margin and spacing */}
          {/* Add to Shopping List Toggle */}
          <button
            onClick={toggleCocktailForShopping}
            className={`w-full py-2 rounded-lg font-semibold transition-colors flex items-center justify-center gap-1 text-sm ${
              selectedForShopping.some((c) => c.id === cocktail.id)
                ? "bg-green-500 text-white hover:bg-green-600"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {selectedForShopping.some((c) => c.id === cocktail.id)
              ? "✅ Added to List"
              : "🛒 Add to List"}
          </button>
          {/* View Shopping List Button */}
          <button
            onClick={openShoppingList}
            disabled={selectedForShopping.length === 0}
            className="w-full py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1 text-sm transition-colors"
          >
            🛒 View List ({selectedForShopping.length})
          </button>
        </div>
      </div>

      {/* Substitutions - Compact */}
      <div className="mt-2 pt-2 border-t border-gray-200">
        {" "}
        {/* Reduced margin and padding */}
        <SubstitutionSuggestions cocktail={cocktail} />
      </div>

      {/* Shopping List Modal */}
      {showShoppingList && (
        <ShoppingList
          selectedCocktails={selectedForShopping}
          onClose={() => {
            console.log("🔒 Closing shopping list");
            setShowShoppingList(false);
          }}
        />
      )}
    </Motion.div>
  );
};

export default CocktailCard;
