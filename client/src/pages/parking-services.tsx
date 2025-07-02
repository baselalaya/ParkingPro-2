import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Car, MapPin, Clock, ChevronDown, Search, Receipt, Shield, Timer, Check } from 'lucide-react';

export default function ParkingServices() {
  const [activeService, setActiveService] = useState('parking');
  const [selectedZone, setSelectedZone] = useState('');
  const [selectedDuration, setSelectedDuration] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('UAE');
  const [selectedCategory, setSelectedCategory] = useState('Private');
  const [plateNumber, setPlateNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const services = [
    { id: 'parking', label: 'Pay for Parking', icon: Car },
    { id: 'later', label: 'Pay Later', icon: Search },
    { id: 'fines', label: 'Pay Fines', icon: Receipt }
  ];

  const durations = ['30 minutes', '1 hour', '2 hours', '4 hours', '8 hours'];
  const countries = ['UAE', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Bahrain', 'Oman'];
  const categories = ['Private', 'Commercial', 'Government', 'Diplomatic'];

  const handleSubmit = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 2000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  const renderContent = () => {
    switch (activeService) {
      case 'parking':
        return (
          <div className="space-y-6">
            {/* Parking Zone */}
            <motion.div variants={itemVariants}>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
                Parking Zone
              </label>
              <div className="relative">
                <motion.input
                  type="text"
                  placeholder="Enter Your Zone Code"
                  value={selectedZone}
                  onChange={(e) => setSelectedZone(e.target.value)}
                  className="w-full px-5 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-0 focus:border-primary-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-lg shadow-sm transition-all duration-300"
                  whileFocus={{ scale: 1.02, borderColor: "#00DAB2" }}
                  transition={{ duration: 0.2 }}
                />
                <motion.div
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 rounded-xl bg-primary-400/10"
                  whileHover={{ scale: 1.1, rotate: 15 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <MapPin size={20} className="text-primary-400" />
                </motion.div>
              </div>
            </motion.div>

            {/* Duration */}
            <motion.div variants={itemVariants}>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
                Duration
              </label>
              <div className="flex space-x-4">
                <div className="flex-1">
                  <select
                    value={selectedDuration}
                    onChange={(e) => setSelectedDuration(e.target.value)}
                    className="w-full px-5 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-0 focus:border-primary-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-lg appearance-none shadow-sm transition-all duration-300"
                  >
                    <option value="">Select duration</option>
                    {durations.map((duration) => (
                      <option key={duration} value={duration}>
                        {duration}
                      </option>
                    ))}
                  </select>
                </div>
                <motion.button
                  className="px-6 py-4 bg-white dark:bg-gray-600 border-2 border-gray-200 dark:border-gray-600 rounded-2xl flex items-center space-x-2 text-primary-400 shadow-sm font-medium"
                  whileHover={{ 
                    scale: 1.05,
                    backgroundColor: "#F7F8F9",
                    borderColor: "#00ADB5",
                    boxShadow: "0 8px 25px rgba(0, 80, 96, 0.15)"
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Clock size={18} />
                  <span className="text-sm">Now</span>
                  <ChevronDown size={16} />
                </motion.button>
              </div>
            </motion.div>

            {/* Total */}
            <motion.div
              className="bg-white dark:bg-gray-600 rounded-2xl p-6 border-2 border-gray-100 dark:border-gray-500 shadow-inner"
              variants={itemVariants}
            >
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Total Amount
                  </span>
                  <div className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                    Parking Fee
                  </div>
                </div>
                <motion.div
                  className="text-right"
                  animate={{
                    scale: selectedDuration ? [1, 1.1, 1] : 1
                  }}
                  transition={{ duration: 0.4 }}
                >
                  <motion.span
                    className="text-3xl font-black text-primary-400"
                    animate={{
                      color: selectedDuration ? "#00ADB5" : "#9CA3AF"
                    }}
                  >
                    AED {selectedDuration ? '15' : '--'}
                  </motion.span>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {selectedDuration ? `for ${selectedDuration}` : 'Select duration'}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        );

      case 'later':
        return (
          <div className="space-y-6">
            {/* Tab Headers */}
            <div className="border-b border-gray-200 dark:border-gray-600">
              <div className="flex space-x-8">
                {['Plate Details', 'License Number', 'Traffic Code Number', 'Fine Number'].map((tab, index) => (
                  <motion.button
                    key={tab}
                    className={`py-3 px-1 border-b-2 font-medium text-sm ${
                      index === 0 
                        ? 'border-primary-400 text-primary-400' 
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 0 }}
                  >
                    {tab}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Country/Emirate
                </label>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  {countries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Plate Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </motion.div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Plate Code
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                  <option>Select</option>
                </select>
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Plate Number
                </label>
                <motion.input
                  type="text"
                  placeholder="Enter plate number"
                  value={plateNumber}
                  onChange={(e) => setPlateNumber(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  whileFocus={{ scale: 1.02 }}
                />
              </motion.div>
            </div>
          </div>
        );

      case 'fines':
        return (
          <div className="space-y-6">
            {/* Tab Headers */}
            <div className="border-b border-gray-200 dark:border-gray-600">
              <div className="flex space-x-8">
                {['Plate Details', 'License Number', 'Traffic Code Number', 'Fine Number'].map((tab, index) => (
                  <motion.button
                    key={tab}
                    className={`py-3 px-1 border-b-2 font-medium text-sm ${
                      index === 0 
                        ? 'border-primary-400 text-primary-400' 
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 0 }}
                  >
                    {tab}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Country/Emirate
                </label>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  {countries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Plate Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </motion.div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Plate Code
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                  <option>Select</option>
                </select>
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Fine Number
                </label>
                <motion.input
                  type="text"
                  placeholder="Enter fine number"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  whileFocus={{ scale: 1.02 }}
                />
              </motion.div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <motion.div
        className="relative bg-primary-400 text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/80 to-secondary-400/80" />
        <div className="relative max-w-7xl mx-auto px-4 py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Smart Parking Services
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Experience seamless parking management with our comprehensive digital platform. 
              Pay for parking, manage fines, and track your parking history - all in one place.
            </p>
          </motion.div>
        </div>
      </motion.div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Service Tabs */}
          <div className="p-8 pb-6">
            <motion.div
              variants={itemVariants}
            >
              <div className="bg-primary-400 rounded-full p-1 flex">
                {services.map((service) => (
                  <motion.button
                    key={service.id}
                    className={`flex-1 px-4 py-3 rounded-full text-sm transition-all duration-300 ${
                      activeService === service.id
                        ? 'bg-white text-primary-400 shadow-md font-bold'
                        : 'text-white/80 hover:text-white font-medium'
                    }`}
                    onClick={() => setActiveService(service.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    layout
                  >
                    <motion.div
                      className="flex items-center justify-center"
                      animate={{
                        scale: activeService === service.id ? 1.05 : 1
                      }}
                    >
                      <span>{service.label}</span>
                    </motion.div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Form Content */}
          <div className="px-8 pb-8">
            <div className="space-y-6">
              {/* Content Section */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-6 border border-gray-200 dark:border-gray-600 relative">
                {/* Loading Overlay */}
                <AnimatePresence>
                  {isProcessing && (
                    <motion.div
                      className="absolute inset-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl flex items-center justify-center z-10"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="text-center">
                        {/* Service-specific loading content */}
                        {activeService === 'parking' && (
                          <>
                            <motion.h3 
                              className="text-lg font-bold text-gray-900 dark:text-white mb-2"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.1 }}
                            >
                              Activating Parking Session
                            </motion.h3>
                            <motion.p 
                              className="text-sm text-gray-600 dark:text-gray-400 mb-6"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.2 }}
                            >
                              Connecting to parking zone system...
                            </motion.p>
                            {/* Parking Meter Animation */}
                            <div className="flex justify-center space-x-1 mb-4">
                              {[0, 1, 2, 3, 4].map((i) => (
                                <motion.div
                                  key={i}
                                  className="w-2 h-8 bg-gray-300 dark:bg-gray-600 rounded-sm"
                                  animate={{
                                    backgroundColor: i <= 2 ? "#00ADB5" : "#E5E7EB",
                                    height: [32, 24, 32]
                                  }}
                                  transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                    delay: i * 0.3,
                                    ease: "easeInOut"
                                  }}
                                />
                              ))}
                            </div>
                          </>
                        )}

                        {activeService === 'later' && (
                          <>
                            <motion.h3 
                              className="text-lg font-bold text-gray-900 dark:text-white mb-2"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.1 }}
                            >
                              Searching Records
                            </motion.h3>
                            <motion.p 
                              className="text-sm text-gray-600 dark:text-gray-400 mb-6"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.2 }}
                            >
                              Looking up your vehicle information...
                            </motion.p>
                            {/* Search Animation */}
                            <div className="relative w-20 h-20 mx-auto mb-4">
                              <motion.div
                                className="absolute inset-0 border-2 border-primary-400 rounded-full"
                                animate={{
                                  scale: [1, 1.2, 1],
                                  opacity: [0.3, 0.8, 0.3]
                                }}
                                transition={{
                                  duration: 2,
                                  repeat: Infinity,
                                  ease: "easeInOut"
                                }}
                              />
                              <motion.div
                                className="absolute inset-2 border border-primary-400 rounded-full"
                                animate={{
                                  scale: [1, 1.1, 1],
                                  opacity: [0.5, 1, 0.5]
                                }}
                                transition={{
                                  duration: 2,
                                  repeat: Infinity,
                                  delay: 0.5,
                                  ease: "easeInOut"
                                }}
                              />
                              <Search size={20} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-primary-400" />
                            </div>
                          </>
                        )}

                        {activeService === 'fines' && (
                          <>
                            <motion.h3 
                              className="text-lg font-bold text-gray-900 dark:text-white mb-2"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.1 }}
                            >
                              Processing Payment
                            </motion.h3>
                            <motion.p 
                              className="text-sm text-gray-600 dark:text-gray-400 mb-6"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.2 }}
                            >
                              Securing your fine payment...
                            </motion.p>
                            {/* Payment Progress Animation */}
                            <div className="flex justify-center space-x-3 mb-4">
                              <motion.div
                                className="w-8 h-8 border-2 border-primary-400 rounded-full flex items-center justify-center"
                                animate={{
                                  borderColor: ["#00ADB5", "#00DAB2", "#00ADB5"],
                                  scale: [1, 1.1, 1]
                                }}
                                transition={{
                                  duration: 1.5,
                                  repeat: Infinity,
                                  ease: "easeInOut"
                                }}
                              >
                                <Receipt size={16} className="text-primary-400" />
                              </motion.div>
                              <motion.div
                                className="flex items-center space-x-1"
                                animate={{
                                  opacity: [0.3, 1, 0.3]
                                }}
                                transition={{
                                  duration: 1.5,
                                  repeat: Infinity
                                }}
                              >
                                {[0, 1, 2].map((i) => (
                                  <motion.div
                                    key={i}
                                    className="w-1 h-1 bg-primary-400 rounded-full"
                                    animate={{
                                      scale: [1, 1.5, 1],
                                      opacity: [0.5, 1, 0.5]
                                    }}
                                    transition={{
                                      duration: 1,
                                      repeat: Infinity,
                                      delay: i * 0.2
                                    }}
                                  />
                                ))}
                              </motion.div>
                              <motion.div
                                className="w-8 h-8 border-2 border-gray-300 dark:border-gray-600 rounded-full flex items-center justify-center"
                                animate={{
                                  borderColor: ["#E5E7EB", "#00ADB5", "#E5E7EB"],
                                  scale: [1, 1.05, 1]
                                }}
                                transition={{
                                  duration: 1.5,
                                  repeat: Infinity,
                                  delay: 0.7,
                                  ease: "easeInOut"
                                }}
                              >
                                <Check size={16} className="text-gray-400" />
                              </motion.div>
                            </div>
                          </>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Form Content with dimmed effect when processing */}
                <motion.div
                  animate={{
                    opacity: isProcessing ? 0.3 : 1,
                    scale: isProcessing ? 0.95 : 1
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {renderContent()}
                </motion.div>
              </div>

              {/* Action Button */}
              <motion.button
                variants={itemVariants}
                className={`w-full font-bold py-4 px-6 rounded-2xl transition-all duration-300 shadow-lg ${
                  isProcessing 
                    ? 'bg-gray-300 dark:bg-gray-600 cursor-not-allowed text-gray-500 dark:text-gray-400' 
                    : 'bg-primary-400 hover:bg-primary-500 text-white hover:shadow-xl transform hover:scale-105'
                }`}
                whileHover={!isProcessing ? { scale: 1.02 } : {}}
                whileTap={!isProcessing ? { scale: 0.98 } : {}}
                onClick={handleSubmit}
                disabled={isProcessing}
                animate={{
                  scale: isProcessing ? 0.95 : 1,
                  opacity: isProcessing ? 0.7 : 1
                }}
              >
                <motion.div 
                  className="flex items-center justify-center space-x-2"
                  whileHover={!isProcessing ? { x: 2 } : {}}
                  transition={{ duration: 0.2 }}
                >
                  {isProcessing ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Timer size={20} />
                      </motion.div>
                      <span>Processing...</span>
                    </>
                  ) : (
                    <span>
                      {activeService === 'parking' ? 'Continue' : 
                       activeService === 'later' ? 'Search' : 'Continue'}
                    </span>
                  )}
                </motion.div>
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Success Message */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              className="fixed top-4 right-4 bg-secondary-400 text-white px-6 py-4 rounded-lg shadow-lg flex items-center space-x-2 z-50"
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 300 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <Shield size={20} />
              <span className="font-medium">
                {activeService === 'parking' ? 'Parking session started!' :
                 activeService === 'later' ? 'Search completed!' : 'Fine payment processed!'}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}