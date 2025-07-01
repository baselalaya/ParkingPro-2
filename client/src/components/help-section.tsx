import { motion } from 'framer-motion';
import ScrollReveal from './scroll-reveal';

const contactOptions = [
  {
    title: "Phone Support",
    description: "Speak directly with our support team",
    icon: "fas fa-phone",
    color: "from-teal-primary to-teal-light",
    contact: "+971 4 258 8888",
    link: "tel:+97142588888",
    delay: 0
  },
  {
    title: "Live Chat",
    description: "Get instant help through our chat",
    icon: "fas fa-comments",
    color: "from-blue-500 to-blue-600",
    contact: "Start Chat",
    link: "#",
    delay: 0.1
  },
  {
    title: "Email Support",
    description: "Send us your detailed inquiry",
    icon: "fas fa-envelope",
    color: "from-purple-500 to-purple-600",
    contact: "support@parkin.ae",
    link: "mailto:support@parkin.ae",
    delay: 0.2
  }
];

export default function HelpSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-teal-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Help Header */}
          <div className="text-center mb-12">
            <ScrollReveal>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Need Help?</h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Our dedicated support team is here to assist you 24/7 with any questions or concerns about your parking experience.
              </p>
            </ScrollReveal>
          </div>

          {/* Contact Options */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {contactOptions.map((option, index) => (
              <ScrollReveal key={option.title} delay={option.delay}>
                <motion.div 
                  className="group text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                  whileHover={{ y: -5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div 
                    className={`w-16 h-16 bg-gradient-to-r ${option.color} rounded-full flex items-center justify-center mx-auto mb-4`}
                    whileHover={{ 
                      scale: 1.1,
                      rotate: 360,
                      boxShadow: "0 10px 25px rgba(0, 173, 181, 0.3)"
                    }}
                    transition={{ duration: 0.6 }}
                  >
                    <motion.i 
                      className={`${option.icon} text-white text-xl`}
                      animate={{ 
                        scale: option.icon.includes('phone') ? [1, 1.2, 1] : option.icon.includes('envelope') ? [1, 1.1, 1] : 1,
                        y: option.icon.includes('comments') ? [0, -3, 0] : 0,
                        rotate: option.icon.includes('phone') ? [0, 10, -10, 0] : 0
                      }}
                      transition={{ 
                        duration: option.icon.includes('phone') ? 2 : option.icon.includes('comments') ? 1.5 : 2.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  </motion.div>
                  
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{option.title}</h3>
                  <p className="text-gray-600 mb-4">{option.description}</p>
                  
                  <motion.a 
                    href={option.link}
                    className="text-teal-primary font-semibold hover:text-teal-dark transition-colors duration-300"
                    whileHover={{ scale: 1.05 }}
                  >
                    {option.contact}
                  </motion.a>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>

          {/* Quick Help CTA */}
          <div className="text-center">
            <ScrollReveal delay={0.4}>
              <motion.button 
                className="bg-gradient-to-r from-teal-primary to-teal-light text-white px-12 py-4 rounded-full text-lg font-semibold hover:shadow-lg transform transition-all duration-300 group relative overflow-hidden"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 15px 35px rgba(0, 173, 181, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.i 
                  className="fas fa-question-circle mr-2"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />
                Get Instant Help
              </motion.button>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
