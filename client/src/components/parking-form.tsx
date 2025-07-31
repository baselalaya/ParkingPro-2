import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLoading } from '@/contexts/LoadingContext';
import { MapPin, Clock, ChevronDown } from 'lucide-react';

export default function ParkingForm() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState('pay-parking');
  const [zoneCode, setZoneCode] = useState('');
  const [duration, setDuration] = useState('');
  const [showDurationDropdown, setShowDurationDropdown] = useState(false);
  const [cost, setCost] = useState('--');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showNowOption, setShowNowOption] = useState(false);
  const [showStartTimeDropdown, setShowStartTimeDropdown] = useState(false);
  const [startTime, setStartTime] = useState('now');
  
  // Pay Later tab state
  const [country, setCountry] = useState('Dubai');
  const [plateCategory, setPlateCategory] = useState('Private');
  const [plateCode, setPlateCode] = useState('');
  const [plateNumber, setPlateNumber] = useState('');
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [showPlateCategoryDropdown, setShowPlateCategoryDropdown] = useState(false);
  const [showPlateCodeDropdown, setShowPlateCodeDropdown] = useState(false);
  
  // Pay Fines tab state
  const [fineType, setFineType] = useState('Plate Details');
  const [fineCountry, setFineCountry] = useState('Dubai');
  const [finePlateCategory, setFinePlateCategory] = useState('Consulate');
  const [finePlateCode, setFinePlateCode] = useState('');
  const [finePlateNumber, setFinePlateNumber] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [trafficCodeNumber, setTrafficCodeNumber] = useState('');
  const [fineNumber, setFineNumber] = useState('');
  const [showFineTypeDropdown, setShowFineTypeDropdown] = useState(false);
  const [showFineCountryDropdown, setShowFineCountryDropdown] = useState(false);
  const [showFinePlateCategoryDropdown, setShowFinePlateCategoryDropdown] = useState(false);
  const [showFinePlateCodeDropdown, setShowFinePlateCodeDropdown] = useState(false);
  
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

  return (
    <motion.div 
      className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl border border-gray-100 w-full max-w-3xl mx-auto"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
    >
      {/* Collapsed Header */}
      {!isExpanded && (
        <motion.div 
          className="p-4 sm:p-6 cursor-pointer"
          onClick={() => setIsExpanded(true)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[var(--parkin-primary-blue)] rounded-full flex items-center justify-center">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[var(--parkin-dark-gray)]">Quick Parking</h3>
                <p className="text-xs sm:text-sm text-[var(--text-light)]">Pay for parking, fines, or subscriptions</p>
              </div>
            </div>
            <motion.div
              animate={{ rotate: 0 }}
              whileHover={{ rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--parkin-primary-blue)]" />
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* Expanded Form */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Collapse Button */}
            <div className="p-4 sm:p-5 pb-0 flex justify-between items-center">
              <h3 className="text-base sm:text-lg font-bold text-[var(--parkin-dark-gray)]">Quick Parking</h3>
              <button
                onClick={() => setIsExpanded(false)}
                className="w-7 h-7 sm:w-8 sm:h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600 rotate-180" />
              </button>
            </div>

            {/* Pill Tab Navigation */}
            <div className="p-4 sm:p-5 pb-0">
              <div className="bg-[#005060] rounded-full p-1 flex mb-4 sm:mb-6">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    className={`flex-1 py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm font-bold rounded-full transition-all duration-300 text-center ${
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
            <div className="px-4 sm:px-5 pb-4 sm:pb-5">
              {/* Pay for Parking Tab Content */}
              {activeTab === 'pay-parking' && (
                <form className="space-y-4 sm:space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                    {/* Zone Code */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-800 mb-2 sm:mb-3">
                        Zone Code
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <input
                          type="text"
                          placeholder="Enter zone code"
                          value={zoneCode}
                          onChange={(e) => setZoneCode(e.target.value.toUpperCase())}
                          maxLength={4}
                          className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 placeholder-gray-500 transition-all duration-300 text-sm sm:text-base"
                        />
                      </div>
                    </div>

                    {/* Duration */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-800 mb-2 sm:mb-3">
                        Duration
                      </label>
                      <div className="relative">
                        <button
                          type="button"
                          className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 transition-all duration-300 flex items-center justify-between text-left text-sm sm:text-base"
                          onClick={() => setShowDurationDropdown(!showDurationDropdown)}
                        >
                          <Clock className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                          <span className={duration ? 'text-gray-800' : 'text-gray-500'}>
                            {duration ? durations.find(d => d.value === duration)?.label : 'Select duration'}
                          </span>
                          <ChevronDown size={18} className={`text-gray-500 transition-transform duration-200 ${showDurationDropdown ? 'rotate-180' : 'rotate-0'}`} />
                        </button>
                        
                        {showDurationDropdown && (
                          <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-[9999] max-h-60 overflow-y-auto">
                            {durations.map((dur) => (
                              <button
                                key={dur.value}
                                type="button"
                                className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 flex justify-between items-center first:rounded-t-xl last:rounded-b-xl"
                                onClick={() => {
                                  setDuration(dur.value);
                                  setCost(dur.price);
                                  setShowDurationDropdown(false);
                                }}
                              >
                                <span className="text-sm">{dur.label}</span>
                                <span className="text-sm font-semibold text-[#005060]">{dur.price}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Submit Button and Cost */}
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-between">
                    <motion.button
                      type="submit"
                      disabled={!zoneCode || !duration || isSubmitting}
                      className={`w-full sm:w-auto px-6 sm:px-8 py-3 rounded-full font-bold text-sm shadow-sm transition-all duration-300 ${
                        zoneCode && duration && !isSubmitting
                          ? 'bg-[#005060] text-white hover:shadow-lg cursor-pointer'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                      whileHover={!isSubmitting && zoneCode && duration ? { 
                        scale: 1.02,
                        boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                      } : {}}
                      whileTap={!isSubmitting && zoneCode && duration ? { scale: 0.98 } : {}}
                    >
                      {isSubmitting ? (
                        <div className="flex items-center justify-center space-x-2">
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
                    <div className="text-center sm:text-right">
                      <div className="text-xs sm:text-sm text-gray-500 mb-1">Total Cost:</div>
                      <motion.div 
                        className="text-xl sm:text-2xl font-bold text-[#005060]"
                        animate={cost !== '--' ? { scale: [1, 1.1, 1] } : {}}
                        transition={{ duration: 0.3 }}
                      >
                        AED {cost.replace('AED ', '')}
                      </motion.div>
                    </div>
                  </div>
                </form>
              )}

              {/* Placeholder for other tabs */}
              {activeTab === 'pay-later' && (
                <div className="text-center py-8 text-gray-500">
                  Pay Later functionality coming soon...
                </div>
              )}

              {activeTab === 'pay-fines' && (
                <div className="text-center py-8 text-gray-500">
                  Pay Fines functionality coming soon...
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}