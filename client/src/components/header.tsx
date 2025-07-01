import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScroll } from '@/hooks/use-scroll';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  const isScrolled = scrollY > 50;

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-lg shadow-lg' 
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div 
          className="flex items-center space-x-2 cursor-pointer group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div 
            className="w-8 h-8 bg-teal-primary rounded-lg flex items-center justify-center"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-white font-bold text-lg">P</span>
          </motion.div>
          <span className={`text-xl font-bold transition-colors duration-300 ${
            isScrolled ? 'text-gray-800' : 'text-white'
          } group-hover:text-teal-primary`}>
            parkin
          </span>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {['Home', 'Individuals', 'Business', 'About'].map((item, index) => (
            <motion.a
              key={item}
              href="#"
              className={`font-medium transition-colors duration-300 ${
                isScrolled ? 'text-gray-700' : 'text-white/90'
              } hover:text-teal-primary`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -2 }}
            >
              {item}
            </motion.a>
          ))}
        </div>

        {/* User Actions */}
        <div className="hidden md:flex items-center space-x-4">
          <div className={`flex items-center space-x-2 ${
            isScrolled ? 'text-gray-600' : 'text-white/80'
          }`}>
            <i className="fas fa-globe text-sm"></i>
            <span className="text-sm">English</span>
          </div>
          <motion.button 
            className="bg-teal-primary text-white px-6 py-2 rounded-full hover:bg-teal-dark transform transition-all duration-300 relative overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <i className="fas fa-user mr-2"></i>Login
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden w-8 h-8 flex flex-col justify-center items-center space-y-1 group relative"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <motion.span 
            className={`w-6 h-0.5 transition-all duration-300 ${
              isScrolled ? 'bg-gray-800' : 'bg-white'
            } group-hover:bg-teal-primary`}
            animate={mobileMenuOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
          />
          <motion.span 
            className={`w-6 h-0.5 transition-all duration-300 ${
              isScrolled ? 'bg-gray-800' : 'bg-white'
            } group-hover:bg-teal-primary`}
            animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
          />
          <motion.span 
            className={`w-6 h-0.5 transition-all duration-300 ${
              isScrolled ? 'bg-gray-800' : 'bg-white'
            } group-hover:bg-teal-primary`}
            animate={mobileMenuOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="md:hidden bg-white/95 backdrop-blur-lg shadow-lg"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container mx-auto px-4 py-6 space-y-4">
              {['Home', 'Individuals', 'Business', 'About'].map((item, index) => (
                <motion.a
                  key={item}
                  href="#"
                  className="block text-gray-700 hover:text-teal-primary transition-colors duration-300 font-medium py-2"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  {item}
                </motion.a>
              ))}
              <div className="border-t pt-4 mt-4">
                <motion.button 
                  className="w-full bg-teal-primary text-white px-6 py-3 rounded-full hover:bg-teal-dark transition-colors duration-300 relative overflow-hidden"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <i className="fas fa-user mr-2"></i>Login
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
