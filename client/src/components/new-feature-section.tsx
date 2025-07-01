import { motion } from 'framer-motion';
import ScrollReveal from './scroll-reveal';

export default function NewFeatureSection() {
  return (
    <section className="py-20 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div 
          className="absolute top-10 left-10 w-32 h-32 bg-teal-primary/10 rounded-full"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-10 right-10 w-24 h-24 bg-teal-light/10 rounded-full"
          animate={{ 
            y: [0, -20, 0],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.div 
          className="absolute top-1/2 left-1/3 w-16 h-16 bg-white/5 rounded-full"
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.05, 0.15, 0.05]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left Content */}
          <div className="lg:w-1/2 text-white">
            <ScrollReveal>
              <motion.div 
                className="inline-block bg-teal-primary/20 text-teal-light px-4 py-2 rounded-full text-sm font-semibold mb-6"
                animate={{ 
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                NEW FEATURE
              </motion.div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.2}>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                Introducing Smart{' '}
                <span className="bg-gradient-to-r from-teal-light to-white bg-clip-text text-transparent">
                  Parking Reservations
                </span>
              </h2>
            </ScrollReveal>
            
            <ScrollReveal delay={0.4}>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Reserve your parking spot in advance and never worry about finding a space again. 
                Our AI-powered system ensures optimal availability and pricing.
              </p>
            </ScrollReveal>
            
            <ScrollReveal delay={0.6}>
              <motion.button 
                className="bg-gradient-to-r from-teal-primary to-teal-light text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg transform transition-all duration-300 group relative overflow-hidden"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 15px 35px rgba(0, 173, 181, 0.4)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.i 
                  className="fas fa-rocket mr-2"
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                Try It Now
                <motion.i 
                  className="fas fa-arrow-right ml-2"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </ScrollReveal>
          </div>

          {/* Right Content - 3D Symbol */}
          <div className="lg:w-1/2 flex justify-center">
            <ScrollReveal delay={0.8}>
              <div className="relative">
                <motion.div 
                  className="w-64 h-64 bg-gradient-to-br from-teal-primary to-teal-light rounded-3xl flex items-center justify-center shadow-2xl group cursor-pointer relative overflow-hidden"
                  initial={{ rotate: 12 }}
                  whileHover={{ 
                    rotate: 0,
                    scale: 1.15,
                    boxShadow: "0 30px 60px rgba(0, 173, 181, 0.4)"
                  }}
                  transition={{ duration: 0.7 }}
                  animate={{ 
                    rotateY: [0, 15, -15, 0],
                    rotateX: [0, 5, -5, 0]
                  }}
                  style={{ 
                    transformStyle: 'preserve-3d',
                    transition: 'transform 0.7s'
                  }}
                >
                  <motion.span 
                    className="text-white text-8xl font-bold relative z-10"
                    whileHover={{ scale: 1.2 }}
                    transition={{ duration: 0.3 }}
                    animate={{ 
                      textShadow: [
                        "0 0 10px rgba(255,255,255,0.5)",
                        "0 0 20px rgba(255,255,255,0.8)",
                        "0 0 10px rgba(255,255,255,0.5)"
                      ]
                    }}
                    style={{
                      transition: "text-shadow 2s ease-in-out infinite"
                    }}
                  >
                    P
                  </motion.span>
                  
                  {/* Shimmer effect */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ 
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  />
                  
                  {/* Floating glow effect */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-br from-teal-light to-teal-primary rounded-3xl blur-xl opacity-50"
                    animate={{ opacity: [0.5, 0.8, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.div>
                
                {/* Orbiting elements */}
                <motion.div 
                  className="absolute -top-4 -right-4 w-8 h-8 bg-white rounded-full opacity-80"
                  animate={{ 
                    y: [0, -10, 0],
                    rotate: [0, 360]
                  }}
                  transition={{ 
                    y: { duration: 2, repeat: Infinity },
                    rotate: { duration: 8, repeat: Infinity, ease: "linear" }
                  }}
                />
                <motion.div 
                  className="absolute -bottom-4 -left-4 w-6 h-6 bg-teal-light rounded-full"
                  animate={{ 
                    scale: [1, 1.3, 1],
                    opacity: [0.7, 1, 0.7]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
