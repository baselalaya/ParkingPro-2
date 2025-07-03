import { motion } from "framer-motion";
import { Car, Camera, CreditCard, CheckCircle, Clock, MapPin } from "lucide-react";
import vehicleIcon from "@/assets/vehicle.svg";

export default function DemoLight() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50 p-4">
      {/* Header */}
      <motion.div 
        className="text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl font-bold bg-gradient-to-r from-[#005060] to-[#00DAB2] bg-clip-text text-transparent mb-2">
          Parkin Autopay
        </h1>
        <p className="text-gray-600 text-lg">Smart Parking Made Simple</p>
      </motion.div>

      {/* Main Demo Container */}
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {/* Animated Background Pattern */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-cyan-50/30">
            <div className="absolute inset-0 opacity-20">
              <div className="w-full h-full bg-repeat" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23005060' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
              }}></div>
            </div>
          </div>

          {/* Premium Road Surface */}
          <div className="relative h-96 bg-gradient-to-b from-gray-100 to-gray-200 overflow-hidden">
            {/* Road Lines */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"
                animate={{ 
                  opacity: [0.6, 1, 0.6],
                  scaleX: [0.8, 1.2, 0.8]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </div>

            {/* Side Lane Markers */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-white opacity-40"></div>
            <div className="absolute right-8 top-0 bottom-0 w-0.5 bg-white opacity-40"></div>

            {/* Floating Elements */}
            <motion.div
              className="absolute top-8 left-8 w-4 h-4 bg-[#00DAB2] rounded-full"
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.8, 0.3]
              }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            />
            <motion.div
              className="absolute top-12 right-12 w-3 h-3 bg-[#005060] rounded-full"
              animate={{ 
                scale: [1, 1.3, 1],
                opacity: [0.4, 0.9, 0.4]
              }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
            />

            {/* Premium Vehicle Animation */}
            <motion.div
              className="absolute bottom-20 left-4 w-20 h-12 z-10"
              initial={{ x: -100, opacity: 0 }}
              animate={{ 
                x: [0, 280, 280, 280, 400],
                opacity: [0, 1, 1, 1, 0]
              }}
              transition={{ 
                duration: 12, 
                repeat: Infinity, 
                times: [0, 0.3, 0.5, 0.8, 1],
                ease: "easeInOut"
              }}
            >
              <img 
                src={vehicleIcon} 
                alt="Smart Vehicle" 
                className="w-full h-full filter drop-shadow-lg"
              />
              {/* Vehicle Glow Effect */}
              <motion.div
                className="absolute inset-0 bg-[#00DAB2] rounded-lg opacity-20 blur-sm"
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.2, 0.4, 0.2]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>

            {/* Floating Camera */}
            <motion.div
              className="absolute top-8 left-1/2 transform -translate-x-1/2 w-16 h-12 bg-white rounded-xl shadow-xl border-2 border-[#005060]/20 z-20"
              animate={{ 
                y: [0, -5, 0],
                rotateY: [0, 5, -5, 0]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Camera Lens */}
              <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-br from-[#00DAB2] to-[#005060] rounded-full shadow-lg">
                <div className="absolute inset-1 bg-gradient-to-br from-[#005060] to-black rounded-full">
                  <motion.div 
                    className="absolute top-1 left-1 w-2 h-2 bg-white rounded-full"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
              </div>
              
              {/* Status Indicator */}
              <motion.div
                className="absolute top-1 right-1 w-2 h-2 rounded-full"
                animate={{
                  backgroundColor: ["#ef4444", "#00DAB2", "#ef4444"],
                  boxShadow: [
                    "0 0 4px #ef4444",
                    "0 0 8px #00DAB2",
                    "0 0 4px #ef4444"
                  ]
                }}
                transition={{ duration: 2, delay: 2, repeat: Infinity, repeatDelay: 8 }}
              />
              
              {/* Brand Label */}
              <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 text-[6px] text-[#005060] font-bold">
                PARKIN
              </div>
            </motion.div>

            {/* Parking Zone Indicator */}
            <motion.div
              className="absolute bottom-8 right-16 flex items-center space-x-2 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
            >
              <MapPin className="w-4 h-4 text-[#005060]" />
              <span className="text-xs font-medium text-[#005060]">Zone A</span>
            </motion.div>
          </div>

          {/* Smart Notifications */}
          <div className="relative">
            {/* Entry Notification */}
            <motion.div
              className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-4 shadow-xl border border-green-200 w-64 max-w-[calc(100%-2rem)] z-30"
              initial={{ opacity: 0, y: -10, scale: 0.9 }}
              animate={{ 
                opacity: [0, 1, 1, 0],
                y: [-10, 0, 0, -10],
                scale: [0.9, 1, 1, 0.9]
              }}
              transition={{ delay: 2.5, duration: 3, repeat: Infinity, repeatDelay: 7 }}
            >
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <Car className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-green-800 text-sm">Vehicle Detected</h4>
                  <p className="text-green-600 text-xs">License: A-12345</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 text-xs text-green-700">
                <Clock className="w-3 h-3" />
                <span>Entry: 10:05 AM</span>
              </div>
            </motion.div>

            {/* Exit & Payment Notification */}
            <motion.div
              className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-4 shadow-xl border border-blue-200 w-80 max-w-[calc(100%-2rem)] z-30"
              initial={{ opacity: 0, y: -10, scale: 0.9 }}
              animate={{ 
                opacity: [0, 1, 1, 0],
                y: [-10, 0, 0, -10],
                scale: [0.9, 1, 1, 0.9]
              }}
              transition={{ delay: 7, duration: 3, repeat: Infinity, repeatDelay: 7 }}
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <CreditCard className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-800 text-sm">Payment Processed</h4>
                  <p className="text-blue-600 text-xs">Exit: 10:35 AM • 30 minutes</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs text-blue-700">
                  <span>Amount: <span className="font-bold text-[#005060]">AED 15.00</span></span>
                </div>
                <motion.div 
                  className="flex items-center space-x-1 text-green-600 font-bold text-xs"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <CheckCircle className="w-3 h-3" />
                  <span>Completed</span>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Feature Highlights */}
          <div className="p-8 bg-gradient-to-r from-white to-gray-50">
            <h3 className="text-2xl font-bold text-[#005060] mb-6 text-center">How It Works</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  step: 1,
                  title: "Drive & Park",
                  description: "Simply drive into any Parkin zone",
                  icon: Car,
                  color: "from-green-400 to-emerald-500",
                  delay: 0.2
                },
                {
                  step: 2,
                  title: "Auto Detection",
                  description: "AI cameras scan your license plate",
                  icon: Camera,
                  color: "from-blue-400 to-cyan-500",
                  delay: 0.4
                },
                {
                  step: 3,
                  title: "Smart Payment",
                  description: "Automatic payment when you leave",
                  icon: CreditCard,
                  color: "from-purple-400 to-pink-500",
                  delay: 0.6
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: feature.delay, duration: 0.8 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className="text-center">
                    <motion.div
                      className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${feature.color} rounded-full flex items-center justify-center shadow-lg`}
                      animate={{ 
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ duration: 4, repeat: Infinity, delay: feature.delay }}
                    >
                      <feature.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <h4 className="font-bold text-lg text-[#005060] mb-2">{feature.title}</h4>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div 
        className="text-center mt-8 text-gray-500"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <p className="text-sm">Experience the future of parking with Parkin Autopay</p>
      </motion.div>
    </div>
  );
}