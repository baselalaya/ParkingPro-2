import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, MapPin, Clock, CreditCard, AlertCircle, Search, Car, Receipt, Shield, ChevronDown, Timer, DollarSign } from 'lucide-react';

export default function ParkingServices() {
  const [activeService, setActiveService] = useState('parking');
  const [selectedZone, setSelectedZone] = useState('');
  const [selectedDuration, setSelectedDuration] = useState('');
  const [plateNumber, setPlateNumber] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('Dubai');
  const [selectedCategory, setSelectedCategory] = useState('Private');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const services = [
    { id: 'parking', label: 'Pay for Parking', icon: Car },
    { id: 'later', label: 'Pay Later', icon: Clock },
    { id: 'fines', label: 'Pay Fines', icon: Receipt }
  ];

  const zones = ['Zone A', 'Zone B', 'Zone C', 'Zone D'];
  const durations = ['30 minutes', '1 hour', '2 hours', '4 hours', '8 hours'];
  const countries = ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman'];
  const categories = ['Private', 'Commercial', 'Government'];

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <motion.div
        className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <Link href="/micro-animations">
              <motion.button
                className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
                whileHover={{ scale: 1.05, backgroundColor: "#F3F4F6" }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowLeft size={20} />
              </motion.button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Parking Services Demo
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Interactive components with micro-animations
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Service Tabs */}
          <motion.div
            className="p-6 pb-0"
            variants={itemVariants}
          >
            <div className="bg-primary-400 rounded-full p-1 flex">
              {services.map((service) => (
                <motion.button
                  key={service.id}
                  className={`flex-1 px-4 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeService === service.id
                      ? 'bg-white text-primary-400 shadow-md'
                      : 'text-white/80 hover:text-white'
                  }`}
                  onClick={() => setActiveService(service.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  layout
                >
                  <motion.div
                    className="flex items-center justify-center space-x-2"
                    animate={{
                      scale: activeService === service.id ? 1.05 : 1
                    }}
                  >
                    <service.icon size={16} />
                    <span>{service.label}</span>
                  </motion.div>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Form Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService}
              className="p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeService === 'parking' && (
                <div className="space-y-6">
                  {/* Parking Zone */}
                  <motion.div variants={itemVariants}>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Parking Zone
                    </label>
                    <div className="relative">
                      <motion.input
                        type="text"
                        placeholder="Enter Your Zone Code"
                        value={selectedZone}
                        onChange={(e) => setSelectedZone(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        whileFocus={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      />
                      <motion.div
                        className="absolute right-3 top-1/2 transform -translate-y-1/2"
                        whileHover={{ scale: 1.1, rotate: 90 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <MapPin size={20} className="text-primary-400" />
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* Duration */}
                  <motion.div variants={itemVariants}>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Duration
                    </label>
                    <div className="flex space-x-3">
                      <div className="flex-1">
                        <select
                          value={selectedDuration}
                          onChange={(e) => setSelectedDuration(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white appearance-none"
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
                        className="px-6 py-3 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg flex items-center space-x-2 text-primary-400"
                        whileHover={{ 
                          scale: 1.05,
                          backgroundColor: "#F3F4F6",
                          boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                        }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Clock size={16} />
                        <span className="text-sm font-medium">Now</span>
                        <ChevronDown size={14} />
                      </motion.button>
                    </div>
                  </motion.div>

                  {/* Total */}
                  <motion.div
                    className="flex justify-between items-center py-4 border-t border-gray-200 dark:border-gray-600"
                    variants={itemVariants}
                  >
                    <span className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                      Total:
                    </span>
                    <motion.span
                      className="text-2xl font-bold text-primary-400"
                      animate={{
                        scale: selectedDuration ? [1, 1.1, 1] : 1
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      AED {selectedDuration ? '15' : '--'}
                    </motion.span>
                  </motion.div>
                </div>
              )}

              {activeService === 'later' && (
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
              )}

              {activeService === 'fines' && (
                <div className="space-y-6">
                  {/* Same tab structure as Pay Later but with "Continue" instead of "Search" */}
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
                        >
                          {tab}
                        </motion.button>
                      ))}
                    </div>
                  </div>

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

                  {/* View All Link */}
                  <motion.div
                    className="text-right"
                    variants={itemVariants}
                  >
                    <motion.a
                      href="#"
                      className="text-sm text-primary-400 hover:text-primary-300 flex items-center justify-end space-x-1"
                      whileHover={{ x: 5 }}
                    >
                      <span>To check all Fine's</span>
                      <span className="font-semibold">View All</span>
                      <motion.span
                        animate={{ x: [0, 3, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    </motion.a>
                  </motion.div>
                </div>
              )}

              {/* Action Button */}
              <motion.div
                className="pt-6"
                variants={itemVariants}
              >
                <motion.button
                  className="w-full bg-primary-400 text-white py-4 rounded-xl font-semibold text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  onClick={handleSubmit}
                  disabled={isProcessing}
                  whileHover={!isProcessing ? { 
                    scale: 1.02,
                    boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                  } : {}}
                  whileTap={!isProcessing ? { scale: 0.98 } : {}}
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
                    <>
                      {activeService === 'parking' && <Car size={20} />}
                      {activeService === 'later' && <Search size={20} />}
                      {activeService === 'fines' && <Receipt size={20} />}
                      <span>
                        {activeService === 'parking' ? 'Continue' : 
                         activeService === 'later' ? 'Search' : 'Continue'}
                      </span>
                    </>
                  )}
                </motion.button>
              </motion.div>
            </motion.div>
          </AnimatePresence>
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