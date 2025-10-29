// src/components/Favorites/Favorites.jsx
import { motion as Motion } from "framer-motion";
import CocktailCard from "../CocktailResults/CocktailCard";

const Favorites = ({ favorites, onBack, onClearFavorites }) => {
  console.log(
    "❤️ Favorites component rendering:",
    favorites.length,
    "favorites"
  );

  if (favorites.length === 0) {
    return (
      <div className="text-center py-12">
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto"
        >
          <div className="text-6xl mb-4">❤️</div>
          <h2 className="text-2xl font-bold text-white mb-4">
            No favorites yet
          </h2>
          <p className="text-amber-100 mb-6">
            Start adding cocktails to your favorites by clicking the heart icon!
          </p>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-amber-500 text-white rounded-lg font-semibold hover:bg-amber-600 transition-colors"
          >
            Discover Cocktails
          </button>
        </Motion.div>
      </div>
    );
  }

  return (
    <Motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center"
    >
      {/* Header */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-white mb-4">
          ❤️ Your Favorite Drinks
        </h2>
        <p className="text-amber-100 text-lg mb-6">
          You have {favorites.length} favorite cocktail
          {favorites.length !== 1 ? "s" : ""}
        </p>

        <div className="flex gap-4 justify-center">
          <button
            onClick={onBack}
            className="px-6 py-3 bg-white text-purple-900 rounded-lg font-semibold hover:bg-amber-100 transition-colors"
          >
            ← Back to Results
          </button>
          <button
            onClick={onClearFavorites}
            className="px-6 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
          >
            🗑️ Clear All
          </button>
        </div>
      </div>

      {/* Favorite Cocktails Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favorites.map((cocktail, index) => (
          <CocktailCard key={cocktail.id} cocktail={cocktail} index={index} />
        ))}
      </div>
    </Motion.div>
  );
};

export default Favorites;
