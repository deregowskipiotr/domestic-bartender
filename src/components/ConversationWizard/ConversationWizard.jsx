
// src/components/ConversationWizard/ConversationWizard.jsx
import { useState } from "react"
import { motion as Motion, AnimatePresence } from "framer-motion"

const questions = [
  {
    id: 1,
    text: "Hey there! What spirits do you have on hand?",
    type: "multi-select",
    options: ["vodka", "gin", "rum", "whiskey", "tequila", "non-alcoholic"],
    key: "spirits"
  },
  {
    id: 2,
    text: "What's your vibe tonight?",
    type: "single",
    options: ["refreshing & light", "strong & bold", "sweet & fruity", "sour & tangy"],
    key: "mood"
  },
  {
    id: 3,
    text: "How adventurous are you feeling?",
    type: "single",
    options: ["keep it simple", "something classic", "surprise me!"],
    key: "difficulty"
  }
]

const ConversationWizard = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState({})

  const handleAnswer = (answer) => {
    const newAnswers = {
      ...answers,
      [questions[currentStep].key]: answer
    }
    
    setAnswers(newAnswers)

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onComplete(newAnswers)
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      {/* Progress Bar */}
      <div className="w-full bg-gray-200 bg-opacity-30 rounded-full h-2 mb-8">
        <Motion.div
          className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
          initial={{ width: 0 }}
          animate={{
            width: `${((currentStep + 1) / questions.length) * 100}%`,
          }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <AnimatePresence mode="wait">
        <Motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className="text-center"
        >
          <div className="mb-2 text-sm text-gray-300">
            Question {currentStep + 1} of {questions.length}
          </div>

          <h2 className="text-2xl font-bold text-white/90 mb-8">
            {questions[currentStep].text}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {questions[currentStep].options.map((option, index) => (
              <Motion.button
                key={option}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAnswer(option)}
                className="p-4 bg-white/50 hover:bg-white/80 rounded-md transition-all duration-500 font-medium "
                transition={{ delay: index * 0.1 }}
              >
                {option}
              </Motion.button>
            ))}
          </div>
        </Motion.div>
      </AnimatePresence>
    </div>
  );
}

export default ConversationWizard
