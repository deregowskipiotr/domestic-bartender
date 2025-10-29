// src/components/CocktailResults/CocktailResults.jsx - CLEAN VERSION
import { motion as Motion } from "framer-motion";
import CocktailCard from "./CocktailCard";

const CocktailResults = ({ preferences, cocktails, onRestart }) => {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center"
    >
      {/* Header */}
      <Motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-12"
      >
        <h2 className="text-3xl font-bold text-white mb-4">
          🎉 Perfect! Here are your drinks:
        </h2>
        <p className="text-amber-100 text-lg mb-6">
          Based on your preferences, we found {cocktails.length} amazing
          cocktails for you
        </p>

        <Motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRestart}
          className="px-6 py-3 bg-white text-purple-900 rounded-lg font-semibold hover:bg-amber-100 transition-colors shadow-lg"
        >
          🍸 Mix Another Round
        </Motion.button>
      </Motion.div>

      {/* Cocktail Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {cocktails.map((cocktail, index) => (
          <CocktailCard key={cocktail.id} cocktail={cocktail} index={index} />
        ))}
      </div>
    </Motion.div>
  );
};

export default CocktailResults;
