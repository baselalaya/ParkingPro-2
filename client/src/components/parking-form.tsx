import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function ParkingForm() {
  const [duration, setDuration] = useState('1 Hour');
  const [cost, setCost] = useState('AED 5.00');

  const rates = {
    '1 Hour': 'AED 5.00',
    '2 Hours': 'AED 10.00',
    '4 Hours': 'AED 18.00',
    'All Day': 'AED 35.00'
  };

  useEffect(() => {
    setCost(rates[duration as keyof typeof rates] || 'AED 5.00');
  }, [duration]);

  return (
    <motion.div 
      className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-gray-100"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
    >
      <motion.h3 
        className="text-2xl font-bold text-gray-800 mb-6 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        Find Your Parking Spot
      </motion.h3>
      
      <form className="space-y-6">
        {/* Location Input */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
          <div className="relative">
            <motion.input 
              type="text" 
              placeholder="Enter destination or area"
              className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-primary focus:border-transparent transition-all duration-300"
              whileFocus={{ 
                scale: 1.02,
                boxShadow: "0 0 0 3px rgba(0, 173, 181, 0.1)"
              }}
              transition={{ duration: 0.2 }}
            />
            <motion.i 
              className="fas fa-map-marker-alt absolute left-4 top-1/2 transform -translate-y-1/2 text-teal-primary"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </div>

        {/* Date/Time Inputs */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
            <input 
              type="date" 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-primary focus:border-transparent transition-all duration-300"
              defaultValue={new Date().toISOString().split('T')[0]}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
            <input 
              type="time" 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-primary focus:border-transparent transition-all duration-300"
              defaultValue={new Date().toTimeString().slice(0, 5)}
            />
          </div>
        </div>

        {/* Duration */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Parking Duration</label>
          <select 
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-primary focus:border-transparent transition-all duration-300"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          >
            <option>1 Hour</option>
            <option>2 Hours</option>
            <option>4 Hours</option>
            <option>All Day</option>
          </select>
        </div>

        {/* Live Calculator */}
        <motion.div 
          className="bg-teal-50 rounded-lg p-4 border border-teal-100"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 0.5 }}
          key={cost}
        >
          <div className="flex justify-between items-center">
            <span className="text-gray-700 font-medium">Estimated Cost:</span>
            <motion.span 
              className="text-2xl font-bold text-teal-primary"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.3 }}
            >
              {cost}
            </motion.span>
          </div>
        </motion.div>

        {/* Search Button */}
        <motion.button 
          type="submit" 
          className="w-full bg-primary-400 text-white py-4 rounded-full text-lg font-semibold transform transition-all duration-300 group relative overflow-hidden shadow-sm"
          whileHover={{ 
            scale: 1.02,
            boxShadow: "0 12px 35px rgba(0, 80, 96, 0.3)"
          }}
          whileTap={{ 
            scale: 0.98,
            boxShadow: "0 6px 20px rgba(0, 80, 96, 0.2)"
          }}
        >
          <motion.i 
            className="fas fa-search mr-2"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          Find Parking Spots
        </motion.button>
      </form>
    </motion.div>
  );
}
