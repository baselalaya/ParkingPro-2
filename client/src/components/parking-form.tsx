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

  // Pay Later dropdown options
  const countryOptions = [
    { label: 'Dubai', value: 'Dubai' },
    { label: 'Abu Dhabi', value: 'Abu Dhabi' },
    { label: 'Sharjah', value: 'Sharjah' },
    { label: 'Ajman', value: 'Ajman' },
    { label: 'Ras Al Khaimah', value: 'Ras Al Khaimah' },
    { label: 'Fujairah', value: 'Fujairah' },
    { label: 'Umm Al Quwain', value: 'Umm Al Quwain' }
  ];

  const plateCategoryOptions = [
    { label: 'Private', value: 'Private' },
    { label: 'Commercial', value: 'Commercial' },
    { label: 'Government', value: 'Government' },
    { label: 'Taxi', value: 'Taxi' }
  ];

  const finePlateCategoryOptions = [
    { label: 'Consulate', value: 'Consulate' },
    { label: 'Private', value: 'Private' },
    { label: 'Commercial', value: 'Commercial' },
    { label: 'Government', value: 'Government' },
    { label: 'Taxi', value: 'Taxi' }
  ];

  const fineTypeOptions = [
    { label: 'Plate Details', value: 'Plate Details' },
    { label: 'License Number', value: 'License Number' },
    { label: 'Traffic Code Number', value: 'Traffic Code Number' },
    { label: 'Fine Number', value: 'Fine Number' }
  ];

  const plateCodeOptions = [
    { label: 'A', value: 'A' },
    { label: 'B', value: 'B' },
    { label: 'C', value: 'C' },
    { label: 'D', value: 'D' },
    { label: 'E', value: 'E' },
    { label: 'F', value: 'F' },
    { label: 'G', value: 'G' },
    { label: 'H', value: 'H' },
    { label: 'I', value: 'I' },
    { label: 'J', value: 'J' },
    { label: 'K', value: 'K' },
    { label: 'L', value: 'L' },
    { label: 'M', value: 'M' },
    { label: 'N', value: 'N' },
    { label: 'O', value: 'O' },
    { label: 'P', value: 'P' },
    { label: 'Q', value: 'Q' },
    { label: 'R', value: 'R' },
    { label: 'S', value: 'S' },
    { label: 'T', value: 'T' },
    { label: 'U', value: 'U' },
    { label: 'V', value: 'V' },
    { label: 'W', value: 'W' },
    { label: 'X', value: 'X' },
    { label: 'Y', value: 'Y' },
    { label: 'Z', value: 'Z' }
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

  // Pay Later handlers
  const handleCountrySelect = (selectedCountry: string) => {
    setCountry(selectedCountry);
    setShowCountryDropdown(false);
  };

  const handlePlateCategorySelect = (selectedCategory: string) => {
    setPlateCategory(selectedCategory);
    setShowPlateCategoryDropdown(false);
  };

  const handlePlateCodeSelect = (selectedCode: string) => {
    setPlateCode(selectedCode);
    setShowPlateCodeDropdown(false);
  };

  const handlePayLaterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!country || !plateCategory || !plateCode || !plateNumber) return;
    
    setIsSubmitting(true);
    showLoading('Searching for vehicle...');
    
    // Simulate processing
    setTimeout(() => {
      hideLoading();
      setIsSubmitting(false);
    }, 2500);
  };

  // Pay Fines handlers
  const handleFineTypeSelect = (selectedType: string) => {
    setFineType(selectedType);
    setShowFineTypeDropdown(false);
    // Reset all fields when type changes
    setFineCountry('Dubai');
    setFinePlateCategory('Consulate');
    setFinePlateCode('');
    setFinePlateNumber('');
    setLicenseNumber('');
    setTrafficCodeNumber('');
    setFineNumber('');
  };

  const handleFineCountrySelect = (selectedCountry: string) => {
    setFineCountry(selectedCountry);
    setShowFineCountryDropdown(false);
  };

  const handleFinePlateCategorySelect = (selectedCategory: string) => {
    setFinePlateCategory(selectedCategory);
    setShowFinePlateCategoryDropdown(false);
  };

  const handleFinePlateCodeSelect = (selectedCode: string) => {
    setFinePlateCode(selectedCode);
    setShowFinePlateCodeDropdown(false);
  };

  const handlePayFinesSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let isValid = false;
    if (fineType === 'Plate Details') {
      isValid = !!(fineCountry && finePlateCategory && finePlateCode && finePlateNumber);
    } else if (fineType === 'License Number') {
      isValid = !!licenseNumber;
    } else if (fineType === 'Traffic Code Number') {
      isValid = !!trafficCodeNumber;
    } else if (fineType === 'Fine Number') {
      isValid = !!fineNumber;
    }
    
    if (!isValid) return;
    
    setIsSubmitting(true);
    showLoading('Searching for fines...');
    
    // Simulate processing
    setTimeout(() => {
      hideLoading();
      setIsSubmitting(false);
    }, 2500);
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
        {/* Pay Later Tab Content */}
        {activeTab === 'pay-later' && (
          <div className="space-y-6">
            

            {/* Desktop Layout */}
            <div className="hidden lg:block">
              <div className="grid grid-cols-2 gap-6 mb-6">
                {/* Country/Emirate */}
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
                    Country/Emirate
                  </label>
                  <div className="relative">
                    <button
                      type="button"
                      className="w-full p-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 transition-all duration-300 flex items-center justify-between"
                      onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                    >
                      <span>{country}</span>
                      <ChevronDown size={20} className={`text-gray-500 transition-transform duration-200 ${showCountryDropdown ? 'rotate-180' : 'rotate-0'}`} />
                    </button>
                    
                    {showCountryDropdown && (
                      <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-48 overflow-y-auto">
                        {countryOptions.map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 text-sm"
                            onClick={() => handleCountrySelect(option.value)}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Plate Category */}
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
                    Plate Category
                  </label>
                  <div className="relative">
                    <button
                      type="button"
                      className="w-full p-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 transition-all duration-300 flex items-center justify-between"
                      onClick={() => setShowPlateCategoryDropdown(!showPlateCategoryDropdown)}
                    >
                      <span>{plateCategory}</span>
                      <ChevronDown size={20} className={`text-gray-500 transition-transform duration-200 ${showPlateCategoryDropdown ? 'rotate-180' : 'rotate-0'}`} />
                    </button>
                    
                    {showPlateCategoryDropdown && (
                      <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-48 overflow-y-auto">
                        {plateCategoryOptions.map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 text-sm"
                            onClick={() => handlePlateCategorySelect(option.value)}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                {/* Plate Code */}
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
                    Plate Code
                  </label>
                  <div className="relative">
                    <button
                      type="button"
                      className="w-full p-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 transition-all duration-300 flex items-center justify-between"
                      onClick={() => setShowPlateCodeDropdown(!showPlateCodeDropdown)}
                    >
                      <span className={plateCode ? 'text-gray-800' : 'text-gray-500'}>{plateCode || 'Select'}</span>
                      <ChevronDown size={20} className={`text-gray-500 transition-transform duration-200 ${showPlateCodeDropdown ? 'rotate-180' : 'rotate-0'}`} />
                    </button>
                    
                    {showPlateCodeDropdown && (
                      <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-48 overflow-y-auto">
                        {plateCodeOptions.map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 text-sm"
                            onClick={() => handlePlateCodeSelect(option.value)}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Plate Number */}
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
                    Plate Number
                  </label>
                  <motion.input
                    type="text"
                    placeholder="Enter plate number"
                    value={plateNumber}
                    onChange={(e) => setPlateNumber(e.target.value)}
                    className="w-full p-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 placeholder-gray-500 transition-all duration-300"
                    whileFocus={{ scale: 1.01 }}
                  />
                </div>
              </div>
            </div>

            {/* Mobile Layout */}
            <div className="lg:hidden space-y-5">
              {/* Country/Emirate */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
                  Country/Emirate
                </label>
                <div className="relative">
                  <button
                    type="button"
                    className="w-full p-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 transition-all duration-300 flex items-center justify-between"
                    onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                  >
                    <span>{country}</span>
                    <ChevronDown size={20} className={`text-gray-500 transition-transform duration-200 ${showCountryDropdown ? 'rotate-180' : 'rotate-0'}`} />
                  </button>
                  
                  {showCountryDropdown && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-48 overflow-y-auto">
                      {countryOptions.map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 text-sm"
                          onClick={() => handleCountrySelect(option.value)}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Plate Category */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
                  Plate Category
                </label>
                <div className="relative">
                  <button
                    type="button"
                    className="w-full p-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 transition-all duration-300 flex items-center justify-between"
                    onClick={() => setShowPlateCategoryDropdown(!showPlateCategoryDropdown)}
                  >
                    <span>{plateCategory}</span>
                    <ChevronDown size={20} className={`text-gray-500 transition-transform duration-200 ${showPlateCategoryDropdown ? 'rotate-180' : 'rotate-0'}`} />
                  </button>
                  
                  {showPlateCategoryDropdown && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-48 overflow-y-auto">
                      {plateCategoryOptions.map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 text-sm"
                          onClick={() => handlePlateCategorySelect(option.value)}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Plate Code */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
                  Plate Code
                </label>
                <div className="relative">
                  <button
                    type="button"
                    className="w-full p-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 transition-all duration-300 flex items-center justify-between"
                    onClick={() => setShowPlateCodeDropdown(!showPlateCodeDropdown)}
                  >
                    <span className={plateCode ? 'text-gray-800' : 'text-gray-500'}>{plateCode || 'Select'}</span>
                    <ChevronDown size={20} className={`text-gray-500 transition-transform duration-200 ${showPlateCodeDropdown ? 'rotate-180' : 'rotate-0'}`} />
                  </button>
                  
                  {showPlateCodeDropdown && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-48 overflow-y-auto">
                      {plateCodeOptions.map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 text-sm"
                          onClick={() => handlePlateCodeSelect(option.value)}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Plate Number */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
                  Plate Number
                </label>
                <motion.input
                  type="text"
                  placeholder="Enter plate number"
                  value={plateNumber}
                  onChange={(e) => setPlateNumber(e.target.value)}
                  className="w-full p-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 placeholder-gray-500 transition-all duration-300"
                  whileFocus={{ scale: 1.01 }}
                />
              </div>
            </div>

            {/* Search Button */}
            <div className="flex justify-start pt-5 border-t border-gray-100">
              <motion.button
                type="button"
                onClick={handlePayLaterSubmit}
                disabled={!country || !plateCategory || !plateCode || !plateNumber || isSubmitting}
                className="bg-[#005060] text-white px-8 py-3.5 rounded-full font-bold text-sm hover:bg-[#005060]/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-sm"
                whileHover={!isSubmitting && country && plateCategory && plateCode && plateNumber ? { 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                } : {}}
                whileTap={!isSubmitting && country && plateCategory && plateCode && plateNumber ? { scale: 0.98 } : {}}
              >
                {isSubmitting ? (
                  <div className="flex items-center space-x-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                    />
                    <span>Searching...</span>
                  </div>
                ) : (
                  'Search'
                )}
              </motion.button>
            </div>
          </div>
        )}

        {/* Pay Fines Tab Content */}
        {activeTab === 'pay-fines' && (
          <div className="space-y-6">
            {/* Fine Type Dropdown */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
                Search By
              </label>
              <div className="relative">
                <button
                  type="button"
                  className="w-full p-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 transition-all duration-300 flex items-center justify-between"
                  onClick={() => setShowFineTypeDropdown(!showFineTypeDropdown)}
                >
                  <span>{fineType}</span>
                  <ChevronDown size={20} className={`text-gray-500 transition-transform duration-200 ${showFineTypeDropdown ? 'rotate-180' : 'rotate-0'}`} />
                </button>
                
                {showFineTypeDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-48 overflow-y-auto">
                    {fineTypeOptions.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 text-sm"
                        onClick={() => handleFineTypeSelect(option.value)}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Dynamic Content Based on Fine Type */}
            {fineType === 'Plate Details' && (
              <div>
                {/* Desktop Layout */}
                <div className="hidden lg:block">
                  <div className="grid grid-cols-2 gap-6 mb-6">
                    {/* Country/Emirate */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
                        Country/Emirate
                      </label>
                      <div className="relative">
                        <button
                          type="button"
                          className="w-full p-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 transition-all duration-300 flex items-center justify-between"
                          onClick={() => setShowFineCountryDropdown(!showFineCountryDropdown)}
                        >
                          <span>{fineCountry}</span>
                          <ChevronDown size={20} className={`text-gray-500 transition-transform duration-200 ${showFineCountryDropdown ? 'rotate-180' : 'rotate-0'}`} />
                        </button>
                        
                        {showFineCountryDropdown && (
                          <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-48 overflow-y-auto">
                            {countryOptions.map((option) => (
                              <button
                                key={option.value}
                                type="button"
                                className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 text-sm"
                                onClick={() => handleFineCountrySelect(option.value)}
                              >
                                {option.label}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Plate Category */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
                        Plate Category
                      </label>
                      <div className="relative">
                        <button
                          type="button"
                          className="w-full p-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 transition-all duration-300 flex items-center justify-between"
                          onClick={() => setShowFinePlateCategoryDropdown(!showFinePlateCategoryDropdown)}
                        >
                          <span>{finePlateCategory}</span>
                          <ChevronDown size={20} className={`text-gray-500 transition-transform duration-200 ${showFinePlateCategoryDropdown ? 'rotate-180' : 'rotate-0'}`} />
                        </button>
                        
                        {showFinePlateCategoryDropdown && (
                          <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-48 overflow-y-auto">
                            {finePlateCategoryOptions.map((option) => (
                              <button
                                key={option.value}
                                type="button"
                                className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 text-sm"
                                onClick={() => handleFinePlateCategorySelect(option.value)}
                              >
                                {option.label}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 mb-6">
                    {/* Plate Code */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
                        Plate Code
                      </label>
                      <div className="relative">
                        <button
                          type="button"
                          className="w-full p-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 transition-all duration-300 flex items-center justify-between"
                          onClick={() => setShowFinePlateCodeDropdown(!showFinePlateCodeDropdown)}
                        >
                          <span className={finePlateCode ? 'text-gray-800' : 'text-gray-500'}>{finePlateCode || 'Select'}</span>
                          <ChevronDown size={20} className={`text-gray-500 transition-transform duration-200 ${showFinePlateCodeDropdown ? 'rotate-180' : 'rotate-0'}`} />
                        </button>
                        
                        {showFinePlateCodeDropdown && (
                          <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-48 overflow-y-auto">
                            {plateCodeOptions.map((option) => (
                              <button
                                key={option.value}
                                type="button"
                                className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 text-sm"
                                onClick={() => handleFinePlateCodeSelect(option.value)}
                              >
                                {option.label}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Plate Number */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
                        Plate Number
                      </label>
                      <motion.input
                        type="text"
                        placeholder="Enter plate number"
                        value={finePlateNumber}
                        onChange={(e) => setFinePlateNumber(e.target.value)}
                        className="w-full p-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 placeholder-gray-500 transition-all duration-300"
                        whileFocus={{ scale: 1.01 }}
                      />
                    </div>
                  </div>
                </div>

                {/* Mobile Layout */}
                <div className="lg:hidden space-y-5">
                  {/* Country/Emirate */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
                      Country/Emirate
                    </label>
                    <div className="relative">
                      <button
                        type="button"
                        className="w-full p-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 transition-all duration-300 flex items-center justify-between"
                        onClick={() => setShowFineCountryDropdown(!showFineCountryDropdown)}
                      >
                        <span>{fineCountry}</span>
                        <ChevronDown size={20} className={`text-gray-500 transition-transform duration-200 ${showFineCountryDropdown ? 'rotate-180' : 'rotate-0'}`} />
                      </button>
                      
                      {showFineCountryDropdown && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-48 overflow-y-auto">
                          {countryOptions.map((option) => (
                            <button
                              key={option.value}
                              type="button"
                              className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 text-sm"
                              onClick={() => handleFineCountrySelect(option.value)}
                            >
                              {option.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Plate Category */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
                      Plate Category
                    </label>
                    <div className="relative">
                      <button
                        type="button"
                        className="w-full p-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 transition-all duration-300 flex items-center justify-between"
                        onClick={() => setShowFinePlateCategoryDropdown(!showFinePlateCategoryDropdown)}
                      >
                        <span>{finePlateCategory}</span>
                        <ChevronDown size={20} className={`text-gray-500 transition-transform duration-200 ${showFinePlateCategoryDropdown ? 'rotate-180' : 'rotate-0'}`} />
                      </button>
                      
                      {showFinePlateCategoryDropdown && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-48 overflow-y-auto">
                          {finePlateCategoryOptions.map((option) => (
                            <button
                              key={option.value}
                              type="button"
                              className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 text-sm"
                              onClick={() => handleFinePlateCategorySelect(option.value)}
                            >
                              {option.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Plate Code */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
                      Plate Code
                    </label>
                    <div className="relative">
                      <button
                        type="button"
                        className="w-full p-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 transition-all duration-300 flex items-center justify-between"
                        onClick={() => setShowFinePlateCodeDropdown(!showFinePlateCodeDropdown)}
                      >
                        <span className={finePlateCode ? 'text-gray-800' : 'text-gray-500'}>{finePlateCode || 'Select'}</span>
                        <ChevronDown size={20} className={`text-gray-500 transition-transform duration-200 ${showFinePlateCodeDropdown ? 'rotate-180' : 'rotate-0'}`} />
                      </button>
                      
                      {showFinePlateCodeDropdown && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-48 overflow-y-auto">
                          {plateCodeOptions.map((option) => (
                            <button
                              key={option.value}
                              type="button"
                              className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 text-sm"
                              onClick={() => handleFinePlateCodeSelect(option.value)}
                            >
                              {option.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Plate Number */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
                      Plate Number
                    </label>
                    <motion.input
                      type="text"
                      placeholder="Enter plate number"
                      value={finePlateNumber}
                      onChange={(e) => setFinePlateNumber(e.target.value)}
                      className="w-full p-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 placeholder-gray-500 transition-all duration-300"
                      whileFocus={{ scale: 1.01 }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* License Number Content */}
            {fineType === 'License Number' && (
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
                  License Number
                </label>
                <motion.input
                  type="text"
                  placeholder="Enter license number"
                  value={licenseNumber}
                  onChange={(e) => setLicenseNumber(e.target.value)}
                  className="w-full p-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 placeholder-gray-500 transition-all duration-300"
                  whileFocus={{ scale: 1.01 }}
                />
              </div>
            )}

            {/* Traffic Code Number Content */}
            {fineType === 'Traffic Code Number' && (
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
                  Traffic Code Number
                </label>
                <motion.input
                  type="text"
                  placeholder="Enter traffic code number"
                  value={trafficCodeNumber}
                  onChange={(e) => setTrafficCodeNumber(e.target.value)}
                  className="w-full p-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 placeholder-gray-500 transition-all duration-300"
                  whileFocus={{ scale: 1.01 }}
                />
              </div>
            )}

            {/* Fine Number Content */}
            {fineType === 'Fine Number' && (
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-3 text-left">
                  Fine Number
                </label>
                <motion.input
                  type="text"
                  placeholder="Enter fine number"
                  value={fineNumber}
                  onChange={(e) => setFineNumber(e.target.value)}
                  className="w-full p-4 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#005060]/20 text-gray-800 placeholder-gray-500 transition-all duration-300"
                  whileFocus={{ scale: 1.01 }}
                />
              </div>
            )}

            {/* Continue Button and View All Link */}
            <div className="flex items-center justify-between pt-5 border-t border-gray-100">
              <motion.button
                type="button"
                onClick={handlePayFinesSubmit}
                disabled={
                  (fineType === 'Plate Details' && (!fineCountry || !finePlateCategory || !finePlateCode || !finePlateNumber)) ||
                  (fineType === 'License Number' && !licenseNumber) ||
                  (fineType === 'Traffic Code Number' && !trafficCodeNumber) ||
                  (fineType === 'Fine Number' && !fineNumber) ||
                  isSubmitting
                }
                className="bg-[#005060] text-white px-8 py-3.5 rounded-full font-bold text-sm hover:bg-[#005060]/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-sm"
                whileHover={!isSubmitting ? { 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                } : {}}
                whileTap={!isSubmitting ? { scale: 0.98 } : {}}
              >
                {isSubmitting ? (
                  <div className="flex items-center space-x-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                    />
                    <span>Searching...</span>
                  </div>
                ) : (
                  'Continue'
                )}
              </motion.button>

              {/* View All Link */}
              <div className="text-right">
                <div className="text-sm text-gray-500 mb-1">To check all Fine's</div>
                <button 
                  type="button" 
                  className="text-[#005060] font-semibold text-sm hover:text-[#005060]/80 transition-colors duration-200 flex items-center space-x-1"
                >
                  <span>View All</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#005060]">
                    <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Pay for Parking Tab Content */}
        {activeTab === 'pay-parking' && (
          <div>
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
        )}
      </div>
    </motion.div>
  );
}
