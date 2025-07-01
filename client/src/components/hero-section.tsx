import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useScroll } from '@/hooks/use-scroll';
import ParkingForm from './parking-form';

export default function HeroSection() {
  const { scrollY } = useScroll();
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateParallax = () => {
      if (backgroundRef.current) {
        const scrolled = window.pageYOffset;
        backgroundRef.current.style.transform = `translateY(${scrolled * 0.5}px) scale(1.05)`;
      }
    };

    window.addEventListener('scroll', updateParallax, { passive: true });
    return () => window.removeEventListener('scroll', updateParallax);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div 
        ref={backgroundRef}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat parallax-element"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 80, 96, 0.1), rgba(0, 80, 96, 0.3)), url('https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')`
        }}
      />

      {/* Animated Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-2 h-2 bg-secondary-400 rounded-full opacity-60"
          animate={{ 
            y: [0, -20, 0],
            opacity: [0.6, 1, 0.6]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-1/3 right-1/3 w-3 h-3 bg-primary-400 rounded-full opacity-40"
          animate={{ 
            y: [0, -30, 0],
            x: [0, 10, 0]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/3 left-1/3 w-1 h-1 bg-white rounded-full opacity-80"
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.8, 1, 0.8]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-8">
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              Your Gateway to{' '}
              <span className="bg-gradient-to-r from-secondary-400 to-white bg-clip-text text-transparent">
                Easy Parking Solutions!
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-lg md:text-xl text-white/90 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            >
              Smart parking solutions at your fingertips. Pay seamlessly, find spaces instantly, and park with confidence across Dubai.
            </motion.p>
            
            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            >
              <motion.button 
                className="bg-primary-400 text-white px-8 py-4 rounded-full text-lg font-semibold transform transition-all duration-300 group relative overflow-hidden shadow-sm"
                whileHover={{ 
                  scale: 1.02, 
                  boxShadow: "0 12px 35px rgba(0, 80, 96, 0.3)" 
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 6px 20px rgba(0, 80, 96, 0.2)"
                }}
              >
                <motion.i 
                  className="fas fa-mobile-alt mr-2"
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                Download App
              </motion.button>
              
              <motion.button 
                className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-primary-400 transform transition-all duration-300"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(255, 255, 255, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(255, 255, 255, 0.15)"
                }}
              >
                <i className="fas fa-play mr-2"></i>
                Watch Demo
              </motion.button>
            </motion.div>
          </div>

          {/* Right Content - Parking Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          >
            <ParkingForm />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white text-center"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center mb-2 pulse-glow">
          <motion.div 
            className="w-1 h-3 bg-white/70 rounded-full mt-2"
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <p className="text-sm text-white/70">Scroll down</p>
      </motion.div>
    </section>
  );
}
