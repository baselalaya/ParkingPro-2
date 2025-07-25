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
      className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl border border-gray-100 overflow-hidden max-w-md mx-auto"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
    >
      {/* Pill Tab Navigation */}
      <div className="p-4 pb-2">
        <div className="bg-[var(--parkin-primary-blue)] rounded-full p-1.5 flex space-x-1">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              className={`flex-1 py-3 px-3 text-xs sm:text-sm font-bold rounded-full transition-all duration-300 text-center min-w-0 ${
                activeTab === tab.id
                  ? 'bg-white text-[var(--parkin-primary-blue)] shadow-lg'
                  : 'text-white/90 hover:text-white hover:bg-white/15'
              }`}
              onClick={() => setActiveTab(tab.id)}
              whileHover={activeTab !== tab.id ? { 
                scale: 1.02, 
                backgroundColor: "rgba(255, 255, 255, 0.15)" 
              } : {}}
              whileTap={{ scale: 0.98 }}
            >
              <span className="whitespace-nowrap overflow-hidden text-ellipsis">
                {tab.label}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <div className="px-6 pb-6 space-y-6">
        {/* Parking Zone */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-3">
            Parking Zone
          </label>
          <div className="relative">
            <motion.input
              type="text"
              placeholder="Enter Your Zone Code"
              value={zoneCode}
              onChange={(e) => setZoneCode(e.target.value)}
              className="w-full pl-4 pr-12 py-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[var(--parkin-primary-blue)]/20 text-gray-800 placeholder-gray-500 transition-all duration-300"
              whileFocus={{ 
                scale: 1.01
              }}
            />
            <motion.div
              className="absolute right-4 top-1/2 transform -translate-y-1/2"
              whileHover={{ scale: 1.1 }}
            >
              <MapPin size={20} className="text-[var(--parkin-primary-blue)]" />
            </motion.div>
          </div>
        </div>

        {/* Duration */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-3">
            Duration
          </label>
          <div className="flex space-x-3">
            {/* Duration Dropdown */}
            <div className="flex-1 relative">
              <motion.button
                type="button"
                className="w-full px-4 py-4 bg-gray-50 border-0 rounded-xl text-left text-gray-500 focus:bg-white focus:ring-2 focus:ring-[var(--parkin-primary-blue)]/20 transition-all duration-300 flex items-center justify-between"
                onClick={() => setShowDurationDropdown(!showDurationDropdown)}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <span className="text-gray-800">{duration ? durations.find(d => d.value === duration)?.label : 'Select duration'}</span>
                <motion.div
                  animate={{ rotate: showDurationDropdown ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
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
                        <span className="text-[var(--parkin-primary-blue)] font-semibold">{dur.price}</span>
                      </motion.button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Now Button */}
            <motion.button
              type="button"
              className="px-6 py-4 border-2 border-[var(--parkin-primary-blue)] text-[var(--parkin-primary-blue)] rounded-full font-semibold hover:bg-[var(--parkin-primary-blue)] hover:text-white transition-all duration-300 flex items-center space-x-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowNowOption(true)}
            >
              <Clock size={18} />
              <span>Now</span>
            </motion.button>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex items-center justify-between pt-4">
          {/* Continue Button */}
          <motion.button
            type="submit"
            onClick={handleSubmit}
            disabled={!zoneCode || !duration || isSubmitting}
            className="bg-[var(--parkin-primary-blue)] text-white px-8 py-3 rounded-full font-bold text-sm hover:bg-[var(--parkin-primary-blue)]/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-sm"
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
              className="text-2xl font-bold text-[var(--parkin-primary-blue)]"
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
