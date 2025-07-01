import { motion } from 'framer-motion';
import ScrollReveal from './scroll-reveal';

const paymentMethods = [
  {
    title: "Mobile Parking Staff",
    description: "Get personalized assistance from our mobile parking attendants across Dubai's key locations.",
    icon: "fas fa-user-tie",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    color: "blue",
    delay: 0
  },
  {
    title: "Parking Zone Codes",
    description: "Simply enter your parking zone code and pay instantly through our secure mobile platform.",
    icon: "fas fa-qrcode",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    color: "teal",
    delay: 0.2
  },
  {
    title: "Parking Machines",
    description: "Use our modern parking meters with contactless payment options throughout the city.",
    icon: "fas fa-credit-card",
    image: "https://pixabay.com/get/g51e1c65806cbc6cf9b22e86bf784f6c3b649d863a45407003e0dba1d902ab079dc69a46f4a2f8fb4a76862e26df385646f41c4b26fed661f06405c62fc12e197_1280.jpg",
    color: "green",
    delay: 0.4
  }
];

export default function HowToPaySection() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <ScrollReveal>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">How to Pay for Parking</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from multiple convenient payment methods designed for modern urban living
            </p>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {paymentMethods.map((method, index) => (
            <ScrollReveal key={method.title} delay={method.delay}>
              <motion.div 
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Image */}
                <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-2xl overflow-hidden">
                  <motion.img 
                    src={method.image}
                    alt={method.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.7 }}
                  />
                </div>
                
                {/* Content */}
                <div className="p-8">
                  <motion.div 
                    className={`w-12 h-12 ${method.color === 'blue' ? 'bg-blue-100' : method.color === 'teal' ? 'bg-teal-100' : 'bg-green-100'} rounded-full flex items-center justify-center mb-4`}
                    whileHover={{ 
                      scale: 1.2,
                      rotate: 360,
                      boxShadow: "0 8px 25px rgba(0, 173, 181, 0.3)"
                    }}
                    transition={{ duration: 0.6 }}
                  >
                    <motion.i 
                      className={`${method.icon} ${method.color === 'blue' ? 'text-blue-600' : method.color === 'teal' ? 'text-teal-600' : 'text-green-600'} text-xl`}
                      animate={{ 
                        scale: method.icon.includes('map-marker') ? [1, 1.2, 1] : method.icon.includes('qrcode') ? [1, 1.1, 1] : 1,
                        rotate: method.icon.includes('credit-card') ? [0, 5, -5, 0] : 0
                      }}
                      transition={{ 
                        duration: method.icon.includes('map-marker') ? 2 : method.icon.includes('qrcode') ? 1.5 : 3,
                        repeat: Infinity 
                      }}
                    />
                  </motion.div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{method.title}</h3>
                  <p className="text-gray-600 mb-6">{method.description}</p>
                  
                  <motion.button 
                    className={`text-${method.color}-600 font-semibold hover:text-${method.color}-800 transition-colors duration-300 flex items-center group-hover:translate-x-2 transform`}
                    whileHover={{ x: 8 }}
                  >
                    Learn More 
                    <motion.i 
                      className="fas fa-arrow-right ml-2"
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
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
