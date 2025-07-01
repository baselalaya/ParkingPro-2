import { motion } from 'framer-motion';
import ScrollReveal from './scroll-reveal';

const services = [
  {
    title: "Pay Parking Fees",
    description: "Quick and secure payment for all Dubai parking zones with instant confirmation.",
    image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    buttonText: "Pay Now",
    color: "from-blue-500 to-blue-600",
    delay: 0
  },
  {
    title: "App for Parking",
    description: "Download our award-winning app for seamless parking management.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    buttonText: "Download",
    color: "from-teal-primary to-teal-light",
    delay: 0.1
  },
  {
    title: "Business Parking",
    description: "Enterprise solutions for corporate parking management and employee benefits.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    buttonText: "Learn More",
    color: "from-purple-500 to-purple-600",
    delay: 0.2
  },
  {
    title: "Valet Services",
    description: "Premium valet parking for special events and luxury destinations.",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    buttonText: "Book Valet",
    color: "from-yellow-500 to-orange-500",
    delay: 0.3
  }
];

export default function PopularServicesSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <ScrollReveal>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Explore Our Most Popular Services
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive parking solutions tailored to meet every need in Dubai's dynamic urban landscape
            </p>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} delay={service.delay}>
              <motion.div 
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Image */}
                <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-2xl overflow-hidden">
                  <motion.img 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.7 }}
                  />
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-3">{service.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                  
                  <motion.button 
                    className="w-full bg-primary-400 text-white py-3 rounded-full font-semibold transform transition-all duration-300 group relative overflow-hidden shadow-sm"
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                    }}
                    whileTap={{ 
                      scale: 0.98,
                      boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                    }}
                  >
                    <motion.span
                      className="relative z-10"
                      animate={{ 
                        opacity: [1, 0.9, 1]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {service.buttonText}
                    </motion.span>
                    
                    {/* Enhanced ripple effect */}
                    <motion.div 
                      className="absolute inset-0 bg-white/20 rounded-lg"
                      initial={{ scale: 0, opacity: 0 }}
                      whileHover={{ 
                        scale: 1.5, 
                        opacity: [0, 0.3, 0]
                      }}
                      transition={{ duration: 0.6 }}
                    />
                    
                    {/* Glow effect */}
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 rounded-lg"
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                    />
                  </motion.button>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
