import { useState } from "react";
import { motion } from "framer-motion";
import { Car, Clock, ChevronDown, Plus, Minus } from "lucide-react";

function ParkingFormCompact() {
  const [activeTab, setActiveTab] = useState('pay-parking');
  const [zoneCode, setZoneCode] = useState('');
  const [duration, setDuration] = useState('');
  const [showDurationDropdown, setShowDurationDropdown] = useState(false);
  const [cost, setCost] = useState('--');
  const [isSubmitting, setIsSubmitting] = useState(false);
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
      className="bg-white/95 backdrop-blur-lg rounded-2xl border border-gray-100 w-full max-w-2xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Compact Header with Tabs */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[var(--parkin-primary-blue)] rounded-lg flex items-center justify-center">
              <Car className="w-4 h-4 text-white" />
            </div>
            <h3 className="text-lg font-bold text-[var(--parkin-dark-gray)]">
              Quick Parking
            </h3>
          </div>
        </div>

        {/* Compact Tab Navigation */}
        <div className="flex bg-gray-50 rounded-xl p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 px-3 py-2 text-xs font-medium rounded-lg transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-white text-[var(--parkin-primary-blue)] shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Dynamic Content Area */}
      <motion.div 
        className="p-4"
        layout
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        {/* Pay for Parking Tab */}
        {activeTab === 'pay-parking' && (
          <motion.form 
            onSubmit={handleSubmit}
            className="space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {/* Zone Code and Duration Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Zone Code Input */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Zone Code
                </label>
                <input
                  type="text"
                  value={zoneCode}
                  onChange={(e) => setZoneCode(e.target.value.toUpperCase())}
                  placeholder="e.g. A001"
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--parkin-primary-blue)]/20 focus:border-[var(--parkin-primary-blue)] transition-colors"
                />
              </div>

              {/* Duration Dropdown */}
              <div className="relative">
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Duration
                </label>
                <button
                  type="button"
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--parkin-primary-blue)]/20 focus:border-[var(--parkin-primary-blue)] transition-colors flex items-center justify-between text-left"
                  onClick={() => setShowDurationDropdown(!showDurationDropdown)}
                >
                  <span className={duration ? 'text-gray-800' : 'text-gray-500'}>
                    {duration ? durations.find(d => d.value === duration)?.label : 'Select duration'}
                  </span>
                  <ChevronDown size={16} className={`text-gray-500 transition-transform duration-200 ${showDurationDropdown ? 'rotate-180' : 'rotate-0'}`} />
                </button>
                
                {showDurationDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-[9999] max-h-60 overflow-y-auto">
                    {durations.map((dur) => (
                      <button
                        key={dur.value}
                        type="button"
                        className="w-full px-3 py-2 text-left hover:bg-gray-50 transition-colors duration-200 flex justify-between items-center text-sm first:rounded-t-lg last:rounded-b-lg"
                        onClick={() => {
                          setDuration(dur.value);
                          setCost(dur.price);
                          setShowDurationDropdown(false);
                        }}
                      >
                        <span>{dur.label}</span>
                        <span className="font-semibold text-[var(--parkin-primary-blue)]">{dur.price}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Start Time */}
            <div className="relative">
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Start Time
              </label>
              <button
                type="button"
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--parkin-primary-blue)]/20 focus:border-[var(--parkin-primary-blue)] transition-colors flex items-center justify-between text-left"
                onClick={() => setShowStartTimeDropdown(!showStartTimeDropdown)}
              >
                <span className="text-gray-800">
                  {startTimeOptions.find(option => option.value === startTime)?.label}
                </span>
                <ChevronDown size={16} className={`text-gray-500 transition-transform duration-200 ${showStartTimeDropdown ? 'rotate-180' : 'rotate-0'}`} />
              </button>
              
              {showStartTimeDropdown && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-[9999] max-h-60 overflow-y-auto">
                  {startTimeOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      className="w-full px-3 py-2 text-left hover:bg-gray-50 transition-colors duration-200 text-sm first:rounded-t-lg last:rounded-b-lg"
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

            {/* Submit Button and Cost */}
            <div className="flex flex-col sm:flex-row gap-3 items-center justify-between pt-2">
              <motion.button
                type="submit"
                disabled={!zoneCode || !duration || isSubmitting}
                className={`w-full sm:w-auto px-6 py-2 rounded-lg font-bold text-sm transition-all duration-300 ${
                  zoneCode && duration && !isSubmitting
                    ? 'bg-[var(--parkin-primary-blue)] text-white hover:bg-[var(--parkin-primary-blue)]/90 cursor-pointer'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
                whileHover={!isSubmitting && zoneCode && duration ? { 
                  scale: 1.02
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
                <div className="text-xs text-gray-500 mb-1">Total Cost:</div>
                <motion.div 
                  className="text-lg font-bold text-[var(--parkin-primary-blue)]"
                  animate={cost !== '--' ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  AED {cost.replace('AED ', '')}
                </motion.div>
              </div>
            </div>
          </motion.form>
        )}

        {/* Pay Later Tab */}
        {activeTab === 'pay-later' && (
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center py-6">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Clock className="w-6 h-6 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Pay Later</h3>
              <p className="text-sm text-gray-600">
                Schedule your parking payment for a future time. Perfect for planned trips and regular commutes.
              </p>
            </div>
          </motion.div>
        )}

        {/* Pay Fines Tab */}
        {activeTab === 'pay-fines' && (
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center py-6">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Plus className="w-6 h-6 text-red-500 rotate-45" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Pay Fines</h3>
              <p className="text-sm text-gray-600">
                Quickly pay outstanding parking fines using your plate number, license, or fine reference number.
              </p>
            </div>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default ParkingFormCompact;