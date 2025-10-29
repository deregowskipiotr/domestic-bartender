// src/components/Randomizer/Randomizer.jsx
import { motion as Motion } from "framer-motion";
import CocktailCard from "../CocktailResults/CocktailCard";

const Randomizer = ({
  randomCocktail,
  onGetRandom,
  onBack,
  //onAddToFavorites, - TODO
}) => {
  console.log("🎲 Randomizer rendering, cocktail:", randomCocktail?.name);

  return (
    <Motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center"
    >
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-4">🎲 Surprise Me!</h2>
        <p className="text-amber-100 text-lg mb-6">
          Let fate choose your next drink adventure!
        </p>

        <div className="flex gap-4 justify-center mb-8">
          <button
            onClick={onGetRandom}
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-bold text-lg hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            🎯 Spin the Wheel!
          </button>

          <button
            onClick={onBack}
            className="px-6 py-4 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition-colors"
          >
            ← Back
          </button>
        </div>
      </div>

      {/* Random Cocktail Display */}
      {randomCocktail ? (
        <Motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-md mx-auto"
        >
          <div className="mb-6 p-4 bg-yellow-500 bg-opacity-20 rounded-lg border border-yellow-400">
            <p className="text-yellow-100 text-lg font-semibold">
              🎉 Your destiny awaits!
            </p>
          </div>

          <CocktailCard cocktail={randomCocktail} index={0} />

          <div className="mt-6 flex gap-4 justify-center">
            <button
              onClick={onGetRandom}
              className="px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
            >
              🔄 Try Another
            </button>
          </div>
        </Motion.div>
      ) : (
        /* Empty State */
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-md mx-auto py-12"
        >
          <div className="text-8xl mb-6">🎲</div>
          <h3 className="text-2xl font-bold text-white mb-4">
            Ready for a surprise?
          </h3>
          <p className="text-amber-100 mb-6">
            Click the button above to discover a random cocktail from our
            collection!
          </p>
          <div className="text-amber-200 text-sm">
            <p>• Discover new favorites</p>
            <p>• Break out of your routine</p>
            <p>• Adventure in every glass!</p>
          </div>
        </Motion.div>
      )}
    </Motion.div>
  );
};

export default Randomizer;
