import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Clock, CreditCard, Calendar, CheckCircle } from "lucide-react";

function ParkingWidgetModern() {
  const [activeTab, setActiveTab] = useState('pay-parking');
  const [zoneCode, setZoneCode] = useState('');
  const [selectedDuration, setSelectedDuration] = useState('');
  const [startNow, setStartNow] = useState(true);
  const [startTime, setStartTime] = useState('');
  const [cost, setCost] = useState('--');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const tabs = [
    { id: 'pay-parking', label: 'Pay for Parking', icon: MapPin },
    { id: 'pay-later', label: 'Pay Later', icon: Calendar },
    { id: 'pay-fines', label: 'Pay Fines', icon: CreditCard }
  ];

  const durations = [
    { label: '15 min', value: '15min', price: 'AED 2.00' },
    { label: '30 min', value: '30min', price: 'AED 3.00' },
    { label: '1 hr', value: '1h', price: 'AED 5.00' },
    { label: '2 hrs', value: '2h', price: 'AED 10.00' },
    { label: '4 hrs', value: '4h', price: 'AED 18.00' },
    { label: 'All day', value: 'allday', price: 'AED 35.00' }
  ];

  const handleZoneCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.toUpperCase();
    // Enforce A### pattern
    if (value.length > 0 && !value.startsWith('A')) {
      value = 'A' + value;
    }
    if (value.length > 4) {
      value = value.slice(0, 4);
    }
    setZoneCode(value);
  };

  const handleDurationSelect = (duration: typeof durations[0]) => {
    setSelectedDuration(duration.value);
    setCost(duration.price);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!zoneCode || !selectedDuration) return;
    
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    
    console.log('Parking payment submitted:', { zoneCode, selectedDuration, cost });
  };

  return (
    <motion.div 
      className="bg-white/60 backdrop-blur-xl rounded-2xl shadow-xl p-6 w-full max-w-[600px] mx-auto"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Header Tabs */}
      <div className="flex gap-2 p-1 bg-gray-100/80 rounded-full mb-6">
        {tabs.map((tab) => {
          const IconComponent = tab.icon;
          return (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-[#00C49A] to-[#008B74] text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-white/50'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <IconComponent size={16} />
              <span className="hidden sm:inline">{tab.label}</span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {/* Pay for Parking Tab */}
        {activeTab === 'pay-parking' && (
          <motion.form 
            key="pay-parking"
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Zone Code Input */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Zone Code
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={zoneCode}
                  onChange={handleZoneCodeChange}
                  placeholder="Enter Zone Code (e.g. A123)"
                  className="w-full pl-11 pr-4 py-3 text-base border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#00C49A]/30 focus:border-[#00C49A] transition-all duration-300 bg-white/80 backdrop-blur-sm"
                  maxLength={4}
                />
              </div>
            </div>

            {/* Duration Chips */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Duration
              </label>
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide" style={{ scrollSnapType: 'x mandatory' }}>
                {durations.map((duration) => (
                  <motion.button
                    key={duration.value}
                    type="button"
                    onClick={() => handleDurationSelect(duration)}
                    className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                      selectedDuration === duration.value
                        ? 'bg-gradient-to-r from-[#00C49A] to-[#008B74] text-white shadow-lg'
                        : 'bg-white/80 text-gray-700 border border-gray-200 hover:border-[#00C49A] hover:bg-[#00C49A]/10'
                    }`}
                    style={{ scrollSnapAlign: 'start' }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="flex flex-col items-center">
                      <span>{duration.label}</span>
                      <span className="text-xs opacity-80">{duration.price}</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Start Time Toggle */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Start Time
              </label>
              <div className="flex items-center gap-4">
                <motion.button
                  type="button"
                  onClick={() => setStartNow(!startNow)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all duration-300 ${
                    startNow
                      ? 'bg-gradient-to-r from-[#00C49A] to-[#008B74] text-white'
                      : 'bg-white/80 text-gray-700 border border-gray-200'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Clock size={16} />
                  <span className="font-medium">Start Now</span>
                  {startNow && <CheckCircle size={16} />}
                </motion.button>
                
                {!startNow && (
                  <motion.input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#00C49A]/30 focus:border-[#00C49A] transition-all duration-300 bg-white/80 backdrop-blur-sm"
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                  />
                )}
              </div>
            </div>

            {/* Cost and Submit */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200/50">
              <div>
                <div className="text-sm text-gray-500 mb-1">Total Cost</div>
                <motion.div 
                  className="text-2xl font-bold text-[#008B74]"
                  animate={cost !== '--' ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  AED {cost.replace('AED ', '')}
                </motion.div>
              </div>

              <motion.button
                type="submit"
                disabled={!zoneCode || !selectedDuration || isSubmitting}
                className={`px-8 py-3 rounded-xl font-bold text-base transition-all duration-300 ${
                  zoneCode && selectedDuration && !isSubmitting
                    ? 'bg-gradient-to-r from-[#00C49A] to-[#008B74] text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
                whileHover={!isSubmitting && zoneCode && selectedDuration ? { 
                  scale: 1.05,
                  boxShadow: "0 10px 30px rgba(0, 196, 154, 0.3)"
                } : {}}
                whileTap={!isSubmitting && zoneCode && selectedDuration ? { 
                  scale: 0.95
                } : {}}
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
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
            </div>
          </motion.form>
        )}

        {/* Pay Later Tab */}
        {activeTab === 'pay-later' && (
          <motion.div 
            key="pay-later"
            className="text-center py-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="w-16 h-16 bg-gradient-to-r from-[#00C49A] to-[#008B74] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Schedule Payment</h3>
            <p className="text-gray-600 mb-6 max-w-sm mx-auto">
              Set up future parking payments for your regular routes and save time.
            </p>
            <motion.button
              className="px-8 py-3 bg-gradient-to-r from-[#00C49A] to-[#008B74] text-white rounded-xl font-bold transition-all duration-300 shadow-lg"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(0, 196, 154, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              Schedule Payment
            </motion.button>
          </motion.div>
        )}

        {/* Pay Fines Tab */}
        {activeTab === 'pay-fines' && (
          <motion.div 
            key="pay-fines"
            className="text-center py-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="w-16 h-16 bg-gradient-to-r from-[#FF6B6B] to-[#EE5A24] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <CreditCard className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Pay Outstanding Fines</h3>
            <p className="text-gray-600 mb-6 max-w-sm mx-auto">
              Quickly resolve parking violations using your license plate or fine number.
            </p>
            <motion.button
              className="px-8 py-3 bg-gradient-to-r from-[#FF6B6B] to-[#EE5A24] text-white rounded-xl font-bold transition-all duration-300 shadow-lg"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(255, 107, 107, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              Pay Fines
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </motion.div>
  );
}

export default ParkingWidgetModern;