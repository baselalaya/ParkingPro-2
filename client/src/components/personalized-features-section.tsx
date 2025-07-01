import { motion } from 'framer-motion';
import ScrollReveal from './scroll-reveal';

const features = [
  {
    title: "Personalised Notifications",
    description: "Smart alerts and reminders tailored to your parking patterns and preferences, ensuring you never miss important updates.",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    mockup: {
      icon: "fas fa-bell",
      title: "Parking Expires in 15 min",
      subtitle: "Extend or find new spot?"
    },
    delay: 0
  },
  {
    title: "Multi-Vehicle Management",
    description: "Seamlessly manage parking for multiple vehicles with dedicated profiles, payment methods, and tracking for each car.",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    mockup: {
      vehicles: [
        { name: "BMW X5", status: "Active", active: true },
        { name: "Audi A4", status: "Parked", active: false }
      ]
    },
    delay: 0.2
  },
  {
    title: "Contactless Payments",
    description: "Secure, fast, and hygienic payment options including NFC, digital wallets, and biometric authentication for ultimate convenience.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    mockup: {
      icon: "fas fa-check",
      success: true
    },
    delay: 0.4
  }
];

export default function PersonalizedFeaturesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <ScrollReveal>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Personalised Features for the Ultimate Parking Convenience
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience tailored parking solutions that adapt to your lifestyle and preferences
            </p>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <ScrollReveal key={feature.title} delay={feature.delay}>
              <motion.div 
                className="group bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
                whileHover={{ scale: 1.02 }}
              >
                {/* Image with Interactive Mockup */}
                <div className="h-64 bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden relative">
                  <motion.img 
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.7 }}
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent" />
                  
                  {/* Interactive Mockup Overlays */}
                  {feature.mockup.icon && !feature.mockup.vehicles && (
                    <motion.div 
                      className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-3"
                      initial={{ y: 20, opacity: 0 }}
                      whileHover={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      {feature.mockup.success ? (
                        <motion.div 
                          className="flex items-center justify-center"
                          animate={{ scale: [0.8, 1.1, 0.8] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <motion.div 
                            className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center relative"
                            animate={{ 
                              boxShadow: [
                                "0 0 0 0px rgba(34, 197, 94, 0.4)",
                                "0 0 0 10px rgba(34, 197, 94, 0)",
                              ]
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            <motion.i 
                              className="fas fa-check text-green-500 text-2xl"
                              animate={{ 
                                scale: [1, 1.2, 1],
                                rotate: [0, 5, -5, 0]
                              }}
                              transition={{ duration: 1.5, repeat: Infinity }}
                            />
                          </motion.div>
                        </motion.div>
                      ) : (
                        <div className="flex items-center space-x-3">
                          <motion.div 
                            className="w-8 h-8 bg-teal-primary rounded-full flex items-center justify-center"
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            <i className={`${feature.mockup.icon} text-white text-xs`}></i>
                          </motion.div>
                          <div>
                            <p className="text-sm font-semibold text-gray-800">{feature.mockup.title}</p>
                            <p className="text-xs text-gray-600">{feature.mockup.subtitle}</p>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                  
                  {/* Vehicle Management Mockup */}
                  {feature.mockup.vehicles && (
                    <motion.div 
                      className="absolute bottom-4 left-4 right-4 space-y-2"
                      initial={{ y: 20, opacity: 0 }}
                      whileHover={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      {feature.mockup.vehicles.map((vehicle, idx) => (
                        <motion.div 
                          key={vehicle.name}
                          className="bg-white/95 backdrop-blur-sm rounded-lg p-2"
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: idx * 0.1 }}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <i className={`fas fa-car ${vehicle.active ? 'text-teal-primary' : 'text-gray-400'} text-sm`}></i>
                              <span className="text-sm font-semibold text-gray-800">{vehicle.name}</span>
                            </div>
                            <span className={`text-xs font-medium ${vehicle.active ? 'text-green-600' : 'text-gray-500'}`}>
                              {vehicle.status}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
