import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, MapPin, Clock, CreditCard, AlertCircle, Search, Car, Receipt, Shield, ChevronDown, Timer } from 'lucide-react';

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
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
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

      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          whileHover={{ y: -3, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.2)" }}
        >
          {/* Header with Service Info */}
          <div className="p-8 pb-6">
            <div className="flex items-center space-x-4 mb-6">
              <div className="p-3 bg-primary-400 rounded-xl shadow-lg">
                <Car size={24} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Parking Services
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Select a service to continue with your parking needs
                </p>
              </div>
            </div>

            {/* Service Tabs */}
            <motion.div
              variants={itemVariants}
              className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-2 border border-gray-200 dark:border-gray-600"
            >
              <div className="flex space-x-1">
                {services.map((service) => (
                  <motion.button
                    key={service.id}
                    className={`flex-1 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                      activeService === service.id
                        ? 'bg-primary-400 text-white shadow-lg'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-600 hover:shadow-md'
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
          </div>

          {/* Form Content */}
          <div className="px-8 pb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Content Section */}
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-6 border border-gray-200 dark:border-gray-600">
                  {renderContent()}
                </div>

                {/* Action Button */}
                <motion.button
                  className="w-full bg-primary-400 text-white py-4 rounded-2xl font-semibold text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3 border-2 border-primary-500 hover:border-secondary-400 transition-all duration-300"
                  onClick={handleSubmit}
                  disabled={isProcessing}
                  whileHover={!isProcessing ? { 
                    scale: 1.02,
                    backgroundColor: "#00C4A7", 
                    borderColor: "#00DAB2",
                    boxShadow: "0 10px 30px rgba(0, 218, 178, 0.3)"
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
                  <motion.div
                    className="absolute inset-0 rounded-2xl border-2 border-white/30"
                    animate={{
                      opacity: [0, 1, 0]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.button>
              </motion.div>
            </AnimatePresence>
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