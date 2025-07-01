import { motion } from 'framer-motion';
import ScrollReveal from './scroll-reveal';

const benefits = [
  {
    title: "Seamless Experience",
    description: "Effortless parking solutions that integrate seamlessly with your daily routine, powered by cutting-edge technology.",
    icon: "fas fa-bolt",
    color: "from-teal-primary to-teal-light",
    delay: 0
  },
  {
    title: "Effortless Transactions",
    description: "Multiple secure payment options including mobile payments, cards, and digital wallets for your convenience.",
    icon: "fas fa-hand-holding-usd",
    color: "from-blue-500 to-blue-600",
    delay: 0.2
  },
  {
    title: "24/7 Customer Support",
    description: "Round-the-clock assistance from our dedicated support team to ensure your parking experience is always smooth.",
    icon: "fas fa-headset",
    color: "from-purple-500 to-purple-600",
    delay: 0.4
  }
];

export default function BenefitsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <ScrollReveal>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Discover the Key to Stress-Free Parking!
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the future of urban mobility with our comprehensive parking solutions
            </p>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <ScrollReveal key={benefit.title} delay={benefit.delay}>
              <div className="text-center group">
                <motion.div 
                  className={`w-20 h-20 bg-gradient-to-r ${benefit.color} rounded-full flex items-center justify-center mx-auto mb-6`}
                  whileHover={{ 
                    scale: 1.1,
                    rotate: 360,
                    boxShadow: "0 10px 25px rgba(0, 173, 181, 0.3)"
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <motion.i 
                    className={`${benefit.icon} text-white text-2xl`}
                    animate={{ 
                      scale: benefit.icon.includes('bolt') ? [1, 1.3, 1] : [1, 1.1, 1],
                      rotate: benefit.icon.includes('bolt') ? [0, 15, -15, 0] : benefit.icon.includes('headset') ? [0, 5, -5, 0] : 0,
                      y: benefit.icon.includes('hand-holding') ? [0, -3, 0] : 0
                    }}
                    transition={{ 
                      duration: benefit.icon.includes('bolt') ? 1.5 : benefit.icon.includes('headset') ? 2.5 : 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </motion.div>
                
                <motion.h3 
                  className="text-2xl font-bold text-gray-800 mb-4"
                  whileHover={{ color: "#00ADB5" }}
                >
                  {benefit.title}
                </motion.h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
