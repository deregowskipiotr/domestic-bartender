// src/App.jsx - FIXED VERSION
import { useState, useEffect } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import ConversationWizard from "./components/ConversationWizard/ConversationWizard";
import LoadingSpinner from "./components/UI/LoadingSpinner";
import { useCocktailQuiz } from "./hooks/useCocktailQuiz";
import { cocktailDatabase } from "./data/cocktails";
import CocktailResults from "./components/CocktailResults/CocktailResults";
import { useFavorites } from "./hooks/useFavorites";
import Favorites from "./components/Favorites/Favorites";
import { useRandomizer } from "./hooks/useRandomizer";
import Randomizer from "./components/Randomizer/Randomizer";

function App() {
  const {
    userPreferences,
    matchedCocktails,
    isLoading,
    error,
    handleQuizComplete,
    restartQuiz,
  } = useCocktailQuiz(cocktailDatabase);

  const [showFavorites, setShowFavorites] = useState(false);
  const { favorites, clearFavorites } = useFavorites();
  const [showRandomizer, setShowRandomizer] = useState(false);
  const { randomCocktail, getRandomCocktail, clearRandomCocktail } =
    useRandomizer(cocktailDatabase);

  // In your App.jsx, add this debug effect:
  useEffect(() => {
    console.log(
      "🍸 Cocktail data check:",
      matchedCocktails.map((c) => ({
        name: c.name,
        id: c.id,
        hasId: !!c.id,
      }))
    );
  }, [matchedCocktails]);

  return (
    <div
      className="flex items-center justify-center min-h-screen w-full bg-cover bg-fixed bg-center bg-no-repeat"
      style={{
        backgroundImage:
          'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("/images/home-bar.png")',
          width: '100vw'
      }}
    >
      <div className="container mx-auto px-4 py-8 backdrop-blur-sm bg-black/10 w-full md:w-[45%] h-full md:h-[50%]">
        {/*} In your App.jsx header section, replace the favorites button with
        this debug version: */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white/90 mb-4">
            🍸 Bartenday HQ
          </h1>
          <p className="text-xl text-white/70 mb-4">
            Hangover Protocol: Laugh...Mix...Sip...Repeat
          </p>

          {/* Action Buttons */}
          <div className="flex gap-4 justify-center">
            {/* Randomizer Button */}
            <Motion.button
              
              onClick={() => {
                setShowRandomizer(true);
                clearRandomCocktail(); // Start fresh
              }}
              className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-md font-semibold hover:from-purple-600 hover:to-pink-600 transition-colors duration-500 flex items-center gap-2 "
            >
              🎲 Surprise Me!
            </Motion.button>

            {/* Favorites Button */}
            {favorites.length > 0 && !showFavorites && !showRandomizer && (
              <Motion.button
                onClick={() => setShowFavorites(true)}
                className="px-6 py-2 bg-pink-500 text-white rounded-md font-semibold hover:bg-pink-600 transition-colors duration-500 flex items-center gap-2"
              >
                ❤️ Favorites ({favorites.length})
              </Motion.button>
            )}
          </div>
        </header>

        <main className="max-w-full mx-auto">
          {/* RANDOMIZER STATE */}
          <AnimatePresence mode="wait">
            {/* RANDOMIZER STATE */}
            {showRandomizer && (
              <Motion.div
                key="randomizer"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <Randomizer
                  randomCocktail={randomCocktail}
                  onGetRandom={getRandomCocktail}
                  onBack={() => {
                    setShowRandomizer(false);
                    clearRandomCocktail();
                  }}
                />
              </Motion.div>
            )}

            {/* FAVORITES STATE */}
            {showFavorites && !showRandomizer && (
              <Motion.div
                key="favorites"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <Favorites
                  favorites={favorites}
                  onBack={() => setShowFavorites(false)}
                  onClearFavorites={() => {
                    clearFavorites();
                    setShowFavorites(false);
                  }}
                />
              </Motion.div>
            )}

            {/* MAIN APP STATES (only show when not in favorites) */}
            {!showRandomizer && !showFavorites && (
              <Motion.div
                key="main"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <>
                  {/* ERROR STATE */}
                  {error && (
                    <div className="bg-red-500 text-white p-4 rounded-lg mb-6">
                      <p>{error}</p>
                      <button
                        onClick={restartQuiz}
                        className="mt-2 bg-white text-red-500 px-4 py-2 rounded"
                      >
                        Try Again
                      </button>
                    </div>
                  )}

                  {/* LOADING STATE */}
                  {isLoading && <LoadingSpinner />}

                  {/* QUIZ STATE */}
                  {!userPreferences && !isLoading && (
                    <ConversationWizard onComplete={handleQuizComplete} />
                  )}

                  {/* RESULTS STATE */}
                  {userPreferences &&
                    !isLoading &&
                    matchedCocktails.length > 0 && (
                      <CocktailResults
                        preferences={userPreferences}
                        cocktails={matchedCocktails}
                        onRestart={restartQuiz}
                      />
                    )}

                  {/* NO RESULTS STATE */}
                  {userPreferences &&
                    !isLoading &&
                    matchedCocktails.length === 0 && (
                      <div className="text-center text-white">
                        <h2 className="text-2xl font-bold mb-4">
                          No perfect matches found!
                        </h2>
                        <p className="mb-4">
                          But don't worry, let's try something different...
                        </p>
                        <button
                          onClick={restartQuiz}
                          className="bg-amber-500 text-white px-6 py-3 rounded-md font-semibold hover:bg-amber-600"
                        >
                          Start Over
                        </button>
                      </div>
                    )}
                </>
              </Motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default App;
