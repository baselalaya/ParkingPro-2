import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLoading } from '@/contexts/LoadingContext';
import { MapPin, Clock, ChevronDown } from 'lucide-react';

export default function ParkingForm() {
  const [activeTab, setActiveTab] = useState('pay-parking');
  const [zoneCode, setZoneCode] = useState('');
  const [duration, setDuration] = useState('');
  const [showDurationDropdown, setShowDurationDropdown] = useState(false);
  const [cost, setCost] = useState('--');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showNowOption, setShowNowOption] = useState(false);
  const { showLoading, hideLoading } = useLoading();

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

  useEffect(() => {
    if (duration) {
      const selectedDuration = durations.find(d => d.value === duration);
      setCost(selectedDuration ? selectedDuration.price : '--');
    } else {
      setCost('--');
    }
  }, [duration]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!zoneCode || !duration) return;
    
    setIsSubmitting(true);
    showLoading('Processing parking request...');
    
    // Simulate processing
    setTimeout(() => {
      hideLoading();
      setIsSubmitting(false);
    }, 2500);
  };

  const handleDurationSelect = (selectedDuration: string) => {
    setDuration(selectedDuration);
    setShowDurationDropdown(false);
  };

  return (
    <motion.div 
      className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl border border-gray-100 overflow-hidden w-full max-w-4xl mx-auto"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
    >
      {/* Pill Tab Navigation */}
      <div className="p-4 pb-2">
        <div className="bg-[#005060] rounded-full p-1 flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`flex-1 py-3 px-2 text-sm font-bold rounded-full transition-all duration-300 text-center ${
                activeTab === tab.id
                  ? 'bg-white text-[#005060] shadow-sm'
                  : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <div className="px-6 pb-6">
        {/* Desktop: Horizontal Layout, Mobile: Vertical Layout */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:gap-4 space-y-4 lg:space-y-0">
          {/* Parking Zone */}
          <div className="lg:w-80">
            <label className="block text-sm font-semibold text-gray-800 mb-3">
              Parking Zone
            </label>
            <div className="relative">
              <motion.input
                type="text"
                placeholder="Enter Your Zone Code"
                value={zoneCode}
                onChange={(e) => setZoneCode(e.target.value)}
                className="w-full pl-4 pr-12 py-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 placeholder-gray-500 transition-all duration-300"
                whileFocus={{ 
                  scale: 1.01
                }}
              />
              <motion.div
                className="absolute right-4 top-1/2 transform -translate-y-1/2"
                whileHover={{ scale: 1.1 }}
              >
                <MapPin size={20} className="text-[#005060]" />
              </motion.div>
            </div>
          </div>

          {/* Duration & Now Button */}
          <div className="lg:w-72">
            <label className="block text-sm font-semibold text-gray-800 mb-3">
              Duration
            </label>
            <div className="flex gap-3">
              {/* Duration Dropdown */}
              <div className="flex-1 relative">
                <motion.button
                  type="button"
                  className="w-full px-4 py-4 bg-gray-50 border-0 rounded-xl text-left text-gray-500 focus:bg-white focus:ring-2 focus:ring-[#005060]/20 transition-all duration-300 flex items-center justify-between"
                  onClick={() => setShowDurationDropdown(!showDurationDropdown)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <span className="text-gray-800 truncate">{duration ? durations.find(d => d.value === duration)?.label : 'Select duration'}</span>
                  <motion.div
                    animate={{ rotate: showDurationDropdown ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="ml-2 flex-shrink-0"
                  >
                    <ChevronDown size={20} className="text-gray-400" />
                  </motion.div>
                </motion.button>
                
                {/* Dropdown Menu */}
                <AnimatePresence>
                  {showDurationDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden"
                    >
                      {durations.map((dur) => (
                        <motion.button
                          key={dur.value}
                          type="button"
                          className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 flex justify-between items-center"
                          onClick={() => handleDurationSelect(dur.value)}
                          whileHover={{ backgroundColor: "#F9FAFB" }}
                        >
                          <span className="text-gray-800">{dur.label}</span>
                          <span className="text-[#005060] font-semibold">{dur.price}</span>
                        </motion.button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Now Button */}
              <motion.button
                type="button"
                className="flex-shrink-0 w-16 lg:w-auto lg:px-6 py-4 border-2 border-[#005060] text-[#005060] rounded-full font-semibold hover:bg-[#005060] hover:text-white transition-all duration-300 flex items-center justify-center lg:space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowNowOption(true)}
              >
                <Clock size={18} />
                <span className="hidden lg:inline ml-2">Now</span>
              </motion.button>
            </div>
          </div>

          {/* Continue Button & Total - Desktop */}
          <div className="hidden lg:flex lg:items-end lg:gap-4 lg:ml-auto">
            <motion.button
              type="submit"
              onClick={handleSubmit}
              disabled={!zoneCode || !duration || isSubmitting}
              className="bg-[#005060] text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-[#005060]/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-sm whitespace-nowrap"
              whileHover={!isSubmitting && zoneCode && duration ? { 
                scale: 1.02,
                boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
              } : {}}
              whileTap={!isSubmitting && zoneCode && duration ? { scale: 0.98 } : {}}
            >
              {isSubmitting ? (
                <div className="flex items-center space-x-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                  />
                  <span>Processing...</span>
                </div>
              ) : (
                'Continue'
              )}
            </motion.button>

            {/* Total Cost */}
            <div className="text-right flex-shrink-0">
              <div className="text-sm text-gray-500 mb-1">Total:</div>
              <motion.div 
                className="text-2xl font-bold text-[#005060] whitespace-nowrap"
                animate={cost !== '--' ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 0.3 }}
              >
                AED {cost.replace('AED ', '')}
              </motion.div>
            </div>
          </div>
        </div>

        {/* Mobile: Bottom Section */}
        <div className="lg:hidden flex items-center justify-between pt-6 mt-6 border-t border-gray-100">
          {/* Continue Button */}
          <motion.button
            type="submit"
            onClick={handleSubmit}
            disabled={!zoneCode || !duration || isSubmitting}
            className="bg-[#005060] text-white px-8 py-3 rounded-full font-bold text-sm hover:bg-[#005060]/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-sm"
            whileHover={!isSubmitting && zoneCode && duration ? { 
              scale: 1.02,
              boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
            } : {}}
            whileTap={!isSubmitting && zoneCode && duration ? { scale: 0.98 } : {}}
          >
            {isSubmitting ? (
              <div className="flex items-center space-x-2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                />
                <span>Processing...</span>
              </div>
            ) : (
              'Continue'
            )}
          </motion.button>

          {/* Total Cost */}
          <div className="text-right">
            <div className="text-sm text-gray-500 mb-1">Total:</div>
            <motion.div 
              className="text-2xl font-bold text-[#005060]"
              animate={cost !== '--' ? { scale: [1, 1.1, 1] } : {}}
              transition={{ duration: 0.3 }}
            >
              AED {cost.replace('AED ', '')}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
