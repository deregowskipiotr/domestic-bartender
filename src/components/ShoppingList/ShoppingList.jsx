// src/components/ShoppingList/ShoppingList.jsx
import { motion as Motion } from "framer-motion";
import { useState, useEffect } from "react";
import { generateShoppingList } from "../../utils/shoppingListGenerator";
import { getCategoryEmoji } from "../../utils/shoppingListGenerator";

console.log("🛒 ShoppingList component loaded");

const ShoppingList = ({ selectedCocktails, onClose }) => {
  const [shoppingList, setShoppingList] = useState([]);
  const [checkedItems, setCheckedItems] = useState(new Set());

  console.log(
    "📦 ShoppingList rendered with:",
    selectedCocktails?.length,
    "cocktails"
  );

  useEffect(() => {
    if (selectedCocktails && selectedCocktails.length > 0) {
      console.log("🔄 Generating shopping list...");
      const list = generateShoppingList(selectedCocktails);
      setShoppingList(list);
      console.log("✅ Shopping list generated:", list.length, "items");
    } else {
      console.warn("⚠️ No cocktails selected for shopping list");
      setShoppingList([]);
    }
  }, [selectedCocktails]);

  const toggleItem = (itemId) => {
    console.log("✓ Toggling item:", itemId);
    setCheckedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      console.log("📝 Checked items:", Array.from(newSet));
      return newSet;
    });
  };

  const clearChecked = () => {
    console.log("🗑️ Clearing checked items");
    setCheckedItems(new Set());
  };

  const exportList = () => {
    console.log("📤 Exporting shopping list...");
    const listText = shoppingList
      .map(
        (item) =>
          `${checkedItems.has(item.name) ? "✅" : "☐"} ${
            item.displayQuantity
          } ${item.name}`
      )
      .join("\n");

    const blob = new Blob([listText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cocktail-shopping-list.txt";
    a.click();
    console.log("💾 List exported successfully");
  };

  if (!selectedCocktails || selectedCocktails.length === 0) {
    console.log("🔄 Showing empty state");
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <Motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl p-6 max-w-md w-full mx-4"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            🛒 Shopping List
          </h2>
          <p className="text-gray-600 mb-4">
            No cocktails selected for shopping list.
          </p>
          <button
            onClick={onClose}
            className="w-full py-3 bg-amber-500 text-white rounded-lg font-semibold hover:bg-amber-600"
          >
            Close
          </button>
        </Motion.div>
      </div>
    );
  }

  console.log("🎨 Rendering shopping list with", shoppingList.length, "items");

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] flex flex-col"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-6 text-white flex-shrink-0">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">🛒 Shopping List</h2>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 text-2xl"
            >
              ×
            </button>
          </div>
          <p className="text-green-100 mt-2">
            For {selectedCocktails.length} cocktail
            {selectedCocktails.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Content - Scrollable area */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-4">
            {shoppingList.map((item, index) => (
              <Motion.div
                key={`${item.name}-${index}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`p-4 rounded-lg border-2 transition-all ${
                  checkedItems.has(item.name)
                    ? "bg-green-50 border-green-300 line-through text-gray-500"
                    : "bg-white border-gray-200 hover:border-green-300 shadow-sm"
                }`}
              >
                <div className="flex items-start gap-4">
                  <input
                    type="checkbox"
                    checked={checkedItems.has(item.name)}
                    onChange={() => toggleItem(item.name)}
                    className="w-5 h-5 text-green-500 rounded focus:ring-green-400 mt-1 flex-shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-lg">
                            {getCategoryEmoji(item.category)}
                          </span>
                          <span className="font-semibold text-gray-800 text-lg truncate">
                            {item.name}
                          </span>
                        </div>

                        {item.displayQuantity && (
                          <div className="flex items-center gap-2 mb-2">
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 text-sm rounded-full font-medium">
                              📏 {item.displayQuantity}
                            </span>
                            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                              {item.category}
                            </span>
                          </div>
                        )}
                      </div>

                      {item.displayQuantity && (
                        <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full font-medium whitespace-nowrap flex-shrink-0">
                          {item.displayQuantity}
                        </span>
                      )}
                    </div>

                    {/* Cocktail usage */}
                    <div className="mt-2">
                      <p className="text-xs text-gray-500 mb-1">Used in:</p>
                      <div className="flex flex-wrap gap-1">
                        {item.cocktails.slice(0, 4).map((cocktail) => (
                          <span
                            key={cocktail}
                            className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full border border-purple-200"
                          >
                            {cocktail}
                          </span>
                        ))}
                        {item.cocktails.length > 4 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                            +{item.cocktails.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Motion.div>
            ))}
          </div>
        </div>

        {/* Footer Actions - Always visible */}
        <div className="p-6 border-t border-gray-200 bg-gray-50 flex-shrink-0">
          <div className="flex gap-3">
            <button
              onClick={clearChecked}
              disabled={checkedItems.size === 0}
              className="flex-1 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Clear Checks
            </button>
            <button
              onClick={exportList}
              disabled={shoppingList.length === 0}
              className="flex-1 py-3 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Export List
            </button>
          </div>
        </div>
      </Motion.div>
    </div>
  );
};

export default ShoppingList;
