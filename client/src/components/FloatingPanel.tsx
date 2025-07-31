import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, ChevronUp, Smile } from "lucide-react";

export default function FloatingPanel() {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleChatbotClick = () => {
    console.log("Opening AI chatbot...");
  };

  const handleFeedbackClick = () => {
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
            {/* Happiness Meter Button */}
            <motion.button
              onClick={handleFeedbackClick}
              className="w-full flex items-center justify-center p-4 bg-[var(--parkin-bg-green)] hover:bg-[var(--parkin-primary-green)] transition-all duration-300 group border-b border-gray-200/30"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-12 h-12 bg-[var(--parkin-primary-blue)] rounded-xl flex items-center justify-center group-hover:bg-white transition-all duration-300">
                <Smile className="w-6 h-6 text-white group-hover:text-[var(--parkin-primary-blue)] transition-colors duration-300" />
              </div>
            </motion.button>

            {/* AI Chatbot Button */}
            <motion.button
              onClick={handleChatbotClick}
              className="w-full flex items-center justify-center p-4 bg-white hover:bg-[var(--parkin-bg-green)] transition-all duration-300 group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-12 h-12 bg-[var(--parkin-primary-blue)] rounded-xl flex items-center justify-center group-hover:bg-[var(--parkin-primary-green)] transition-all duration-300">
                <MessageCircle className="w-6 h-6 text-white transition-colors duration-300" />
              </div>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-16 h-16 bg-[var(--parkin-primary-blue)] rounded-full flex items-center justify-center text-white transition-all duration-300"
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