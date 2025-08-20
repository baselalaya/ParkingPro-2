import { motion } from "framer-motion";
import { MessageCircle, Smile, Eye } from "lucide-react";

export default function FloatingPanel() {
  const handleChatbotClick = () => {
    console.log("Opening AI chatbot...");
  };

  const handleFeedbackClick = () => {
    console.log("Opening feedback form...");
  };

  const handleAccessibilityClick = () => {
    console.log("Opening accessibility options...");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3">
      {/* Happiness Meter Button */}
      <motion.button
        onClick={handleFeedbackClick}
        className="w-16 h-16 bg-[var(--parkin-primary-green)] rounded-full flex items-center justify-center text-white transition-all duration-300"
        whileHover={{
          scale: 1.1,
          boxShadow: "0 12px 35px rgba(0, 220, 181, 0.3)",
        }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <img
          src="https://happinessportal.dubai.ae/images/SideIcon.png"
          alt="Happiness Meter"
          className="w-7 h-7"
        />
      </motion.button>

      {/* AI Chatbot Button */}
      <motion.button
        onClick={handleChatbotClick}
        className="w-16 h-16 bg-[var(--parkin-primary-blue)] rounded-full flex items-center justify-center text-white transition-all duration-300"
        whileHover={{
          scale: 1.1,
          boxShadow: "0 12px 35px rgba(0, 80, 96, 0.3)",
        }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <MessageCircle className="w-7 h-7" />
      </motion.button>

      {/* Web Accessibility Button */}
      <motion.button
        onClick={handleAccessibilityClick}
        className="w-16 h-16 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center text-white transition-all duration-300"
        whileHover={{
          scale: 1.1,
          boxShadow: "0 12px 35px rgba(55, 65, 81, 0.3)",
        }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        {/* Web Accessibility Icon - Custom SVG */}
        <svg 
          className="w-7 h-7" 
          viewBox="0 0 24 24" 
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
          <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M12 9v6M9 12h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </motion.button>
    </div>
  );
}
