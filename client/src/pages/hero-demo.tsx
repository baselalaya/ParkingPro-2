import { motion } from "framer-motion";
import { ChevronDown, MousePointer2 } from "lucide-react";
import Header from "@/components/Header";
import { useState, useEffect } from "react";
import subscriptionBg from "@assets/image_1753949894163.png";

// Full Parking Widget Component
const ParkingWidget = () => {
  const [activeTab, setActiveTab] = useState("pay-parking");
  const [selectedZone, setSelectedZone] = useState("");
  const [duration, setDuration] = useState("");
  const [selectedSearchBy, setSelectedSearchBy] = useState("plate-details");

  const zoneOptions = [
    { value: "A01", label: "Zone A01 - Downtown" },
    { value: "B02", label: "Zone B02 - Business Bay" },
    { value: "C03", label: "Zone C03 - Marina" },
    { value: "D04", label: "Zone D04 - Jumeirah" }
  ];

  const durationOptions = [
    { value: "1h", label: "1 Hour", price: "AED 5" },
    { value: "2h", label: "2 Hours", price: "AED 9" },
    { value: "4h", label: "4 Hours", price: "AED 16" },
    { value: "8h", label: "8 Hours", price: "AED 25" }
  ];

  const searchByOptions = [
    { value: "plate-details", label: "Plate Details" },
    { value: "license-number", label: "License Number" },
    { value: "traffic-code", label: "Traffic Code Number" },
    { value: "fine-number", label: "Fine Number" }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "pay-parking":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] dark:text-gray-300 mb-2">
                  Zone Code
                </label>
                <motion.select
                  value={selectedZone}
                  onChange={(e) => setSelectedZone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)]/20 focus:border-[var(--parkin-primary-blue)] transition-all duration-200"
                  whileFocus={{ scale: 1.02 }}
                >
                  <option value="">Select Zone</option>
                  {zoneOptions.map((zone) => (
                    <option key={zone.value} value={zone.value}>
                      {zone.label}
                    </option>
                  ))}
                </motion.select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] dark:text-gray-300 mb-2">
                  Duration
                </label>
                <motion.select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)]/20 focus:border-[var(--parkin-primary-blue)] transition-all duration-200"
                  whileFocus={{ scale: 1.02 }}
                >
                  <option value="">Select Duration</option>
                  {durationOptions.map((dur) => (
                    <option key={dur.value} value={dur.value}>
                      {dur.label} - {dur.price}
                    </option>
                  ))}
                </motion.select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] dark:text-gray-300 mb-2">
                Vehicle Plate Number
              </label>
              <motion.input
                type="text"
                placeholder="Enter plate number"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)]/20 focus:border-[var(--parkin-primary-blue)] transition-all duration-200"
                whileFocus={{ scale: 1.02 }}
              />
            </div>

            <div className="flex gap-3">
              <motion.button
                className="flex-1 px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm shadow-sm"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                Pay Now
              </motion.button>
              <motion.button
                className="px-8 py-3 bg-[var(--parkin-secondary-teal)] text-white rounded-full font-bold text-sm shadow-sm"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 220, 181, 0.25)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                Now
              </motion.button>
            </div>
          </div>
        );

      case "pay-later":
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] dark:text-gray-300 mb-2">
                Vehicle Plate Number
              </label>
              <motion.input
                type="text"
                placeholder="Enter plate number"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)]/20 focus:border-[var(--parkin-primary-blue)] transition-all duration-200"
                whileFocus={{ scale: 1.02 }}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] dark:text-gray-300 mb-2">
                Mobile Number
              </label>
              <motion.input
                type="tel"
                placeholder="Enter mobile number"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)]/20 focus:border-[var(--parkin-primary-blue)] transition-all duration-200"
                whileFocus={{ scale: 1.02 }}
              />
            </div>

            <motion.button
              className="w-full px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm shadow-sm"
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
              }}
              whileTap={{ scale: 0.98 }}
            >
              Schedule Payment
            </motion.button>
          </div>
        );

      case "pay-fines":
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] dark:text-gray-300 mb-2">
                Search By
              </label>
              <motion.select
                value={selectedSearchBy}
                onChange={(e) => setSelectedSearchBy(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)]/20 focus:border-[var(--parkin-primary-blue)] transition-all duration-200"
                whileFocus={{ scale: 1.02 }}
              >
                {searchByOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </motion.select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] dark:text-gray-300 mb-2">
                {searchByOptions.find(opt => opt.value === selectedSearchBy)?.label}
              </label>
              <motion.input
                type="text"
                placeholder={`Enter ${searchByOptions.find(opt => opt.value === selectedSearchBy)?.label.toLowerCase()}`}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)]/20 focus:border-[var(--parkin-primary-blue)] transition-all duration-200"
                whileFocus={{ scale: 1.02 }}
              />
            </div>

            <motion.button
              className="w-full px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm shadow-sm"
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
              }}
              whileTap={{ scale: 0.98 }}
            >
              Search Fines
            </motion.button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <motion.div
      className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      whileHover={{ y: -3, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.2)" }}
    >
      {/* Tab Navigation - Matching Login Page Style */}
      <div className="mb-8">
        <div className="bg-[#005060] rounded-full p-1 flex">
          {[
            { id: "pay-parking", label: "Pay for Parking" },
            { id: "pay-later", label: "Pay Later" },
            { id: "pay-fines", label: "Pay Fines" }
          ].map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-3 px-4 text-sm font-bold rounded-full transition-all duration-300 text-center ${
                activeTab === tab.id
                  ? 'bg-white text-[#005060] shadow-sm'
                  : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {tab.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {renderTabContent()}
    </motion.div>
  );
};

// Scroll Indicator Component
const ScrollIndicator = () => {
  const scrollToNextSection = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer group"
      onClick={scrollToNextSection}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1 }}
    >
      <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 mb-2 group-hover:bg-white/30 transition-all duration-300">
        <MousePointer2 className="w-6 h-6 text-white" />
      </div>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="w-5 h-5 text-white/80" />
      </motion.div>
      <span className="text-white/70 text-sm mt-2 group-hover:text-white transition-colors duration-300">
        Scroll Down
      </span>
    </motion.div>
  );
};

