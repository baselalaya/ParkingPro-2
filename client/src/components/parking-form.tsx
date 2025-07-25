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
  const [showStartTimeDropdown, setShowStartTimeDropdown] = useState(false);
  const [startTime, setStartTime] = useState('now');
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

  const startTimeOptions = [
    { label: 'Start Now', value: 'now' },
    { label: 'Start in 15 min', value: '15min' },
    { label: 'Start in 30 min', value: '30min' },
    { label: 'Start in 1 hour', value: '1hour' },
    { label: 'Start in 2 hours', value: '2hours' }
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

  const handleStartTimeSelect = (selectedTime: string) => {
    setStartTime(selectedTime);
    setShowStartTimeDropdown(false);
  };

  return (
    <motion.div 
      className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl border border-gray-100 overflow-hidden w-full max-w-3xl mx-auto"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
    >
      {/* Pill Tab Navigation */}
      <div className="p-5 pb-0">
        <div className="bg-[#005060] rounded-full p-1 flex mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`flex-1 py-3 px-4 text-sm font-bold rounded-full transition-all duration-300 text-center ${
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
      <div className="px-5 pb-5">
        {/* Desktop: Optimized Layout */}
        <div className="hidden lg:block mb-6">
          {/* Parking Zone and Start Now Side by Side */}
          <div className="flex gap-4 items-end mb-6">
            <div className="flex-1">
              <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
                Parking Zone
              </label>
              <div className="relative">
                <motion.input
                  type="text"
                  placeholder="Enter Your Zone Code"
                  value={zoneCode}
                  onChange={(e) => setZoneCode(e.target.value)}
                  className="w-full pl-4 pr-12 py-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 placeholder-gray-500 transition-all duration-300"
                  whileFocus={{ scale: 1.01 }}
                />
                <motion.div
                  className="absolute right-4 top-1/2 transform -translate-y-1/2"
                  whileHover={{ scale: 1.1 }}
                >
                  <MapPin size={20} className="text-[#005060]" />
                </motion.div>
              </div>
            </div>
            
            <div className="relative">
              <button
                type="button"
                className="px-8 py-4 border-2 border-[#005060] text-[#005060] rounded-xl font-semibold hover:bg-[#005060] hover:text-white transition-all duration-300 flex items-center justify-center space-x-2 text-sm min-w-[180px]"
                onClick={() => setShowStartTimeDropdown(!showStartTimeDropdown)}
              >
                <Clock size={16} />
                <span>{startTimeOptions.find(opt => opt.value === startTime)?.label || 'Start Now'}</span>
                <div className={`transition-transform duration-200 ${showStartTimeDropdown ? 'rotate-180' : 'rotate-0'}`}>
                  <ChevronDown size={16} />
                </div>
              </button>
              
              {/* Start Time Dropdown Menu */}
              {showStartTimeDropdown && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">
                  {startTimeOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 text-sm"
                      onClick={() => handleStartTimeSelect(option.value)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          
          {/* Duration Selection */}
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
              Duration & Start Time
            </label>
            <div className="grid grid-cols-5 gap-2">
              {durations.map((dur) => (
                <motion.button
                  key={dur.value}
                  type="button"
                  className={`px-2 py-3 rounded-lg text-xs font-medium transition-all duration-200 border ${
                    duration === dur.value
                      ? 'bg-[#005060] text-white border-[#005060] shadow-sm'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-[#005060]/30 hover:bg-gray-50'
                  }`}
                  onClick={() => handleDurationSelect(dur.value)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="text-center">
                    <div className="font-medium">{dur.label}</div>
                    <div className="font-bold">{dur.price}</div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: Stacked Layout */}
        <div className="lg:hidden space-y-5 mb-6">
          {/* Parking Zone */}
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
              Parking Zone
            </label>
            <div className="relative">
              <motion.input
                type="text"
                placeholder="Enter Your Zone Code"
                value={zoneCode}
                onChange={(e) => setZoneCode(e.target.value)}
                className="w-full pl-4 pr-12 py-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 placeholder-gray-500 transition-all duration-300"
                whileFocus={{ scale: 1.01 }}
              />
              <motion.div
                className="absolute right-4 top-1/2 transform -translate-y-1/2"
                whileHover={{ scale: 1.1 }}
              >
                <MapPin size={20} className="text-[#005060]" />
              </motion.div>
            </div>
          </div>

          {/* Duration Selection - Mobile */}
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
              Duration & Start Time
            </label>
            <div className="grid grid-cols-2 gap-2 mb-3">
              {durations.map((dur) => (
                <motion.button
                  key={dur.value}
                  type="button"
                  className={`px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 border ${
                    duration === dur.value
                      ? 'bg-[#005060] text-white border-[#005060] shadow-sm'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-[#005060]/30 hover:bg-gray-50'
                  }`}
                  onClick={() => handleDurationSelect(dur.value)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="text-center">
                    <div className="text-xs font-medium">{dur.label}</div>
                    <div className="text-xs font-bold mt-1">{dur.price}</div>
                  </div>
                </motion.button>
              ))}
            </div>
            <div className="relative">
              <button
                type="button"
                className="w-full py-3 border-2 border-[#005060] text-[#005060] rounded-xl font-semibold hover:bg-[#005060] hover:text-white transition-all duration-300 flex items-center justify-center space-x-2"
                onClick={() => setShowStartTimeDropdown(!showStartTimeDropdown)}
              >
                <Clock size={18} />
                <span>{startTimeOptions.find(opt => opt.value === startTime)?.label || 'Start Now'}</span>
                <div className={`transition-transform duration-200 ${showStartTimeDropdown ? 'rotate-180' : 'rotate-0'}`}>
                  <ChevronDown size={16} />
                </div>
              </button>
              
              {/* Start Time Dropdown Menu - Mobile */}
              {showStartTimeDropdown && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">
                  {startTimeOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200"
                      onClick={() => handleStartTimeSelect(option.value)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex items-center justify-between pt-5 border-t border-gray-100">
          <motion.button
            type="submit"
            onClick={handleSubmit}
            disabled={!zoneCode || !duration || isSubmitting}
            className="bg-[#005060] text-white px-8 py-3.5 rounded-full font-bold text-sm hover:bg-[#005060]/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-sm"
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
            <div className="text-sm text-gray-500 mb-1">Total Cost:</div>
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
