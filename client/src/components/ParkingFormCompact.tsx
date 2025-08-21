import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Car, Clock, ChevronDown, ArrowRight, MapPin, CreditCard, Search } from 'lucide-react';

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
  
  // Pay Later form states
  const [plateCode, setPlateCode] = useState('');
  const [plateCodeSearch, setPlateCodeSearch] = useState('');
  const [showPlateCodeDropdown, setShowPlateCodeDropdown] = useState(false);
  const plateCodeRef = useRef<HTMLDivElement>(null);
  
  // Pay Fines states
  const [finesActiveTab, setFinesActiveTab] = useState('plate-details');
  
  // Widget height tracking
  const widgetRef = useRef<HTMLDivElement>(null);

  const tabs: Tab[] = [
    { id: 'parking', label: 'Pay for Parking', icon: <Car size={16} /> },
    { id: 'later', label: 'Pay Later', icon: <Clock size={16} /> },
    { id: 'fines', label: 'Pay Fines', icon: <CreditCard size={16} /> }
  ];

  const durations = [
    { value: '0.5h', label: '30 Minutes', price: 1.5 },
    { value: '1h', label: '1 Hour', price: 3 },
    { value: '1.5h', label: '1.5 Hours', price: 4.5 },
    { value: '2h', label: '2 Hours', price: 6 },
    { value: '2.5h', label: '2.5 Hours', price: 7.5 },
    { value: '3h', label: '3 Hours', price: 9 },
    { value: '3.5h', label: '3.5 Hours', price: 10.5 },
    { value: '4h', label: '4 Hours', price: 12 },
    { value: '5h', label: '5 Hours', price: 15 },
    { value: '6h', label: '6 Hours', price: 18 },
    { value: '7h', label: '7 Hours', price: 21 },
    { value: '8h', label: '8 Hours', price: 24 },
    { value: '10h', label: '10 Hours', price: 30 },
    { value: '12h', label: '12 Hours', price: 36 },
    { value: '24h', label: '24 Hours', price: 60 }
  ];

  const startTimeOptions = [
    { value: 'now', label: 'Start Now' },
    { value: '15min', label: 'In 15 minutes' },
    { value: '30min', label: 'In 30 minutes' },
    { value: '1h', label: 'In 1 hour' },
    { value: '2h', label: 'In 2 hours' }
  ];

  const plateCodeOptions = [
    'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
    'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'
  ];

  const finesTabs = [
    { id: 'plate-details', label: 'Plate Details' },
    { id: 'license-number', label: 'License number' },
    { id: 'traffic-file-number', label: 'Traffic File Number' },
    { id: 'fine-number', label: 'Fine Number' }
  ];

  // Check if zone supports scheduling
  const schedulingZones = ['A001', 'A002', 'A005', 'B001', 'B003', 'C002'];
  const supportsScheduling = schedulingZones.includes(zoneCode);

  // Filter plate codes based on search
  const filteredPlateCodes = plateCodeOptions.filter(code =>
    code.toLowerCase().includes(plateCodeSearch.toLowerCase())
  );

  // Handle click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (plateCodeRef.current && !plateCodeRef.current.contains(event.target as Node)) {
        setShowPlateCodeDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Calculate estimate
  const selectedDuration = durations.find(d => d.value === duration);
  const basePrice = selectedDuration?.price || 0;
  const serviceFee = Math.round(basePrice * 0.1);
  const totalPrice = basePrice + serviceFee;

  // Filter durations based on search
  const filteredDurations = durations.filter(d => 
    d.label.toLowerCase().includes(durationSearch.toLowerCase()) ||
    d.value.toLowerCase().includes(durationSearch.toLowerCase())
  );

  // Get display label for duration
  const getDurationLabel = () => {
    return selectedDuration?.label || 'Select duration';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!zoneCode || !duration) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    
    // Reset form
    setZoneCode('');
    setDuration('');
    setDurationSearch('');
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

  // Update CSS variable for widget height
  useEffect(() => {
    if (widgetRef.current) {
      const baseHeight = 200; // Approximate base height of the widget
      
      const updateHeight = () => {
        const currentHeight = widgetRef.current?.offsetHeight || 0;
        const extraHeight = Math.max(0, (currentHeight - baseHeight) / 2);
        document.documentElement.style.setProperty('--widget-extra-height', `${extraHeight}px`);
      };

      // Update height initially and on resize
      updateHeight();
      
      // Use ResizeObserver to track height changes
      const resizeObserver = new ResizeObserver(updateHeight);
      resizeObserver.observe(widgetRef.current);

      return () => {
        resizeObserver.disconnect();
      };
    }
  }, [activeTab, showDurationDropdown, showStartTimeDropdown, showPlateCodeDropdown, zoneCode, duration]);

  return (
    <motion.div
      ref={widgetRef}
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
                      <span className={duration ? 'text-gray-800' : 'text-gray-500'}>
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
                          className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-64 overflow-hidden"
                        >
                          {/* Search Input */}
                          <div className="p-3 border-b border-gray-200">
                            <div className="relative">
                              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={14} />
                              <input
                                type="text"
                                value={durationSearch}
                                onChange={(e) => setDurationSearch(e.target.value)}
                                placeholder="Search duration..."
                                className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--parkin-primary-blue)]/20 focus:border-[var(--parkin-primary-blue)] transition-all duration-300"
                                onClick={(e) => e.stopPropagation()}
                              />
                            </div>
                          </div>

                          {/* Duration Options */}
                          <div className="max-h-48 overflow-y-auto">
                            {filteredDurations.length > 0 ? (
                              filteredDurations.map((option) => (
                                <button
                                  key={option.value}
                                  type="button"
                                  className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 flex items-center justify-between border-b border-gray-100 last:border-b-0"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setDuration(option.value);
                                    setDurationSearch('');
                                    setShowDurationDropdown(false);
                                  }}
                                >
                                  <span className="text-sm text-gray-800">{option.label}</span>
                                  <span className="text-xs font-bold text-[var(--parkin-primary-blue)]">
                                    AED {option.price}
                                  </span>
                                </button>
                              ))
                            ) : (
                              <div className="px-4 py-6 text-center text-gray-500 text-sm">
                                No durations found matching "{durationSearch}"
                              </div>
                            )}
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

            {/* Pay Later Tab Content */}
            {activeTab === 'later' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {/* Country/Emirate and Plate Category Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Country/Emirate
                    </label>
                    <div className="relative">
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-900 focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent appearance-none cursor-pointer">
                        <option value="dubai">Dubai</option>
                        <option value="abu-dhabi">Abu Dhabi</option>
                        <option value="sharjah">Sharjah</option>
                        <option value="ajman">Ajman</option>
                        <option value="fujairah">Fujairah</option>
                        <option value="ras-al-khaimah">Ras Al Khaimah</option>
                        <option value="umm-al-quwain">Umm Al Quwain</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Plate Category
                    </label>
                    <div className="relative">
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-900 focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent appearance-none cursor-pointer">
                        <option value="private">Private</option>
                        <option value="commercial">Commercial</option>
                        <option value="government">Government</option>
                        <option value="diplomatic">Diplomatic</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Plate Code and Plate Number Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Plate Code
                    </label>
                    <div ref={plateCodeRef} className="relative">
                      <div
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-900 focus-within:ring-2 focus-within:ring-[var(--parkin-primary-blue)] focus-within:border-transparent cursor-pointer flex items-center justify-between"
                        onClick={() => setShowPlateCodeDropdown(!showPlateCodeDropdown)}
                      >
                        <span className={plateCode ? 'text-gray-900' : 'text-gray-500'}>
                          {plateCode || 'Select'}
                        </span>
                        <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${showPlateCodeDropdown ? 'rotate-180' : ''}`} />
                      </div>

                      <AnimatePresence>
                        {showPlateCodeDropdown && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-xl shadow-lg max-h-60 overflow-hidden"
                          >
                            {/* Search Input */}
                            <div className="p-3 border-b border-gray-200">
                              <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                  type="text"
                                  placeholder="Search plate code..."
                                  value={plateCodeSearch}
                                  onChange={(e) => setPlateCodeSearch(e.target.value)}
                                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent"
                                  onClick={(e) => e.stopPropagation()}
                                />
                              </div>
                            </div>

                            {/* Options List */}
                            <div className="max-h-40 overflow-y-auto">
                              {filteredPlateCodes.length > 0 ? (
                                filteredPlateCodes.map((code) => (
                                  <motion.div
                                    key={code}
                                    className="px-4 py-3 hover:bg-[var(--parkin-bg-green)] cursor-pointer transition-colors duration-150 flex items-center justify-between"
                                    onClick={() => {
                                      setPlateCode(code);
                                      setPlateCodeSearch('');
                                      setShowPlateCodeDropdown(false);
                                    }}
                                    whileHover={{ backgroundColor: '#F0FAED' }}
                                  >
                                    <span className="text-gray-900 font-medium">{code}</span>
                                  </motion.div>
                                ))
                              ) : (
                                <div className="px-4 py-3 text-gray-500 text-sm text-center">
                                  No plate codes found
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Plate Number
                    </label>
                    <input
                      type="text"
                      placeholder="Enter plate number"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  className="w-full mt-6 px-6 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-xl font-bold text-sm hover:bg-[var(--parkin-primary-blue)]/90 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Search
                </motion.button>
              </motion.div>
            )}

            {/* Pay Fines Tab Content */}
            {activeTab === 'fines' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {/* Fines Sub-tabs */}
                <div className="border-b border-gray-200">
                  <nav className="flex space-x-8">
                    {finesTabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setFinesActiveTab(tab.id)}
                        className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                          finesActiveTab === tab.id
                            ? 'border-[var(--parkin-primary-green)] text-[var(--parkin-primary-blue)]'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </nav>
                </div>

                {/* Plate Details Tab Content */}
                {finesActiveTab === 'plate-details' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    {/* Country/Emirate and Plate Category Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Country/Emirate
                        </label>
                        <div className="relative">
                          <select className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-900 focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent appearance-none cursor-pointer">
                            <option value="dubai">Dubai</option>
                            <option value="abu-dhabi">Abu Dhabi</option>
                            <option value="sharjah">Sharjah</option>
                            <option value="ajman">Ajman</option>
                            <option value="fujairah">Fujairah</option>
                            <option value="ras-al-khaimah">Ras Al Khaimah</option>
                            <option value="umm-al-quwain">Umm Al Quwain</option>
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Plate Category
                        </label>
                        <div className="relative">
                          <select className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-900 focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent appearance-none cursor-pointer">
                            <option value="private">Private</option>
                            <option value="commercial">Commercial</option>
                            <option value="government">Government</option>
                            <option value="diplomatic">Diplomatic</option>
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                        </div>
                      </div>
                    </div>

                    {/* Plate Code and Plate Number Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Plate Code
                        </label>
                        <div className="relative">
                          <select className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-900 focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent appearance-none cursor-pointer">
                            <option value="">Select</option>
                            {plateCodeOptions.map((code) => (
                              <option key={code} value={code}>{code}</option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Plate Number
                        </label>
                        <input
                          type="text"
                          placeholder="Enter plate number"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent"
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      className="w-full mt-6 px-6 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-xl font-bold text-sm hover:bg-[var(--parkin-primary-blue)]/90 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Search Fines
                    </motion.button>
                  </motion.div>
                )}

                {/* Other tabs content (simplified for now) */}
                {(finesActiveTab === 'license-number' || finesActiveTab === 'traffic-file-number' || finesActiveTab === 'fine-number') && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4 py-8"
                  >
                    <div className="text-center">
                      <input
                        type="text"
                        placeholder={`Enter ${finesActiveTab.replace('-', ' ')}`}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent mb-4"
                      />
                      <motion.button
                        type="submit"
                        className="w-full px-6 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-xl font-bold text-sm hover:bg-[var(--parkin-primary-blue)]/90 transition-all duration-300"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Search Fines
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}
          </form>
        </div>
      </div>
    </motion.div>
  );
};

export default ParkingFormCompact;