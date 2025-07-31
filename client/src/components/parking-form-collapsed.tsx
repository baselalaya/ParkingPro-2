import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Car, Clock, ChevronDown, ChevronUp, MapPin, ArrowRight } from 'lucide-react';

interface Tab {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const ParkingFormCollapsed: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState('parking');
  const [zoneCode, setZoneCode] = useState('');
  const [duration, setDuration] = useState('');
  const [startTime, setStartTime] = useState('now');
  const [showDurationDropdown, setShowDurationDropdown] = useState(false);
  const [showStartTimeDropdown, setShowStartTimeDropdown] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const tabs: Tab[] = [
    { id: 'parking', label: 'Pay for Parking', icon: <Car size={16} /> },
    { id: 'later', label: 'Pay Later', icon: <Clock size={16} /> },
    { id: 'fines', label: 'Pay Fines', icon: <MapPin size={16} /> }
  ];

  const durations = [
    { value: '1h', label: '1 Hour', price: 3 },
    { value: '2h', label: '2 Hours', price: 6 },
    { value: '4h', label: '4 Hours', price: 12 },
    { value: '8h', label: '8 Hours', price: 24 },
    { value: '24h', label: '24 Hours', price: 60 }
  ];

  const startTimeOptions = [
    { value: 'now', label: 'Start Now' },
    { value: '15min', label: 'In 15 minutes' },
    { value: '30min', label: 'In 30 minutes' },
    { value: '1h', label: 'In 1 hour' },
    { value: '2h', label: 'In 2 hours' }
  ];

  // Check if zone supports scheduling
  const schedulingZones = ['A001', 'A002', 'A005', 'B001', 'B003', 'C002'];
  const supportsScheduling = schedulingZones.includes(zoneCode);

