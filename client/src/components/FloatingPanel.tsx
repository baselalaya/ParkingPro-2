import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, MessageSquare, X, ChevronUp } from "lucide-react";

export default function FloatingPanel() {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleChatbotClick = () => {
    // Placeholder for chatbot functionality
    console.log("Opening chatbot...");
  };

  const handleFeedbackClick = () => {
    // Placeholder for feedback functionality
    console.log("Opening feedback form...");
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
            className="mb-3 bg-white rounded-2xl border border-gray-200/50 backdrop-blur-md overflow-hidden"
          >
            {/* Panel Header */}
            <div className="px-4 py-3 bg-gradient-to-r from-[var(--parkin-primary-blue)] to-[var(--parkin-accent-blue)] text-white">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold">Need Help?</h3>
                <button
                  onClick={() => setIsExpanded(false)}
                  className="p-1 hover:bg-white/20 rounded-full transition-colors duration-150"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Panel Content */}
            <div className="p-4 space-y-3">
              {/* Chatbot Button */}
              <motion.button
                onClick={handleChatbotClick}
                className="w-full flex items-center p-3 bg-[var(--parkin-bg-green)] hover:bg-[var(--parkin-primary-green)] rounded-xl transition-all duration-300 group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-10 h-10 bg-[var(--parkin-primary-blue)] rounded-lg flex items-center justify-center mr-3 group-hover:bg-white transition-colors duration-300">
                  <MessageCircle className="w-5 h-5 text-white group-hover:text-[var(--parkin-primary-blue)] transition-colors duration-300" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-bold text-[var(--parkin-primary-blue)] group-hover:text-white transition-colors duration-300">
                    Chat with AI Assistant
                  </div>
                  <div className="text-xs text-gray-600 group-hover:text-white/80 transition-colors duration-300">
                    Get instant help and answers
                  </div>
                </div>
              </motion.button>

              {/* Feedback Button */}
              <motion.button
                onClick={handleFeedbackClick}
                className="w-full flex items-center p-3 bg-gray-50 hover:bg-[var(--parkin-primary-blue)] rounded-xl transition-all duration-300 group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-10 h-10 bg-[var(--parkin-primary-green)] rounded-lg flex items-center justify-center mr-3 group-hover:bg-white transition-colors duration-300">
                  <MessageSquare className="w-5 h-5 text-white group-hover:text-[var(--parkin-primary-blue)] transition-colors duration-300" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-bold text-[var(--parkin-dark-gray)] group-hover:text-white transition-colors duration-300">
                    Send Feedback
                  </div>
                  <div className="text-xs text-gray-600 group-hover:text-white/80 transition-colors duration-300">
                    Share your thoughts with us
                  </div>
                </div>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-14 h-14 bg-gradient-to-r from-[var(--parkin-primary-blue)] to-[var(--parkin-accent-blue)] rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
        whileHover={{ 
          scale: 1.1,
          boxShadow: "0 10px 30px rgba(0, 80, 96, 0.3)"
        }}
        whileTap={{ scale: 0.95 }}
        animate={{ 
          rotate: isExpanded ? 180 : 0 
        }}
        transition={{ duration: 0.3 }}
      >
        {isExpanded ? (
          <ChevronUp className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
      </motion.button>
    </div>
  );
}