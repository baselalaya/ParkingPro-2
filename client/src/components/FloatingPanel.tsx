import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, ChevronUp, Smile, Meh, Frown } from "lucide-react";

export default function FloatingPanel() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedMood, setSelectedMood] = useState<'happy' | 'neutral' | 'sad' | null>(null);

  const handleChatbotClick = () => {
    // Placeholder for chatbot functionality
    console.log("Opening AI chatbot...");
  };

  const handleMoodSelect = (mood: 'happy' | 'neutral' | 'sad') => {
    setSelectedMood(mood);
    console.log(`Mood selected: ${mood}`);
    // Here you could send the mood feedback to your analytics
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            className="mb-3 bg-white rounded-3xl border border-gray-200/50 backdrop-blur-md overflow-hidden w-80"
          >
            {/* Panel Header */}
            <div className="px-5 py-4 bg-gradient-to-r from-[var(--parkin-primary-blue)] to-[var(--parkin-accent-blue)] text-white relative">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-base font-bold">How can we help?</h3>
                  <p className="text-xs text-white/80 mt-1">Choose an option below</p>
                </div>
                <button
                  onClick={() => setIsExpanded(false)}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors duration-150"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Panel Content */}
            <div className="p-5 space-y-4">
              {/* AI Chatbot Button */}
              <motion.button
                onClick={handleChatbotClick}
                className="w-full flex items-center p-4 bg-gradient-to-r from-[var(--parkin-bg-green)] to-[var(--parkin-primary-green)]/20 hover:from-[var(--parkin-primary-green)] hover:to-[var(--parkin-primary-green)] rounded-2xl transition-all duration-300 group"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-12 h-12 bg-[var(--parkin-primary-blue)] rounded-2xl flex items-center justify-center mr-4 group-hover:bg-white transition-all duration-300">
                  <MessageCircle className="w-6 h-6 text-white group-hover:text-[var(--parkin-primary-blue)] transition-colors duration-300" />
                </div>
                <div className="text-left flex-1">
                  <div className="text-sm font-bold text-[var(--parkin-primary-blue)] group-hover:text-white transition-colors duration-300">
                    AI Chatbot
                  </div>
                  <div className="text-xs text-gray-600 group-hover:text-white/80 transition-colors duration-300">
                    Get instant help with AI assistance
                  </div>
                </div>
                <div className="w-2 h-2 bg-[var(--parkin-primary-blue)] rounded-full group-hover:bg-white transition-colors duration-300"></div>
              </motion.button>

              {/* Happiness Meter Section */}
              <div className="bg-gray-50 rounded-2xl p-4">
                <h4 className="text-sm font-bold text-[var(--parkin-dark-gray)] mb-3 text-center">
                  How's your experience?
                </h4>
                
                {/* Mood Selector */}
                <div className="flex justify-center space-x-4">
                  <motion.button
                    onClick={() => handleMoodSelect('happy')}
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                      selectedMood === 'happy' 
                        ? 'bg-green-500 text-white scale-110' 
                        : 'bg-white text-green-500 hover:bg-green-50 hover:scale-105'
                    }`}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Smile className="w-6 h-6" />
                  </motion.button>
                  
                  <motion.button
                    onClick={() => handleMoodSelect('neutral')}
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                      selectedMood === 'neutral' 
                        ? 'bg-yellow-500 text-white scale-110' 
                        : 'bg-white text-yellow-500 hover:bg-yellow-50 hover:scale-105'
                    }`}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Meh className="w-6 h-6" />
                  </motion.button>
                  
                  <motion.button
                    onClick={() => handleMoodSelect('sad')}
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                      selectedMood === 'sad' 
                        ? 'bg-red-500 text-white scale-110' 
                        : 'bg-white text-red-500 hover:bg-red-50 hover:scale-105'
                    }`}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Frown className="w-6 h-6" />
                  </motion.button>
                </div>

                {/* Feedback Message */}
                {selectedMood && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 text-center"
                  >
                    <p className="text-xs text-gray-600">
                      {selectedMood === 'happy' && "Great! Thanks for the positive feedback!"}
                      {selectedMood === 'neutral' && "Thanks for the feedback. How can we improve?"}
                      {selectedMood === 'sad' && "Sorry to hear that. We'd love to help make it better!"}
                    </p>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-16 h-16 bg-gradient-to-r from-[var(--parkin-primary-blue)] to-[var(--parkin-accent-blue)] rounded-full flex items-center justify-center text-white transition-all duration-300"
        whileHover={{ 
          scale: 1.1,
          boxShadow: "0 12px 35px rgba(0, 80, 96, 0.3)"
        }}
        whileTap={{ scale: 0.95 }}
        animate={{ 
          rotate: isExpanded ? 180 : 0 
        }}
        transition={{ duration: 0.3 }}
      >
        {isExpanded ? (
          <ChevronUp className="w-7 h-7" />
        ) : (
          <MessageCircle className="w-7 h-7" />
        )}
      </motion.button>
    </div>
  );
}