  // Calculate estimate
  const selectedDuration = durations.find(d => d.value === duration);
  const basePrice = selectedDuration?.price || 0;
  const serviceFee = Math.round(basePrice * 0.1);
  const totalPrice = basePrice + serviceFee;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!zoneCode || !duration) return;
    
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    
    alert(`Parking payment initiated for Zone ${zoneCode}, Duration: ${duration}`);
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setShowDurationDropdown(false);
      setShowStartTimeDropdown(false);
    };
    
    if (showDurationDropdown || showStartTimeDropdown) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [showDurationDropdown, showStartTimeDropdown]);

  return (
    <motion.div
      className="bg-white/95 backdrop-blur-md rounded-2xl border border-white/30 overflow-hidden shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Collapsed Header - 3 Tabs */}
      <motion.div
        className="p-3 sm:p-4 cursor-pointer bg-gradient-to-r from-white/50 to-white/30"
        onClick={() => setIsExpanded(!isExpanded)}
        whileHover={{ 
          backgroundColor: 'rgba(0, 80, 96, 0.03)',
          scale: 1.005
        }}
        transition={{ duration: 0.2 }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 sm:gap-2 flex-1 w-full sm:w-auto">
            {tabs.map((tab, index) => (
              <div key={tab.id} className="flex items-center gap-1 sm:gap-2 flex-1 sm:flex-none">
                <motion.button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveTab(tab.id);
                    setIsExpanded(true);
                  }}
                  className={`flex items-center justify-center gap-1 sm:gap-1.5 px-3 py-2 sm:px-5 sm:py-2.5 rounded-full transition-all duration-300 font-medium whitespace-nowrap w-full sm:w-auto ${
                    activeTab === tab.id 
                      ? 'bg-[var(--parkin-primary-blue)] text-white shadow-md' 
                      : 'bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-white hover:shadow-sm border border-gray-200/50'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="hidden sm:inline">{tab.icon}</span>
                  <span className="text-xs font-semibold hidden sm:inline">{tab.label}</span>
                  <span className="text-xs font-semibold sm:hidden">
                    {tab.id === 'parking' && 'Parking'}
                    {tab.id === 'later' && 'Later'}
                    {tab.id === 'fines' && 'Fines'}
                  </span>
                </motion.button>
                {index < tabs.length - 1 && (
                  <div className="w-px h-4 bg-gray-300/50 hidden lg:block" />
                )}
              </div>
            ))}
          </div>
          <div className="hidden sm:flex items-center gap-2 sm:gap-3 ml-2 sm:ml-4">
            {zoneCode && duration && !isExpanded && (
              <motion.div 
                className="text-right bg-white/60 backdrop-blur-sm px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg border border-gray-200/50"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-xs text-gray-600 font-medium">Zone {zoneCode}</div>
                <div className="font-bold text-xs sm:text-sm text-[var(--parkin-primary-blue)]">AED {totalPrice}</div>
              </motion.div>
            )}
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white/60 backdrop-blur-sm p-1.5 sm:p-2 rounded-full border border-gray-200/50"
              whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.8)' }}
            >
              <ChevronDown className="text-gray-500" size={14} />
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Expanded Form */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 border-t border-gray-200/50 bg-white/20 backdrop-blur-sm">
              <form onSubmit={handleSubmit} className="space-y-4">

                {/* Parking Tab Content */}
                {activeTab === 'parking' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    {/* Input Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {/* Zone Code */}
                      <div>
                        <label className="block text-xs font-bold text-[var(--parkin-dark-gray)] mb-2">
                          Zone Code
                        </label>
                        <div className="relative">
                          <Car className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={14} />
                          <input
                            type="text"
                            value={zoneCode}
                            onChange={(e) => setZoneCode(e.target.value.toUpperCase())}
                            placeholder="e.g. A001"
                            className="w-full pl-9 pr-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--parkin-primary-blue)]/20 focus:border-[var(--parkin-primary-blue)] transition-all duration-300 bg-gray-50/50"
                          />
                        </div>
                      </div>

                      {/* Duration */}
                      <div className="relative">
                        <label className="block text-xs font-bold text-[var(--parkin-dark-gray)] mb-2">
                          Duration
                        </label>
                        <button
                          type="button"
                          className="w-full pl-9 pr-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--parkin-primary-blue)]/20 focus:border-[var(--parkin-primary-blue)] transition-all duration-300 flex items-center justify-between text-left bg-gray-50/50 relative"
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowDurationDropdown(!showDurationDropdown);
                          }}
                        >
                          <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={14} />
                          <span className={duration ? 'text-gray-800' : 'text-gray-500'}>
                            {duration ? durations.find(d => d.value === duration)?.label : 'Select duration'}
                          </span>
                          <ChevronDown size={16} className={`text-gray-500 transition-transform duration-200 ${showDurationDropdown ? 'rotate-180' : 'rotate-0'}`} />
                        </button>

                        {/* Duration Dropdown */}
                        <AnimatePresence>
                          {showDurationDropdown && (
                            <motion.div
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              transition={{ duration: 0.2 }}
                              className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-48 overflow-y-auto"
                            >
                              {durations.map((option) => (
                                <button
                                  key={option.value}
                                  type="button"
                                  className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 flex items-center justify-between border-b border-gray-100 last:border-b-0"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setDuration(option.value);
                                    setShowDurationDropdown(false);
                                  }}
                                >
                                  <span className="text-sm text-gray-800">{option.label}</span>
                                  <span className="text-xs font-bold text-[var(--parkin-primary-blue)]">
                                    AED {option.price}
                                  </span>
                                </button>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Start Time - Conditional */}
                      <div className="relative">
                        <label className="block text-xs font-bold text-[var(--parkin-dark-gray)] mb-2">
                          Start Time
                        </label>
                        
                        {!supportsScheduling ? (
                          // Minimized version
                          <div className="w-full pl-9 pr-3 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50/50 flex items-center">
                            <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={14} />
                            <span className="text-gray-800">Start Now</span>
                            <span className="ml-auto text-xs text-gray-500 bg-gray-200 px-2 py-0.5 rounded-full">Default</span>
                          </div>
                        ) : (
                          // Expandable version
                          <div>
                            <button
                              type="button"
                              className="w-full pl-9 pr-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--parkin-primary-blue)]/20 focus:border-[var(--parkin-primary-blue)] transition-all duration-300 flex items-center justify-between text-left bg-gray-50/50 relative"
                              onClick={(e) => {
                                e.stopPropagation();
                                setShowStartTimeDropdown(!showStartTimeDropdown);
                              }}
                            >
                              <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={14} />
                              <span className="text-gray-800">
                                {startTimeOptions.find(option => option.value === startTime)?.label}
                              </span>
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-[var(--parkin-primary-green)] bg-[var(--parkin-bg-green)] px-2 py-0.5 rounded-full">Scheduling Available</span>
                                <ChevronDown size={16} className={`text-gray-500 transition-transform duration-200 ${showStartTimeDropdown ? 'rotate-180' : 'rotate-0'}`} />
                              </div>
                            </button>

                            {/* Start Time Dropdown */}
                            <AnimatePresence>
                              {showStartTimeDropdown && (
                                <motion.div
                                  initial={{ opacity: 0, y: -10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -10 }}
                                  transition={{ duration: 0.2 }}
                                  className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-50"
                                >
                                  {startTimeOptions.map((option) => (
                                    <button
                                      key={option.value}
                                      type="button"
                                      className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 border-b border-gray-100 last:border-b-0"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setStartTime(option.value);
                                        setShowStartTimeDropdown(false);
                                      }}
                                    >
                                      <span className="text-sm text-gray-800">{option.label}</span>
                                    </button>
                                  ))}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Cost Summary */}
                    {zoneCode && duration && (
                      <motion.div 
                        className="bg-gray-50/80 rounded-xl p-3 border border-gray-200"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-[var(--parkin-dark-gray)]">Live Estimate</span>
                          <span className="text-xs text-[var(--parkin-primary-green)] bg-[var(--parkin-bg-green)] px-2 py-1 rounded-full">
                            Zone {zoneCode}
                          </span>
                        </div>
                        
                        <div className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Parking ({selectedDuration?.label})</span>
                            <span className="text-gray-800">AED {basePrice}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Service Fee</span>
                            <span className="text-gray-800">AED {serviceFee}</span>
                          </div>
                          <div className="border-t border-gray-200 pt-1 mt-2">
                            <div className="flex justify-between font-bold">
                              <span className="text-[var(--parkin-dark-gray)]">Total</span>
                              <span className="text-[var(--parkin-primary-blue)] text-lg">AED {totalPrice}</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      disabled={!zoneCode || !duration || isSubmitting}
                      className={`w-full px-5 py-3 rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
                        zoneCode && duration && !isSubmitting
                          ? 'bg-[var(--parkin-primary-blue)] text-white hover:bg-[var(--parkin-primary-blue)]/90 cursor-pointer'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                      whileHover={zoneCode && duration && !isSubmitting ? { scale: 1.02 } : {}}
                      whileTap={zoneCode && duration && !isSubmitting ? { scale: 0.98 } : {}}
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Pay Now</span>
                          <ArrowRight size={16} />
                        </>
                      )}
                    </motion.button>
                  </motion.div>
                )}

                {/* Fines Tab Content */}
                {activeTab === 'fines' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4 pt-4"
                  >
                    <div className="text-center py-8">
                      <MapPin className="mx-auto mb-3 text-gray-400" size={32} />
                      <p className="text-sm text-gray-500">Pay Fines functionality</p>
                      <p className="text-xs text-gray-400 mt-1">Coming soon...</p>
                    </div>
                  </motion.div>
                )}

                {/* Pay Later Tab Content */}
                {activeTab === 'later' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4 pt-4"
                  >
                    <div className="text-center py-8">
                      <Clock className="mx-auto mb-3 text-gray-400" size={32} />
                      <p className="text-sm text-gray-500">Pay Later functionality</p>
                      <p className="text-xs text-gray-400 mt-1">Schedule payments for future parking...</p>
                    </div>
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ParkingFormCollapsed;