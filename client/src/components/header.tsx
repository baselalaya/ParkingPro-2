import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScroll } from '@/hooks/use-scroll';
import { Link } from 'wouter';
import parkinLogo from '@assets/parkin-logo.svg';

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
          className="flex items-center cursor-pointer group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.img
            src={parkinLogo}
            alt="Parkin.ae"
            className="h-8 w-auto transition-all duration-300"
            style={{
              filter: isScrolled ? 'none' : 'brightness(0) invert(1)'
            }}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {[
            { name: 'Home', path: '/' },
            { name: 'Individuals', path: '#' },
            { name: 'Business', path: '#' },
            { name: 'About', path: '#' },
            { name: 'Animations', path: '/micro-animations' },
            { name: 'Demo', path: '/demo' }
          ].map((item, index) => (
            <Link key={item.name} href={item.path}>
              <motion.span
                className={`font-medium transition-colors duration-300 cursor-pointer ${
                  isScrolled ? 'text-gray-700' : 'text-white/90'
                } hover:text-primary-400`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -2 }}
              >
                {item.name}
              </motion.span>
            </Link>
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
            className="bg-primary-400 text-white px-6 py-2 rounded-full transform transition-all duration-300 relative overflow-hidden shadow-sm"
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
            }}
            whileTap={{ 
              scale: 0.98,
              boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
            }}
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
            } group-hover:bg-primary-400`}
            animate={mobileMenuOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
          />
          <motion.span 
            className={`w-6 h-0.5 transition-all duration-300 ${
              isScrolled ? 'bg-gray-800' : 'bg-white'
            } group-hover:bg-primary-400`}
            animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
          />
          <motion.span 
            className={`w-6 h-0.5 transition-all duration-300 ${
              isScrolled ? 'bg-gray-800' : 'bg-white'
            } group-hover:bg-primary-400`}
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
              {[
                { name: 'Home', path: '/' },
                { name: 'Individuals', path: '#' },
                { name: 'Business', path: '#' },
                { name: 'About', path: '#' },
                { name: 'Animations', path: '/micro-animations' }
              ].map((item, index) => (
                <Link key={item.name} href={item.path}>
                  <motion.span
                    className="block text-gray-700 hover:text-primary-400 transition-colors duration-300 font-medium py-2 cursor-pointer"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    {item.name}
                  </motion.span>
                </Link>
              ))}
              <div className="border-t pt-4 mt-4">
                <motion.button 
                  className="w-full bg-primary-400 text-white px-6 py-3 rounded-full hover:bg-primary-dark transition-colors duration-300 relative overflow-hidden"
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
