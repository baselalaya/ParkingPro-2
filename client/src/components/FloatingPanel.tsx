import { motion } from "framer-motion";
import { MessageCircle, Smile, Eye } from "lucide-react";
import manIcon from "@assets/man.svg";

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
          className="w-9 h-9"
        />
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
        transition={{ duration: 0.3 }}
      >
        <img
          src={manIcon}
          alt="Accessibility"
          className="w-11 h-11"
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
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <MessageCircle className="w-9 h-9" />
      </motion.button>
    </div>
  );
}
