import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Car, Clock, ChevronDown, ArrowRight, MapPin, CreditCard } from 'lucide-react';

interface Tab {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const ParkingFormCompact: React.FC = () => {
  const [activeTab, setActiveTab] = useState('parking');
  const [zoneCode, setZoneCode] = useState('');
  const [duration, setDuration] = useState('');
  const [durationSearch, setDurationSearch] = useState('');
  const [startTime, setStartTime] = useState('now');
  const [showDurationDropdown, setShowDurationDropdown] = useState(false);
  const [showStartTimeDropdown, setShowStartTimeDropdown] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const tabs: Tab[] = [
    { id: 'parking', label: 'Pay for Parking', icon: <Car size={16} /> },
    { id: 'later', label: 'Pay Later', icon: <Clock size={16} /> },
    { id: 'fines', label: 'Pay Fines', icon: <CreditCard size={16} /> }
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

  // Parse search input for custom duration
  const searchAsNumber = parseFloat(durationSearch);
  const isValidCustomDuration = !isNaN(searchAsNumber) && searchAsNumber > 0 && searchAsNumber <= 24;
  
  // Filter preset durations based on search
  const filteredDurations = durations.filter(d => 
    d.label.toLowerCase().includes(durationSearch.toLowerCase()) ||
    d.value.includes(durationSearch)
  );

  // Calculate estimate
  const selectedDuration = durations.find(d => d.value === duration);
  const basePrice = selectedDuration?.price || (isValidCustomDuration ? Math.round(searchAsNumber * 3) : 0);
  const serviceFee = Math.round(basePrice * 0.1);
  const totalPrice = basePrice + serviceFee;

  // Get display label for duration
  const getDurationLabel = () => {
    if (selectedDuration) return selectedDuration.label;
    if (isValidCustomDuration) return `${searchAsNumber} Hour${searchAsNumber !== 1 ? 's' : ''}`;
    return durationSearch || 'Search or select duration';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!zoneCode || (!duration && !isCustomDuration)) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    
    // Reset form
    setZoneCode('');
    setDuration('');
    setCustomHours('');
    setIsCustomDuration(false);
    setStartTime('now');
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setShowDurationDropdown(false);
      setShowStartTimeDropdown(false);
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <motion.div
      className="w-full max-w-sm sm:max-w-2xl lg:max-w-3xl mx-auto px-2 sm:px-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-white/30 shadow-lg">
        {/* Pill-Style Tab Navigation - Matching Login Page */}
        <div className="p-4 border-b border-gray-200/50">
          <div className="bg-[var(--parkin-primary-blue)] rounded-full p-1 flex mb-4">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2.5 px-3 text-xs sm:text-sm font-bold rounded-full transition-all duration-300 text-center flex items-center justify-center gap-1.5 ${
                  activeTab === tab.id
                    ? 'bg-white text-[var(--parkin-primary-blue)]'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {tab.icon}
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">
                  {tab.id === 'parking' && 'Pay'}
                  {tab.id === 'later' && 'Later'}
                  {tab.id === 'fines' && 'Fines'}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="p-4 overflow-visible">
          <form onSubmit={handleSubmit} className="space-y-4 overflow-visible">

            {/* Parking Tab Content */}
            {activeTab === 'parking' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {/* Input Fields Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                  
                  {/* Zone Code */}
                  <div className="sm:col-span-2">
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
                  <div className="relative sm:col-span-2 overflow-visible">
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
                      <span className={(duration || isCustomDuration) ? 'text-gray-800' : 'text-gray-500'}>
                        {getDurationLabel()}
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
                          className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-64 overflow-y-auto"
                        >
                          {/* Custom Hours Input */}
                          <div className="p-3 border-b border-gray-200">
                            <label className="block text-xs font-bold text-[var(--parkin-dark-gray)] mb-2">
                              Custom Duration
                            </label>
                            <div className="flex items-center gap-2">
                              <input
                                type="number"
                                min="0.5"
                                max="24"
                                step="0.5"
                                value={customHours}
                                onChange={(e) => {
                                  setCustomHours(e.target.value);
                                  if (e.target.value) {
                                    setIsCustomDuration(true);
                                    setDuration('');
                                  }
                                }}
                                placeholder="0.5"
                                className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--parkin-primary-blue)]/20 focus:border-[var(--parkin-primary-blue)] transition-all duration-300"
                                onClick={(e) => e.stopPropagation()}
                              />
                              <span className="text-sm text-gray-600 whitespace-nowrap">hours</span>
                              {customHours && (
                                <span className="text-xs font-bold text-[var(--parkin-primary-blue)] whitespace-nowrap">
                                  AED {Math.round(parseFloat(customHours) * 3)}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Preset Options */}
                          <div className="py-1">
                            <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                              Preset Options
                            </div>
                            {durations.map((option) => (
                              <button
                                key={option.value}
                                type="button"
                                className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 flex items-center justify-between border-b border-gray-100 last:border-b-0"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setDuration(option.value);
                                  setIsCustomDuration(false);
                                  setCustomHours('');
                                  setShowDurationDropdown(false);
                                }}
                              >
                                <span className="text-sm text-gray-800">{option.label}</span>
                                <span className="text-xs font-bold text-[var(--parkin-primary-blue)]">
                                  AED {option.price}
                                </span>
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Start Time - Conditional */}
                  <div className="relative sm:col-span-1 overflow-visible">
                    <label className="block text-xs font-bold text-[var(--parkin-dark-gray)] mb-2">
                      Start Time
                    </label>
                    
                    {!supportsScheduling ? (
                      // Minimized version - Muted when not available
                      <div className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-xl bg-gray-100/70 flex items-center opacity-60">
                        <span className="text-gray-500">Start Now</span>
                      </div>
                    ) : (
                      // Expandable version - Teal outline when available
                      <div>
                        <button
                          type="button"
                          className="w-full px-3 py-2.5 text-sm border-2 border-[var(--parkin-secondary-teal)] rounded-xl focus:ring-2 focus:ring-[var(--parkin-secondary-teal)]/20 focus:border-[var(--parkin-secondary-teal)] transition-all duration-300 flex items-center justify-between text-left bg-[var(--parkin-bg-green)]/30 hover:bg-[var(--parkin-bg-green)]/50"
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowStartTimeDropdown(!showStartTimeDropdown);
                          }}
                        >
                          <span className="text-[var(--parkin-primary-blue)] font-medium">
                            {startTimeOptions.find(option => option.value === startTime)?.label}
                          </span>
                          <ChevronDown size={16} className={`text-[var(--parkin-secondary-teal)] transition-transform duration-200 ${showStartTimeDropdown ? 'rotate-180' : 'rotate-0'}`} />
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
                {zoneCode && (duration || isCustomDuration) && (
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
                        <span className="text-gray-600">Parking ({getDurationLabel()})</span>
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
                  disabled={!zoneCode || (!duration && !isCustomDuration) || isSubmitting}
                  className={`w-full px-5 py-3 rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
                    zoneCode && (duration || isCustomDuration) && !isSubmitting
                      ? 'bg-[var(--parkin-primary-blue)] text-white hover:bg-[var(--parkin-primary-blue)]/90 cursor-pointer'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                  whileHover={zoneCode && (duration || isCustomDuration) && !isSubmitting ? { scale: 1.02 } : {}}
                  whileTap={zoneCode && (duration || isCustomDuration) && !isSubmitting ? { scale: 0.98 } : {}}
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

            {/* Pay Later Tab Content */}
            {activeTab === 'later' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4 py-8"
              >
                <div className="text-center">
                  <Clock className="mx-auto mb-3 text-gray-400" size={32} />
                  <p className="text-sm text-gray-500 font-medium">Pay Later functionality</p>
                  <p className="text-xs text-gray-400 mt-1">Schedule payments for future parking...</p>
                </div>
              </motion.div>
            )}

            {/* Pay Fines Tab Content */}
            {activeTab === 'fines' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4 py-8"
              >
                <div className="text-center">
                  <CreditCard className="mx-auto mb-3 text-gray-400" size={32} />
                  <p className="text-sm text-gray-500 font-medium">Pay Fines functionality</p>
                  <p className="text-xs text-gray-400 mt-1">Settle parking violations quickly...</p>
                </div>
              </motion.div>
            )}
          </form>
        </div>
      </div>
    </motion.div>
  );
};

export default ParkingFormCompact;