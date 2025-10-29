// src/components/UI/LoadingSpinner.jsx - ENHANCED
import { motion as Motion } from "framer-motion";

const LoadingSpinner = ({ message = "Mixing your perfect drinks..." }) => {
  return (
    <Motion.div
      className="text-center py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Animated cocktail shaker with multiple elements */}
      <div className="relative inline-block mb-6">
        <Motion.div
          animate={{
            rotate: [0, -5, 5, -5, 0],
            y: [0, -8, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-6xl"
        >
          🍸
        </Motion.div>

        {/* Floating bubbles */}
        {[0, 1, 2].map((index) => (
          <Motion.div
            key={index}
            animate={{
              y: [0, -20, 0],
              opacity: [0, 1, 0],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: index * 0.5,
              ease: "easeOut",
            }}
            className="absolute text-white text-opacity-60"
            style={{
              left: `${20 + index * 30}%`,
              bottom: "10%",
            }}
          >
            ○
          </Motion.div>
        ))}
      </div>

      <Motion.h3
        className="text-2xl font-bold text-white mb-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {message}
      </Motion.h3>

      {/* Animated progress dots */}
      <div className="flex justify-center gap-2">
        {[0, 1, 2].map((index) => (
          <Motion.div
            key={index}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: index * 0.2,
            }}
            className="w-3 h-3 bg-amber-400 rounded-full"
          />
        ))}
      </div>

      {/* Subtle tip */}
      <Motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-amber-200 text-sm mt-4"
      >
        Good drinks take time...
      </Motion.p>
    </Motion.div>
  );
};

export default LoadingSpinner;
