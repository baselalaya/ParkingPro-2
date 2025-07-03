import { motion } from "framer-motion";
import { useState } from "react";
import { Search, MapPin, Clock, CreditCard, Shield, Bell, Smartphone, Car, Phone, MessageCircle, Users } from "lucide-react";
import Preloader from "../components/preloader";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedZone, setSelectedZone] = useState("");
  const [selectedDuration, setSelectedDuration] = useState("");

  const handleComplete = () => {
    setIsLoading(false);
  };

  if (isLoading) {
    return <Preloader onComplete={handleComplete} />;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-200/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-18">
            <div className="flex items-center">
              <div className="flex-shrink-0 mr-12">
                <motion.div 
                  className="flex items-center group cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.div 
                    className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-dark rounded-xl flex items-center justify-center mr-3 shadow-lg group-hover:shadow-xl transition-all duration-300"
                    whileHover={{ rotate: 5 }}
                  >
                    <div className="text-white font-black text-lg">P</div>
                  </motion.div>
                  <div className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Effra, sans-serif' }}>
                    parkin
                  </div>
                </motion.div>
              </div>
              <nav className="hidden md:flex md:space-x-10">
                <motion.a 
                  href="#" 
                  className="relative text-gray-900 hover:text-primary-400 px-2 py-3 text-sm font-bold transition-all duration-300 group"
                  whileHover={{ y: -1 }}
                  style={{ fontFamily: 'Effra, sans-serif' }}
                >
                  Home
                  <motion.div 
                    className="absolute bottom-0 left-0 right-0 h-1 bg-primary-400 rounded-full"
                    initial={{ scaleX: 1 }}
                    whileHover={{ scaleX: 1.1 }}
                    transition={{ duration: 0.2 }}
                  ></motion.div>
                </motion.a>
                <motion.a 
                  href="#" 
                  className="relative text-gray-600 hover:text-primary-400 px-2 py-3 text-sm font-semibold transition-all duration-300 group"
                  whileHover={{ y: -1 }}
                  style={{ fontFamily: 'Effra, sans-serif' }}
                >
                  Individuals
                  <motion.div 
                    className="absolute bottom-0 left-0 right-0 h-1 bg-primary-400 rounded-full origin-center"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  ></motion.div>
                </motion.a>
                <motion.a 
                  href="#" 
                  className="relative text-gray-600 hover:text-primary-400 px-2 py-3 text-sm font-semibold transition-all duration-300 group"
                  whileHover={{ y: -1 }}
                  style={{ fontFamily: 'Effra, sans-serif' }}
                >
                  Investors
                  <motion.div 
                    className="absolute bottom-0 left-0 right-0 h-1 bg-primary-400 rounded-full origin-center"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  ></motion.div>
                </motion.a>
                <motion.a 
                  href="#" 
                  className="relative text-gray-600 hover:text-primary-400 px-2 py-3 text-sm font-semibold transition-all duration-300 group"
                  whileHover={{ y: -1 }}
                  style={{ fontFamily: 'Effra, sans-serif' }}
                >
                  More
                  <motion.div 
                    className="absolute bottom-0 left-0 right-0 h-1 bg-primary-400 rounded-full origin-center"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  ></motion.div>
                </motion.a>
              </nav>
            </div>
            <div className="flex items-center space-x-6">
              <motion.button 
                className="text-gray-600 hover:text-primary-400 text-sm font-semibold transition-all duration-300 px-3 py-2 rounded-lg hover:bg-gray-50"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{ fontFamily: 'Effra, sans-serif' }}
              >
                العربية
              </motion.button>
              <motion.button 
                className="text-primary-400 hover:text-primary-dark font-bold text-sm transition-all duration-300 px-4 py-2 rounded-lg hover:bg-primary-light border border-primary-400/20 hover:border-primary-400/40"
                whileHover={{ scale: 1.05, boxShadow: "0 8px 20px rgba(0, 80, 96, 0.15)" }}
                whileTap={{ scale: 0.95 }}
                style={{ fontFamily: 'Effra, sans-serif' }}
              >
                Download App
              </motion.button>
              <motion.div 
                className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-dark rounded-full flex items-center justify-center text-white font-black text-sm cursor-pointer shadow-lg border-2 border-white"
                whileHover={{ scale: 1.1, boxShadow: "0 8px 20px rgba(0, 80, 96, 0.25)" }}
                whileTap={{ scale: 0.9 }}
                style={{ fontFamily: 'Effra, sans-serif' }}
              >
                BA
              </motion.div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 via-white to-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }}
            >
              <motion.h1 
                className="text-5xl lg:text-6xl font-black text-gray-900 mb-6 leading-tight"
                style={{ fontFamily: 'Effra, sans-serif' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Variable parking
                <span className="text-primary-400 block">tariff</span>
              </motion.h1>
              <motion.p 
                className="text-xl text-gray-600 mb-10 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Smart parking solutions that adapt to your needs. Find, book, and pay for parking seamlessly across Dubai.
              </motion.p>

              {/* Parking Search Form */}
              <motion.div 
                className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                whileHover={{ y: -2, boxShadow: "0 30px 60px rgba(0, 0, 0, 0.15)" }}
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="relative">
                    <MapPin className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                    <select 
                      value={selectedZone}
                      onChange={(e) => setSelectedZone(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-400 focus:border-primary-400 font-medium transition-all duration-200"
                    >
                      <option value="">Choose Location</option>
                      <option value="dubai-mall">Dubai Mall</option>
                      <option value="burj-khalifa">Burj Khalifa</option>
                      <option value="marina">Dubai Marina</option>
                      <option value="downtown">Downtown</option>
                    </select>
                  </div>
                  <div className="relative">
                    <Clock className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                    <select 
                      value={selectedDuration}
                      onChange={(e) => setSelectedDuration(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-400 focus:border-primary-400 font-medium transition-all duration-200"
                    >
                      <option value="">Duration</option>
                      <option value="1h">1 Hour</option>
                      <option value="2h">2 Hours</option>
                      <option value="4h">4 Hours</option>
                      <option value="8h">8 Hours</option>
                    </select>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.03, boxShadow: "0 15px 30px rgba(0, 80, 96, 0.4)" }}
                    whileTap={{ scale: 0.97 }}
                    className="bg-primary-400 text-white px-6 py-4 rounded-xl font-bold hover:bg-primary-500 flex items-center justify-center shadow-lg border border-primary-300 transition-all duration-200"
                  >
                    <Search className="h-5 w-5 mr-2" />
                    Search
                  </motion.button>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <div className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">
                    Starting Price
                  </div>
                  <div className="text-lg font-black text-gray-900">
                    From <span className="text-2xl text-primary-400">AED 5.0</span> per hour
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.6, -0.05, 0.01, 0.99] }}
              className="relative"
            >
              <div className="relative z-10">
                <motion.img
                  src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Professional woman using parking app"
                  className="rounded-3xl shadow-2xl border border-gray-200"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <motion.div 
                className="absolute top-6 right-6 bg-secondary-400 text-white px-6 py-3 rounded-full text-sm font-bold shadow-lg border border-secondary-300"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8, type: "spring", stiffness: 300 }}
                whileHover={{ scale: 1.1, boxShadow: "0 10px 20px rgba(0, 218, 178, 0.4)" }}
              >
                Pay Now
              </motion.div>
              {/* Decorative elements */}
              <motion.div 
                className="absolute -top-6 -left-6 w-24 h-24 bg-secondary-400/20 rounded-full"
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 180, 360]
                }}
                transition={{ 
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear"
                }}
              ></motion.div>
              <motion.div 
                className="absolute -bottom-6 -right-6 w-20 h-20 bg-primary-400/20 rounded-full"
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [360, 180, 0]
                }}
                transition={{ 
                  duration: 6,
                  repeat: Infinity,
                  ease: "linear"
                }}
              ></motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How to Pay for Parking */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6" style={{ fontFamily: 'Effra, sans-serif' }}>How to Pay for Parking</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Simple steps to get started with smart parking</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Download the App",
                description: "Get the Parkin app from App Store or Google Play",
                image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                color: "bg-blue-500"
              },
              {
                title: "Parking Spot Locator",
                description: "Find available parking spots near your destination",
                image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                color: "bg-red-500"
              },
              {
                title: "Smart Purchases",
                description: "Pay securely through the app with digital payment methods",
                image: "https://images.unsplash.com/photo-1560472355-536de3962603?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                color: "bg-primary-400"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 group"
                whileHover={{ y: -8, boxShadow: "0 25px 50px rgba(0, 0, 0, 0.15)" }}
              >
                <div className="relative h-56 overflow-hidden">
                  <motion.img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <motion.div 
                    className={`absolute top-6 left-6 w-12 h-12 ${item.color} rounded-2xl flex items-center justify-center text-white font-black text-lg shadow-lg border-2 border-white`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    {index + 1}
                  </motion.div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-black text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{item.description}</p>
                  <motion.button 
                    className="text-primary-400 font-bold hover:text-primary-500 flex items-center group"
                    whileHover={{ x: 5 }}
                  >
                    Learn More
                    <motion.span 
                      className="ml-2 transition-transform group-hover:translate-x-1"
                      initial={{ x: 0 }}
                      whileHover={{ x: 3 }}
                    >
                      →
                    </motion.span>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Discover the Key to Stress-Free Parking */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6">Discover the Key to Stress-Free Parking!</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Experience parking like never before with our innovative features</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Shield,
                title: "Seamless Experience",
                description: "Effortless parking from search to payment with our intuitive platform."
              },
              {
                icon: Bell,
                title: "Effortless Transactions",
                description: "Quick and secure payments with multiple payment options available."
              },
              {
                icon: Users,
                title: "24/7 Customer Support",
                description: "Round-the-clock assistance to help you with any parking needs."
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                className="text-center group"
                whileHover={{ y: -5 }}
              >
                <motion.div 
                  className="inline-flex items-center justify-center w-20 h-20 bg-secondary-100 rounded-2xl mb-8 border border-secondary-200 group-hover:shadow-lg"
                  whileHover={{ 
                    scale: 1.1, 
                    backgroundColor: "#00DCB5",
                    rotate: 5 
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    whileHover={{ color: "#FFFFFF" }}
                    transition={{ duration: 0.3 }}
                  >
                    <feature.icon className="h-10 w-10 text-secondary-500 group-hover:text-white" />
                  </motion.div>
                </motion.div>
                <h3 className="text-2xl font-black text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* New Featured */}
      <section className="py-20 bg-gradient-to-br from-primary-400 via-primary-500 to-primary-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-white/5" style={{
            backgroundImage: 'radial-gradient(circle at 25px 25px, rgba(255, 255, 255, 0.1) 2px, transparent 0)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-white"
            >
              <motion.h2 
                className="text-4xl lg:text-5xl font-black mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                New Featured
              </motion.h2>
              <motion.p 
                className="text-xl mb-8 text-blue-100 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Discover our latest innovative parking solutions designed to make your experience even better.
              </motion.p>
              <motion.button 
                className="bg-white text-primary-400 px-8 py-4 rounded-xl font-black hover:bg-gray-50 transition-all duration-200 shadow-xl border border-white/20"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(255, 255, 255, 0.2)" }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Now
              </motion.button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <motion.div 
                className="bg-white/10 rounded-3xl p-10 backdrop-blur-sm border border-white/20 shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-2 gap-6">
                  <motion.div 
                    className="bg-secondary-400 rounded-2xl h-24 shadow-lg"
                    animate={{ 
                      scale: [1, 1.05, 1],
                      rotate: [0, 2, 0]
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  ></motion.div>
                  <motion.div 
                    className="bg-white/30 rounded-2xl h-24 shadow-lg"
                    animate={{ 
                      scale: [1, 1.05, 1],
                      rotate: [0, -2, 0]
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1
                    }}
                  ></motion.div>
                  <motion.div 
                    className="bg-white/30 rounded-2xl h-24 shadow-lg"
                    animate={{ 
                      scale: [1, 1.05, 1],
                      rotate: [0, 2, 0]
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 2
                    }}
                  ></motion.div>
                  <motion.div 
                    className="bg-secondary-400 rounded-2xl h-24 shadow-lg"
                    animate={{ 
                      scale: [1, 1.05, 1],
                      rotate: [0, -2, 0]
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 3
                    }}
                  ></motion.div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Explore Our Most Popular Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Explore Our Most Popular Services</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Pay Parking Fines",
                description: "Quickly pay your parking fines online",
                image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "Pay for Parking",
                description: "Convenient digital parking payments",
                image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "Subscribe to Parking",
                description: "Monthly parking subscriptions available",
                image: "https://images.unsplash.com/photo-1556742393-d75f468bfcb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "Visitor Parking",
                description: "Guest parking solutions for visitors",
                image: "https://images.unsplash.com/photo-1486312338219-ce68e2c4b8bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="h-48">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                  <button className="text-primary-400 font-medium hover:text-primary-500">
                    Learn More
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Personalized Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Personalized Features for the Ultimate Parking Convenience</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Personalized Notifications",
                description: "Get customized alerts about your parking sessions and available spots",
                image: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                icon: Smartphone
              },
              {
                title: "Multi-Vehicle Management",
                description: "Manage multiple vehicles and their parking needs from one account",
                image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                icon: Car
              },
              {
                title: "Contactless Payments",
                description: "Secure and convenient payment options for a seamless experience",
                image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                icon: CreditCard
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                <div className="relative h-64 rounded-2xl overflow-hidden">
                  <img src={feature.image} alt={feature.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <feature.icon className="h-8 w-8 mb-3" />
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-200">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Need Help */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Need Help?</h2>
            <p className="text-lg text-gray-600 mb-8">
              Our support team is here to assist you 24/7 with any parking-related questions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center bg-primary-400 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-500 transition-colors">
                <Phone className="h-5 w-5 mr-2" />
                Call Support
              </button>
              <button className="inline-flex items-center bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                <MessageCircle className="h-5 w-5 mr-2" />
                Live Chat
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary-400 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold mb-4">parkin</div>
              <p className="text-blue-100 mb-4">Smart parking solutions for modern cities</p>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-white/20 rounded"></div>
                <div className="w-8 h-8 bg-white/20 rounded"></div>
                <div className="w-8 h-8 bg-white/20 rounded"></div>
              </div>
            </div>
            <div>
              <h3 className="font-bold mb-4">Services</h3>
              <ul className="space-y-2 text-blue-100">
                <li><a href="#" className="hover:text-white">Pay for Parking</a></li>
                <li><a href="#" className="hover:text-white">Find Parking</a></li>
                <li><a href="#" className="hover:text-white">Parking Fines</a></li>
                <li><a href="#" className="hover:text-white">Subscriptions</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Company</h3>
              <ul className="space-y-2 text-blue-100">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Press</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Support</h3>
              <ul className="space-y-2 text-blue-100">
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Download App</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-blue-300/20 mt-8 pt-8 text-center text-blue-100">
            <p>&copy; 2025 Parkin.ae. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}