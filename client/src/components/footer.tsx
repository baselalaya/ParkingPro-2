import { motion } from 'framer-motion';

const footerSections = [
  {
    title: "Services",
    links: [
      "Pay Parking Fees",
      "Mobile App", 
      "Business Solutions",
      "Valet Services",
      "Parking Zones"
    ]
  },
  {
    title: "Support", 
    links: [
      "Help Center",
      "Contact Us",
      "Live Chat",
      "Report Issue",
      "Service Status"
    ]
  },
  {
    title: "Legal",
    links: [
      "Privacy Policy",
      "Terms of Service", 
      "Cookie Policy",
      "Refund Policy",
      "Accessibility"
    ]
  }
];

const socialLinks = [
  { icon: "fab fa-facebook-f", href: "#" },
  { icon: "fab fa-twitter", href: "#" },
  { icon: "fab fa-instagram", href: "#" },
  { icon: "fab fa-linkedin-in", href: "#" }
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="space-y-6">
            <motion.div 
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div 
                className="w-10 h-10 bg-teal-primary rounded-lg flex items-center justify-center"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-white font-bold text-xl">P</span>
              </motion.div>
              <span className="text-2xl font-bold">parkin</span>
            </motion.div>
            
            <p className="text-gray-400 leading-relaxed">
              Smart parking solutions for modern Dubai. Making urban mobility effortless, one parking space at a time.
            </p>
            
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a 
                  key={social.icon}
                  href={social.href}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-primary transition-colors duration-300 group relative overflow-hidden"
                  whileHover={{ 
                    scale: 1.2, 
                    y: -4,
                    boxShadow: "0 8px 25px rgba(0, 173, 181, 0.3)"
                  }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <motion.i 
                    className={`${social.icon} text-gray-400 group-hover:text-white transition-colors duration-300 relative z-10`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  />
                  
                  {/* Glow effect on hover */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-teal-primary to-teal-light rounded-full opacity-0 group-hover:opacity-100"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section, sectionIndex) => (
            <motion.div 
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (sectionIndex + 1) * 0.1 }}
            >
              <h3 className="text-lg font-bold mb-6">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <motion.li 
                    key={link}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ 
                      duration: 0.4, 
                      delay: (sectionIndex + 1) * 0.1 + linkIndex * 0.05 
                    }}
                  >
                    <motion.a 
                      href="#"
                      className="text-gray-400 hover:text-teal-primary transition-colors duration-300 block"
                      whileHover={{ x: 4 }}
                    >
                      {link}
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Footer Bottom */}
        <motion.div 
          className="border-t border-gray-800 pt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-gray-400 mb-4 md:mb-0">
              © 2024 Parkin.ae. All rights reserved. | Made with ❤️ in Dubai
            </p>
            
            <div className="flex items-center space-x-6">
              <motion.div 
                className="flex items-center space-x-2 text-gray-400"
                whileHover={{ scale: 1.05 }}
              >
                <motion.i 
                  className="fas fa-shield-alt text-teal-primary"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-sm">Secure Payments</span>
              </motion.div>
              
              <motion.div 
                className="flex items-center space-x-2 text-gray-400"
                whileHover={{ scale: 1.05 }}
              >
                <motion.i 
                  className="fas fa-mobile-alt text-teal-primary"
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <span className="text-sm">Mobile Ready</span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