export default function HeroDemo() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <Header />
      
      {/* Hero Section with Horizontal Split */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background with Pattern */}
        <div className="absolute inset-0">
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900"></div>
          
          {/* Parking Pattern Overlay */}
          <div className="absolute inset-0 opacity-10">
            <svg width="100%" height="100%" className="w-full h-full">
              <defs>
                <pattern id="parking-grid" x="0" y="0" width="120" height="60" patternUnits="userSpaceOnUse">
                  <rect x="10" y="10" width="100" height="40" fill="none" stroke="white" strokeWidth="2" rx="5"/>
                  <rect x="20" y="20" width="80" height="20" fill="white" opacity="0.3" rx="3"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#parking-grid)"/>
            </svg>
          </div>
          
          {/* Main Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--parkin-primary-blue)]/95 via-[var(--parkin-primary-blue)]/85 to-[var(--parkin-primary-blue)]/75"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-5rem)]">
            {/* Left Column - Content */}
            <motion.div
              className="text-white space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h1 
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Smart Parking
                <br />
                <span className="text-[var(--parkin-secondary-teal)]">Made Simple</span>
              </motion.h1>
              
              <motion.p 
                className="text-xl lg:text-2xl text-white/90 max-w-2xl leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Experience the future of urban mobility with Dubai's most advanced parking solution. Pay, reserve, and manage your parking seamlessly.
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <motion.button
                  className="px-8 py-3 bg-[var(--parkin-secondary-teal)] text-[var(--parkin-primary-blue)] rounded-full font-bold text-sm shadow-sm"
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 8px 25px rgba(0, 220, 181, 0.25)"
                  }}
                  whileTap={{ 
                    scale: 0.98,
                    boxShadow: "0 4px 15px rgba(0, 220, 181, 0.15)"
                  }}
                >
                  <motion.div 
                    className="flex items-center justify-center space-x-2"
                    whileHover={{ x: 2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span>Download App</span>
                  </motion.div>
                </motion.button>
                <motion.button
                  className="px-8 py-3 bg-transparent text-white rounded-full font-bold text-sm border-2 border-white shadow-sm"
                  whileHover={{ 
                    scale: 1.02,
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    boxShadow: "0 8px 25px rgba(255, 255, 255, 0.15)"
                  }}
                  whileTap={{ 
                    scale: 0.98,
                    boxShadow: "0 4px 15px rgba(255, 255, 255, 0.1)"
                  }}
                >
                  <motion.div 
                    className="flex items-center justify-center space-x-2"
                    whileHover={{ x: 2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span>Learn More</span>
                  </motion.div>
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Right Column - Full Parking Widget */}
            <motion.div
              className="flex justify-center lg:justify-end"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="w-full max-w-lg">
                <ParkingWidget />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <ScrollIndicator />
      </section>

      {/* Demo Info Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 dark:text-white mb-6">
              Hero Section Demo - Horizontal Split Layout
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              This demonstrates an alternative hero section layout with horizontal split design. 
              The left side contains marketing content while the right side features the full parking widget 
              with complete functionality and pill-style tab navigation.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <motion.div 
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700 text-center"
                whileHover={{ y: -3, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.2)" }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <motion.div 
                  className="w-16 h-16 bg-[var(--parkin-bg-green)] rounded-full flex items-center justify-center mx-auto mb-4"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <div className="w-8 h-8 bg-[var(--parkin-primary-blue)] rounded-full"></div>
                </motion.div>
                <h3 className="font-semibold text-gray-800 dark:text-white mb-2">Split Layout</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">Content and widget side by side for balanced presentation</p>
              </motion.div>
              
              <motion.div 
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700 text-center"
                whileHover={{ y: -3, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.2)" }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <motion.div 
                  className="w-16 h-16 bg-[var(--parkin-bg-green)] rounded-full flex items-center justify-center mx-auto mb-4"
                  whileHover={{ scale: 1.1, rotate: -5 }}
                >
                  <div className="w-8 h-8 bg-[var(--parkin-secondary-teal)] rounded-full"></div>
                </motion.div>
                <h3 className="font-semibold text-gray-800 dark:text-white mb-2">Full Widget</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">Complete parking widget with all functionality visible</p>
              </motion.div>
              
              <motion.div 
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700 text-center"
                whileHover={{ y: -3, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.2)" }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <motion.div 
                  className="w-16 h-16 bg-[var(--parkin-bg-green)] rounded-full flex items-center justify-center mx-auto mb-4"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <div className="w-8 h-8 bg-[var(--parkin-primary-blue)] rounded-full"></div>
                </motion.div>
                <h3 className="font-semibold text-gray-800 dark:text-white mb-2">Same Features</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">All original functionality maintained with enhanced UX</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}