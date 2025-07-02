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

      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border-0 overflow-hidden backdrop-blur-xl bg-opacity-95"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.9) 100%)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.2)'
          }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          whileHover={{ y: -5 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {/* Service Tabs */}
          <motion.div
            className="p-8 pb-0"
            variants={itemVariants}
          >
            <div className="bg-gradient-to-r from-primary-400 to-primary-300 rounded-2xl p-1.5 flex shadow-inner">
              {services.map((service) => (
                <motion.button
                  key={service.id}
                  className={`flex-1 px-6 py-4 rounded-xl text-sm font-semibold transition-all duration-500 relative overflow-hidden ${
                    activeService === service.id
                      ? 'bg-white text-primary-400 shadow-xl'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                  onClick={() => setActiveService(service.id)}
                  whileHover={{ 
                    scale: 1.03,
                    y: -2
                  }}
                  whileTap={{ scale: 0.97 }}
                  layout
                >
                  <motion.div
                    className="flex items-center justify-center space-x-3 relative z-10"
                    animate={{
                      scale: activeService === service.id ? 1.05 : 1
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <motion.div
                      animate={{
                        rotate: activeService === service.id ? [0, 10, 0] : 0,
                        scale: activeService === service.id ? [1, 1.2, 1] : 1
                      }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                      <service.icon size={18} />
                    </motion.div>
                    <span className="whitespace-nowrap">{service.label}</span>
                  </motion.div>
                  
                  {/* Active indicator */}
                  {activeService === service.id && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-primary-50 to-primary-100 rounded-xl"
                      layoutId="activeTab"
                      initial={false}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 30
                      }}
                    />
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Form Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService}
              className="p-8 pt-6"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.95 }}
              transition={{ 
                duration: 0.4,
                type: "spring",
                stiffness: 300,
                damping: 25
              }}
            >
              {activeService === 'parking' && (
                <div className="space-y-8">
                  {/* Parking Zone */}
                  <motion.div 
                    variants={itemVariants}
                    className="relative"
                  >
                    <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3 flex items-center space-x-2">
                      <MapPin size={16} className="text-primary-400" />
                      <span>Parking Zone</span>
                    </label>
                    <div className="relative group">
                      <motion.input
                        type="text"
                        placeholder="Enter Your Zone Code"
                        value={selectedZone}
                        onChange={(e) => setSelectedZone(e.target.value)}
                        className="w-full px-6 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-4 focus:ring-primary-100 focus:border-primary-400 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 font-medium text-lg transition-all duration-300"
                        whileFocus={{ 
                          scale: 1.02,
                          boxShadow: "0 10px 30px rgba(0, 80, 96, 0.1)"
                        }}
                        transition={{ type: "spring", stiffness: 300 }}
                      />
                      <motion.div
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-primary-400 cursor-pointer"
                        whileHover={{ 
                          scale: 1.2, 
                          rotate: 15,
                          color: "#00ADB5" 
                        }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Search size={22} />
                      </motion.div>
                      
                      {/* Input glow effect */}
                      <motion.div
                        className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-400/20 to-secondary-400/20 opacity-0 group-focus-within:opacity-100 -z-10 blur-lg"
                        initial={false}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </motion.div>

                  {/* Duration */}
                  <motion.div variants={itemVariants}>
                    <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3 flex items-center space-x-2">
                      <Clock size={16} className="text-primary-400" />
                      <span>Duration</span>
                    </label>
                    <div className="flex space-x-4">
                      <div className="flex-1 relative">
                        <motion.select
                          value={selectedDuration}
                          onChange={(e) => setSelectedDuration(e.target.value)}
                          className="w-full px-6 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-4 focus:ring-primary-100 focus:border-primary-400 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white appearance-none font-medium text-lg cursor-pointer transition-all duration-300"
                          whileHover={{ scale: 1.01 }}
                          whileFocus={{ scale: 1.02 }}
                        >
                          <option value="">Select duration</option>
                          {durations.map((duration) => (
                            <option key={duration} value={duration}>
                              {duration}
                            </option>
                          ))}
                        </motion.select>
                        <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
                      </div>
                      <motion.button
                        className="px-8 py-4 bg-gradient-to-r from-primary-50 to-primary-100 border-2 border-primary-200 rounded-2xl flex items-center space-x-3 text-primary-600 font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                        whileHover={{ 
                          scale: 1.05,
                          y: -2,
                          boxShadow: "0 15px 35px rgba(0, 80, 96, 0.2)"
                        }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <motion.div
                          animate={{ rotate: [0, 360] }}
                          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        >
                          <Clock size={18} />
                        </motion.div>
                        <span>Now</span>
                        <ChevronDown size={16} />
                      </motion.button>
                    </div>
                  </motion.div>

                  {/* Total Section */}
                  <motion.div
                    className="bg-gradient-to-r from-primary-50 to-secondary-50 p-6 rounded-2xl border-2 border-primary-100"
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <DollarSign size={24} className="text-primary-400" />
                        <span className="text-xl font-bold text-gray-800 dark:text-gray-200">
                          Total Amount:
                        </span>
                      </div>
                      <motion.div
                        className="text-right"
                        animate={{
                          scale: selectedDuration ? [1, 1.1, 1] : 1
                        }}
                        transition={{ 
                          duration: 0.5,
                          type: "spring",
                          stiffness: 300
                        }}
                      >
                        <motion.span
                          className="text-4xl font-black bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent"
                          key={selectedDuration}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          AED {selectedDuration ? '15.00' : '--'}
                        </motion.span>
                        {selectedDuration && (
                          <motion.p
                            className="text-sm text-gray-600 mt-1"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                          >
                            for {selectedDuration}
                          </motion.p>
                        )}
                      </motion.div>
                    </div>
                  </motion.div>
                </div>
              )}

              {activeService === 'later' && (
                <div className="space-y-8">
                  {/* Tab Headers */}
                  <div className="border-b-2 border-gray-100 dark:border-gray-700">
                    <div className="flex space-x-8 overflow-x-auto pb-4">
                      {['Plate Details', 'License Number', 'Traffic Code Number', 'Fine Number'].map((tab, index) => (
                        <motion.button
                          key={tab}
                          className={`py-4 px-2 border-b-3 font-semibold text-sm whitespace-nowrap ${
                            index === 0 
                              ? 'border-primary-400 text-primary-400 bg-primary-50 rounded-t-lg' 
                              : 'border-transparent text-gray-600 hover:text-primary-400 hover:border-primary-200'
                          }`}
                          whileHover={{ y: -3, scale: 1.02 }}
                          whileTap={{ y: 0 }}
                        >
                          {tab}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Form Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div variants={itemVariants}>
                      <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3">
                        Country/Emirate
                      </label>
                      <motion.select
                        value={selectedCountry}
                        onChange={(e) => setSelectedCountry(e.target.value)}
                        className="w-full px-6 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-4 focus:ring-primary-100 focus:border-primary-400 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white font-medium text-lg cursor-pointer"
                        whileHover={{ scale: 1.01 }}
                        whileFocus={{ scale: 1.02 }}
                      >
                        {countries.map((country) => (
                          <option key={country} value={country}>
                            {country}
                          </option>
                        ))}
                      </motion.select>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                      <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3">
                        Plate Category
                      </label>
                      <motion.select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full px-6 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-4 focus:ring-primary-100 focus:border-primary-400 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white font-medium text-lg cursor-pointer"
                        whileHover={{ scale: 1.01 }}
                        whileFocus={{ scale: 1.02 }}
                      >
                        {categories.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </motion.select>
                    </motion.div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div variants={itemVariants}>
                      <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3">
                        Plate Code
                      </label>
                      <motion.select 
                        className="w-full px-6 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-4 focus:ring-primary-100 focus:border-primary-400 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white font-medium text-lg cursor-pointer"
                        whileHover={{ scale: 1.01 }}
                        whileFocus={{ scale: 1.02 }}
                      >
                        <option>Select</option>
                      </motion.select>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                      <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3">
                        Plate Number
                      </label>
                      <motion.input
                        type="text"
                        placeholder="Enter plate number"
                        value={plateNumber}
                        onChange={(e) => setPlateNumber(e.target.value)}
                        className="w-full px-6 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-4 focus:ring-primary-100 focus:border-primary-400 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 font-medium text-lg"
                        whileFocus={{ scale: 1.02 }}
                      />
                    </motion.div>
                  </div>
                </div>
              )}

              {activeService === 'fines' && (
                <div className="space-y-8">
                  {/* Tab Headers */}
                  <div className="border-b-2 border-gray-100 dark:border-gray-700">
                    <div className="flex space-x-8 overflow-x-auto pb-4">
                      {['Plate Details', 'License Number', 'Traffic Code Number', 'Fine Number'].map((tab, index) => (
                        <motion.button
                          key={tab}
                          className={`py-4 px-2 border-b-3 font-semibold text-sm whitespace-nowrap ${
                            index === 0 
                              ? 'border-primary-400 text-primary-400 bg-primary-50 rounded-t-lg' 
                              : 'border-transparent text-gray-600 hover:text-primary-400 hover:border-primary-200'
                          }`}
                          whileHover={{ y: -3, scale: 1.02 }}
                          whileTap={{ y: 0 }}
                        >
                          {tab}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Form Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div variants={itemVariants}>
                      <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3">
                        Country/Emirate
                      </label>
                      <motion.select
                        value={selectedCountry}
                        onChange={(e) => setSelectedCountry(e.target.value)}
                        className="w-full px-6 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-4 focus:ring-primary-100 focus:border-primary-400 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white font-medium text-lg cursor-pointer"
                        whileHover={{ scale: 1.01 }}
                        whileFocus={{ scale: 1.02 }}
                      >
                        {countries.map((country) => (
                          <option key={country} value={country}>
                            {country}
                          </option>
                        ))}
                      </motion.select>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                      <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3">
                        Plate Category
                      </label>
                      <motion.select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full px-6 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-4 focus:ring-primary-100 focus:border-primary-400 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white font-medium text-lg cursor-pointer"
                        whileHover={{ scale: 1.01 }}
                        whileFocus={{ scale: 1.02 }}
                      >
                        {categories.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </motion.select>
                    </motion.div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div variants={itemVariants}>
                      <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3">
                        Plate Code
                      </label>
                      <motion.select 
                        className="w-full px-6 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-4 focus:ring-primary-100 focus:border-primary-400 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white font-medium text-lg cursor-pointer"
                        whileHover={{ scale: 1.01 }}
                        whileFocus={{ scale: 1.02 }}
                      >
                        <option>Select</option>
                      </motion.select>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                      <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3">
                        Plate Number
                      </label>
                      <motion.input
                        type="text"
                        placeholder="Enter plate number"
                        value={plateNumber}
                        onChange={(e) => setPlateNumber(e.target.value)}
                        className="w-full px-6 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-4 focus:ring-primary-100 focus:border-primary-400 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 font-medium text-lg"
                        whileFocus={{ scale: 1.02 }}
                      />
                    </motion.div>
                  </div>

                  {/* View All Link */}
                  <motion.div
                    className="text-right bg-gradient-to-r from-primary-50 to-secondary-50 p-4 rounded-2xl border border-primary-100"
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                  >
                    <motion.a
                      href="#"
                      className="text-primary-600 hover:text-primary-700 flex items-center justify-end space-x-2 font-semibold"
                      whileHover={{ x: 8 }}
                    >
                      <span>To check all fines</span>
                      <span className="font-bold text-primary-400">View All</span>
                      <motion.span
                        className="text-xl"
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    </motion.a>
                  </motion.div>
                </div>
              )}

              {/* Action Button */}
              <motion.div
                className="pt-8"
                variants={itemVariants}
              >
                <motion.button
                  className="w-full bg-gradient-to-r from-primary-400 to-primary-500 text-white py-5 rounded-2xl font-bold text-xl shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3 relative overflow-hidden"
                  onClick={handleSubmit}
                  disabled={isProcessing}
                  whileHover={!isProcessing ? { 
                    scale: 1.02,
                    y: -3,
                    boxShadow: "0 20px 40px rgba(0, 80, 96, 0.3)"
                  } : {}}
                  whileTap={!isProcessing ? { scale: 0.98 } : {}}
                  style={{
                    background: isProcessing 
                      ? 'linear-gradient(45deg, #6B7280, #9CA3AF)' 
                      : 'linear-gradient(135deg, #005060 0%, #00DAB2 100%)'
                  }}
                >
                  {/* Button glow effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-2xl"
                    animate={!isProcessing ? {
                      x: ['-100%', '100%'],
                      opacity: [0, 1, 0]
                    } : {}}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 3
                    }}
                  />
                  
                  {isProcessing ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="relative z-10"
                      >
                        <Timer size={24} />
                      </motion.div>
                      <span className="relative z-10">Processing your request...</span>
                    </>
                  ) : (
                    <>
                      <motion.div
                        className="relative z-10"
                        whileHover={{ 
                          scale: 1.2,
                          rotate: [0, -10, 10, 0]
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {activeService === 'parking' && <Car size={24} />}
                        {activeService === 'later' && <Search size={24} />}
                        {activeService === 'fines' && <Receipt size={24} />}
                      </motion.div>
                      <span className="relative z-10">
                        {activeService === 'parking' ? 'Start Parking Session' : 
                         activeService === 'later' ? 'Search Records' : 'Process Payment'}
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
              className="fixed top-8 right-8 bg-gradient-to-r from-secondary-400 to-secondary-500 text-white px-8 py-6 rounded-2xl shadow-2xl flex items-center space-x-4 z-50 backdrop-blur-sm"
              initial={{ opacity: 0, x: 300, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 300, scale: 0.8 }}
              transition={{ 
                type: "spring", 
                stiffness: 400, 
                damping: 25,
                duration: 0.6
              }}
              style={{
                background: 'linear-gradient(135deg, #00DAB2 0%, #00ADB5 100%)',
                boxShadow: '0 20px 40px rgba(0, 218, 178, 0.3)'
              }}
            >
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 360]
                }}
                transition={{ 
                  duration: 0.8,
                  ease: "easeOut"
                }}
              >
                <Shield size={24} />
              </motion.div>
              <div>
                <p className="font-bold text-lg">
                  {activeService === 'parking' ? 'Success!' :
                   activeService === 'later' ? 'Found!' : 'Processed!'}
                </p>
                <p className="text-sm text-white/90">
                  {activeService === 'parking' ? 'Parking session has been started' :
                   activeService === 'later' ? 'Search results are ready' : 'Payment has been processed'}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}