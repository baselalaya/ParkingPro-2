import { useState } from "react";
import { motion } from "framer-motion";
import { Car, Clock, ChevronDown, Plus } from "lucide-react";

function ParkingFormCompact() {
  const [activeTab, setActiveTab] = useState('pay-parking');
  const [zoneCode, setZoneCode] = useState('');
  const [duration, setDuration] = useState('');
  const [showDurationDropdown, setShowDurationDropdown] = useState(false);
  const [cost, setCost] = useState('--');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showStartTimeDropdown, setShowStartTimeDropdown] = useState(false);
  const [startTime, setStartTime] = useState('now');

  const tabs = [
    { id: 'pay-parking', label: 'Pay for Parking' },
    { id: 'pay-later', label: 'Pay Later' },
    { id: 'pay-fines', label: 'Pay Fines' }
  ];

  const durations = [
    { label: '30 minutes', value: '30min', price: 'AED 3.00' },
    { label: '1 hour', value: '1h', price: 'AED 5.00' },
    { label: '2 hours', value: '2h', price: 'AED 10.00' },
    { label: '4 hours', value: '4h', price: 'AED 18.00' },
    { label: 'All day', value: 'allday', price: 'AED 35.00' }
  ];

  const startTimeOptions = [
    { label: 'Start Now', value: 'now' },
    { label: 'Start in 15 min', value: '15min' },
    { label: 'Start in 30 min', value: '30min' },
    { label: 'Start in 1 hour', value: '1hour' },
    { label: 'Start in 2 hours', value: '2hours' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!zoneCode || !duration) return;
    
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    
    // Reset form or redirect
    console.log('Parking payment submitted:', { zoneCode, duration, cost });
  };

  return (
    <motion.div 
      className="bg-white/95 backdrop-blur-lg rounded-3xl border border-gray-100 w-full mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="p-6 sm:p-8">
        {/* First Row - Tab Navigation */}
        <div className="mb-6">
          <div className="bg-[#005060] rounded-full p-1 flex max-w-2xl mx-auto">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-3 px-4 text-sm font-bold rounded-full transition-all duration-300 text-center ${
                  activeTab === tab.id
                    ? 'bg-white text-[#005060]'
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

        {/* Second Row - Dynamic Content Area */}
        <motion.div 
          layout
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          {/* Pay for Parking Tab */}
          {activeTab === 'pay-parking' && (
            <motion.form 
              onSubmit={handleSubmit}
              className="space-y-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {/* Second Row - Input Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full mb-6">
                {/* Zone Code Input */}
                <div>
                  <label className="block text-sm font-bold text-[var(--parkin-dark-gray)] mb-3">
                    Zone Code
                  </label>
                  <div className="relative">
                    <Car className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="text"
                      value={zoneCode}
                      onChange={(e) => setZoneCode(e.target.value.toUpperCase())}
                      placeholder="e.g. A001"
                      className="w-full pl-12 pr-4 py-4 text-base border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[var(--parkin-primary-blue)]/20 focus:border-[var(--parkin-primary-blue)] transition-all duration-300 bg-gray-50/50 min-w-[180px]"
                    />
                  </div>
                </div>

                {/* Duration Dropdown */}
                <div className="relative">
                  <label className="block text-sm font-bold text-[var(--parkin-dark-gray)] mb-3">
                    Duration
                  </label>
                  <button
                    type="button"
                    className="w-full pl-12 pr-4 py-4 text-base border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[var(--parkin-primary-blue)]/20 focus:border-[var(--parkin-primary-blue)] transition-all duration-300 flex items-center justify-between text-left bg-gray-50/50 relative min-w-[200px]"
                    onClick={() => setShowDurationDropdown(!showDurationDropdown)}
                  >
                    <Clock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <span className={duration ? 'text-gray-800' : 'text-gray-500'}>
                      {duration ? durations.find(d => d.value === duration)?.label : 'Select duration'}
                    </span>
                    <ChevronDown size={20} className={`text-gray-500 transition-transform duration-200 ${showDurationDropdown ? 'rotate-180' : 'rotate-0'}`} />
                  </button>
                  
                  {showDurationDropdown && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-2xl shadow-xl z-[9999] max-h-60 overflow-y-auto">
                      {durations.map((dur) => (
                        <button
                          key={dur.value}
                          type="button"
                          className="w-full px-4 py-4 text-left hover:bg-[var(--parkin-bg-green)] transition-colors duration-200 flex justify-between items-center text-base first:rounded-t-2xl last:rounded-b-2xl"
                          onClick={() => {
                            setDuration(dur.value);
                            setCost(dur.price);
                            setShowDurationDropdown(false);
                          }}
                        >
                          <span>{dur.label}</span>
                          <span className="font-bold text-[var(--parkin-primary-blue)]">{dur.price}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Start Time */}
                <div className="relative">
                  <label className="block text-sm font-bold text-[var(--parkin-dark-gray)] mb-3">
                    Start Time
                  </label>
                  <button
                    type="button"
                    className="w-full pl-12 pr-4 py-4 text-base border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[var(--parkin-primary-blue)]/20 focus:border-[var(--parkin-primary-blue)] transition-all duration-300 flex items-center justify-between text-left bg-gray-50/50 relative min-w-[180px]"
                    onClick={() => setShowStartTimeDropdown(!showStartTimeDropdown)}
                  >
                    <Clock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <span className="text-gray-800">
                      {startTimeOptions.find(option => option.value === startTime)?.label}
                    </span>
                    <ChevronDown size={20} className={`text-gray-500 transition-transform duration-200 ${showStartTimeDropdown ? 'rotate-180' : 'rotate-0'}`} />
                  </button>
                  
                  {showStartTimeDropdown && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-2xl shadow-xl z-[9999] max-h-60 overflow-y-auto">
                      {startTimeOptions.map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          className="w-full px-4 py-4 text-left hover:bg-[var(--parkin-bg-green)] transition-colors duration-200 text-base first:rounded-t-2xl last:rounded-b-2xl"
                          onClick={() => {
                            setStartTime(option.value);
                            setShowStartTimeDropdown(false);
                          }}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Live Estimate Card */}
              <motion.div 
                className="bg-gradient-to-r from-[var(--parkin-bg-green)] to-white/50 rounded-2xl p-6 border border-[var(--parkin-primary-green)]/20 mt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 bg-[var(--parkin-primary-green)] rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium text-[var(--parkin-dark-gray)]">Live Estimate</span>
                    </div>
                    
                    {/* Cost Breakdown */}
                    <div className="space-y-2">
                      {zoneCode && duration && (
                        <motion.div 
                          className="flex justify-between items-center text-sm"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                        >
                          <span className="text-gray-600">Zone {zoneCode} • {durations.find(d => d.value === duration)?.label}</span>
                          <span className="font-bold text-[var(--parkin-primary-blue)]">{cost}</span>
                        </motion.div>
                      )}
                      
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">Service Fee</span>
                        <span className="font-medium text-gray-700">Free</span>
                      </div>
                      
                      <div className="h-px bg-gray-200 my-3"></div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-base font-bold text-[var(--parkin-dark-gray)]">Total Cost</span>
                        <motion.div 
                          className="text-2xl font-bold text-[var(--parkin-primary-blue)]"
                          animate={cost !== '--' ? { scale: [1, 1.05, 1] } : {}}
                          transition={{ duration: 0.4 }}
                        >
                          AED {cost !== '--' ? cost.replace('AED ', '') : '--'}
                        </motion.div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Visual Indicator */}
                  <div className="ml-6 flex flex-col items-center">
                    <motion.div 
                      className="w-12 h-12 bg-[var(--parkin-primary-green)] rounded-full flex items-center justify-center mb-2"
                      animate={cost !== '--' ? { 
                        boxShadow: ["0 0 0 0 rgba(0, 220, 181, 0.7)", "0 0 0 10px rgba(0, 220, 181, 0)"]
                      } : {}}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <span className="text-white font-bold text-lg">AED</span>
                    </motion.div>
                    {cost !== '--' && (
                      <motion.div
                        className="text-xs text-[var(--parkin-primary-green)] font-medium"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3, delay: 0.2 }}
                      >
                        Calculated
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Submit Button */}
              <div className="mt-6">
                <motion.button
                  type="submit"
                  disabled={!zoneCode || !duration || isSubmitting}
                  className={`w-full px-8 py-4 rounded-2xl font-bold text-base transition-all duration-300 ${
                    zoneCode && duration && !isSubmitting
                      ? 'bg-[var(--parkin-primary-blue)] text-white hover:bg-[var(--parkin-primary-blue)]/90 cursor-pointer'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                  whileHover={!isSubmitting && zoneCode && duration ? { 
                    scale: 1.02,
                    boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                  } : {}}
                  whileTap={!isSubmitting && zoneCode && duration ? { 
                    scale: 0.98,
                    boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                  } : {}}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center space-x-2">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      />
                      <span>Processing Payment...</span>
                    </div>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <span>Continue to Payment</span>
                      {cost !== '--' && (
                        <span className="bg-white/20 px-2 py-1 rounded-lg text-sm">
                          {cost}
                        </span>
                      )}
                    </span>
                  )}
                </motion.button>
              </div>
            </motion.form>
          )}

          {/* Pay Later Tab */}
          {activeTab === 'pay-later' && (
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-[var(--parkin-bg-green)] rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-[var(--parkin-primary-blue)]" />
                </div>
                <h3 className="text-xl font-bold text-[var(--parkin-dark-gray)] mb-3">Pay Later</h3>
                <p className="text-base text-gray-600 max-w-md mx-auto leading-relaxed">
                  Schedule your parking payment for a future time. Perfect for planned trips and regular commutes.
                </p>
                <motion.button
                  className="mt-6 px-8 py-3 bg-[var(--parkin-primary-green)] text-white rounded-full font-bold text-sm transition-all duration-300"
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 8px 25px rgba(0, 220, 181, 0.25)"
                  }}
                  whileTap={{ 
                    scale: 0.98,
                    boxShadow: "0 4px 15px rgba(0, 220, 181, 0.15)"
                  }}
                >
                  Schedule Payment
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Pay Fines Tab */}
          {activeTab === 'pay-fines' && (
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-[var(--parkin-peach)]/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Plus className="w-8 h-8 text-[var(--parkin-peach)] rotate-45" />
                </div>
                <h3 className="text-xl font-bold text-[var(--parkin-dark-gray)] mb-3">Pay Fines</h3>
                <p className="text-base text-gray-600 max-w-md mx-auto leading-relaxed">
                  Quickly pay outstanding parking fines using your plate number, license, or fine reference number.
                </p>
                <motion.button
                  className="mt-6 px-8 py-3 bg-[var(--parkin-peach)] text-white rounded-full font-bold text-sm transition-all duration-300"
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 8px 25px rgba(255, 178, 153, 0.25)"
                  }}
                  whileTap={{ 
                    scale: 0.98,
                    boxShadow: "0 4px 15px rgba(255, 178, 153, 0.15)"
                  }}
                >
                  Pay Fine
                </motion.button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}

export default ParkingFormCompact;