// src/components/UI/SubstitutionSuggestions.jsx
import { motion as Motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { findSubstitutions } from "../../data/ingredientSubstitutions";

const SubstitutionSuggestions = ({ className = "" }) => {
  const [showSubstitutions, setShowSubstitutions] = useState(false);
  const [selectedIngredient, setSelectedIngredient] = useState(null);

  // Simple check for common missing ingredients
  const commonMissingIngredients = [
    "mint",
    "ginger beer",
    "triple sec",
    "vermouth",
    "bitters",
    "egg white",
  ];

  const handleIngredientClick = (ingredient) => {
    setSelectedIngredient(
      ingredient === selectedIngredient ? null : ingredient
    );
  };

  const getSubstitutionInfo = (ingredient) => {
    return findSubstitutions(ingredient);
  };

  return (
    <div className={className}>
      {/* Toggle Button */}
      <Motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setShowSubstitutions(!showSubstitutions)}
        className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-semibold hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg mb-4"
      >
        {showSubstitutions
          ? "🙈 Hide Substitutions"
          : "🔧 Missing Ingredients?"}
      </Motion.button>

      <AnimatePresence>
        {showSubstitutions && (
          <Motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl p-4 border-2 border-green-200 shadow-lg"
          >
            <h4 className="font-bold text-gray-800 mb-3 text-lg flex items-center gap-2">
              🍋 Ingredient Substitutions
            </h4>
            <p className="text-gray-600 text-sm mb-4">
              Don't have everything? Try these alternatives:
            </p>

            <div className="space-y-3">
              {commonMissingIngredients.map((ingredient) => {
                const subInfo = getSubstitutionInfo(ingredient);

                return (
                  <Motion.div
                    key={ingredient}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className={`p-3 rounded-lg border cursor-pointer transition-all ${
                      selectedIngredient === ingredient
                        ? "bg-green-50 border-green-300 shadow-md"
                        : "bg-gray-50 border-gray-200 hover:bg-green-50 hover:border-green-200"
                    }`}
                    onClick={() => handleIngredientClick(ingredient)}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-gray-700 capitalize">
                        {ingredient}
                      </span>
                      <span className="text-sm text-gray-500">
                        {selectedIngredient === ingredient ? "▲" : "▼"}
                      </span>
                    </div>

                    <AnimatePresence>
                      {selectedIngredient === ingredient && (
                        <Motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="mt-2 pt-2 border-t border-green-100"
                        >
                          <p className="text-sm text-gray-600 mb-2">
                            <strong>Why:</strong> {subInfo.reason}
                          </p>

                          <div className="mb-2">
                            <strong className="text-sm text-gray-700">
                              Try:
                            </strong>
                            <div className="flex flex-wrap gap-2 mt-1">
                              {subInfo.substitutes.map((sub, index) => (
                                <span
                                  key={index}
                                  className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium border border-green-200"
                                >
                                  {sub}
                                </span>
                              ))}
                            </div>
                          </div>

                          {subInfo.notes && (
                            <p className="text-xs text-amber-700 bg-amber-50 p-2 rounded border border-amber-200">
                              💡 <strong>Note:</strong> {subInfo.notes}
                            </p>
                          )}
                        </Motion.div>
                      )}
                    </AnimatePresence>
                  </Motion.div>
                );
              })}
            </div>

            {/* General Tips */}
            <Motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg"
            >
              <h5 className="font-semibold text-blue-800 mb-1 flex items-center gap-2 text-sm">
                🎯 General Substitution Tips
              </h5>
              <ul className="text-blue-700 text-xs space-y-1">
                <li>
                  • Start with 3/4 amount of substitute and adjust to taste
                </li>
                <li>
                  • Consider the flavor profile - sweet, sour, bitter, herbal
                </li>
                <li>• When in doubt, simple syrup can balance most drinks</li>
                <li>• Fresh is usually better than bottled/canned</li>
              </ul>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SubstitutionSuggestions;
