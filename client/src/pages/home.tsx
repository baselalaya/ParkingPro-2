import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { 
  MapPin, 
  Clock, 
  CreditCard, 
  Search, 
  Car, 
  Smartphone, 
  Download, 
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Globe
} from "lucide-react";
import useEmblaCarousel from 'embla-carousel-react';
import parkinLogo from "@assets/parkin-logo.svg";
import ParkingForm from "@/components/parking-form";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [language, setLanguage] = useState("EN");
  const { scrollY } = useScroll();
  
  // Embla carousel setup
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true,
    slidesToScroll: 1,
    breakpoints: {
      '(min-width: 768px)': { slidesToScroll: 2 }
    }
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi]);
  
  const headerOpacity = useTransform(scrollY, [0, 100], [0.95, 1]);
  const headerShadow = useTransform(scrollY, [0, 100], [0, 1]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const features = [
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Find Parking Instantly",
      description: "Locate available parking spots in real-time across Dubai with our smart mapping technology."
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Pay & Extend",
      description: "Pay for parking and extend your time remotely without returning to your vehicle."
    },
    {
      icon: <CreditCard className="w-8 h-8" />,
      title: "Cashless Payments",
      description: "Secure, contactless payments with automatic receipts and parking history."
    }
  ];

  const howItWorksSteps = [
    {
      number: "01",
      icon: <Search className="w-12 h-12" />,
      title: "Find Parking",
      description: "Use our app to locate available parking spaces near your destination"
    },
    {
      number: "02",
      icon: <Car className="w-12 h-12" />,
      title: "Reserve & Park",
      description: "Reserve your spot instantly and navigate directly to your parking space"
    },
    {
      number: "03",
      icon: <CreditCard className="w-12 h-12" />,
      title: "Pay Seamlessly",
      description: "Complete payment through the app and extend time as needed"
    }
  ];

  const faqs = [
    {
      question: "How do I find available parking spots?",
      answer: "Use our mobile app to view real-time availability on an interactive map. Simply enter your destination and we'll show you the nearest available spaces."
    },
    {
      question: "Can I extend my parking time remotely?",
      answer: "Yes! You can extend your parking session directly through the app without returning to your vehicle. You'll receive notifications before your time expires."
    },
    {
      question: "What payment methods are accepted?",
      answer: "We accept all major credit cards, debit cards, and digital wallets including Apple Pay and Google Pay for seamless transactions."
    },
    {
      question: "Is the service available 24/7?",
      answer: "Yes, our parking service operates 24/7 across all participating locations in Dubai. Customer support is also available around the clock."
    },
    {
      question: "How do I get a refund for unused parking time?",
      answer: "Unused parking time is automatically refunded to your original payment method within 2-3 business days when you end your session early."
    }
  ];

  return (
    <div className="min-h-screen bg-white font-['PT_Sans',sans-serif]">
      {/* Sticky Header */}
      <motion.header 
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200/20"
        style={{ 
          opacity: headerOpacity,
          boxShadow: `0 2px 20px rgba(0,0,0,${useTransform(headerShadow, [0, 1], [0, 0.1])})`,
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <motion.div 
              className="flex items-center cursor-pointer"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <img 
                src={parkinLogo} 
                alt="Parkin Logo" 
                className="h-10 w-auto"
              />
            </motion.div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-700 hover:text-[var(--parkin-primary-blue)] font-medium transition-colors">Home</a>
              <a href="#" className="text-gray-700 hover:text-[var(--parkin-primary-blue)] font-medium transition-colors">Features</a>
              <a href="#" className="text-gray-700 hover:text-[var(--parkin-primary-blue)] font-medium transition-colors">How It Works</a>
              <a href="#" className="text-gray-700 hover:text-[var(--parkin-primary-blue)] font-medium transition-colors">Contact</a>
              
              {/* Language Switcher */}
              <div className="flex items-center space-x-2">
                <Globe className="w-4 h-4 text-gray-500" />
                <select 
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="bg-transparent border-none text-sm font-medium text-gray-700 focus:outline-none cursor-pointer"
                >
                  <option value="EN">EN</option>
                  <option value="AR">AR</option>
                </select>
              </div>

              {/* Download App Button */}
              <motion.button
                className="px-6 py-2 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm shadow-sm"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                }}
              >
                Download App
              </motion.button>
            </nav>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[var(--parkin-bg-green)] via-white to-[var(--parkin-bg-green)]">

        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-[var(--parkin-dark-gray)] mb-6 leading-tight">
              Smart Parking
              <br />
              <span className="text-[var(--parkin-primary-blue)]">Made Simple</span>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--text-light)] mb-12 max-w-3xl mx-auto">
              Find, reserve, and pay for parking instantly across Dubai with our intelligent parking management system.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.button
                className="px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm shadow-sm"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                Get Started Now
              </motion.button>
              <motion.button
                className="px-8 py-3 bg-transparent text-[var(--parkin-primary-blue)] rounded-full font-bold text-sm border-2 border-[var(--parkin-primary-blue)] shadow-sm"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.15)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                Watch Demo
              </motion.button>
            </div>
          </motion.div>

          {/* Demo Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-full max-w-3xl mx-auto px-4"
          >
            <ParkingForm />
          </motion.div>
        </div>
      </section>

      {/* How to Pay for Parking Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--parkin-dark-gray)] mb-6">
              How to Pay for Parking
            </h2>
            <p className="text-xl text-[var(--text-light)] max-w-3xl mx-auto">
              Explore simple and convenient ways to handle your parking payments, designed to fit your needs and ensure a seamless experience.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col h-full"
            >
              {/* Variable Parking Tariff Image */}
              <div className="w-full aspect-square bg-gray-100 rounded-xl mb-6 relative overflow-hidden">
                <img 
                  src="https://cms.parkin.ae/sites/default/files/2025-04/Variable-Parking-Tariff2_3.png"
                  alt="Variable parking tariff"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-[var(--parkin-dark-gray)] mb-4">
                Variable parking tariff
              </h3>
              <p className="text-[var(--text-light)] mb-6 leading-relaxed flex-grow">
                Check parking rates based on zone codes and peak hours to take advantage of variable tariffs so you can plan smarter and save more.
              </p>
              <motion.button
                className="px-8 py-3 bg-transparent text-[var(--parkin-primary-blue)] border-2 border-[var(--parkin-primary-blue)] rounded-full font-bold text-sm shadow-sm transition-all duration-300"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                }}
              >
                Learn More
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col h-full"
            >
              {/* Parking Zone Guide Image */}
              <div className="w-full aspect-square bg-gray-100 rounded-xl mb-6 relative overflow-hidden">
                <img 
                  src="https://cms.parkin.ae/sites/default/files/2024-12/parking%20fees-min.png"
                  alt="Parking Zone Guide"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-[var(--parkin-dark-gray)] mb-4">
                Parking Zone Guide
              </h3>
              <p className="text-[var(--text-light)] mb-6 leading-relaxed flex-grow">
                Discover zone-specific parking details, including fees and operational hours. Optimise your parking choices and stay informed to avoid fines.
              </p>
              <motion.button
                className="px-8 py-3 bg-transparent text-[var(--parkin-primary-blue)] border-2 border-[var(--parkin-primary-blue)] rounded-full font-bold text-sm shadow-sm transition-all duration-300"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                }}
              >
                Learn More
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col h-full"
            >
              {/* Parkin Machines Image */}
              <div className="w-full aspect-square bg-gray-100 rounded-xl mb-6 relative overflow-hidden">
                <img 
                  src="https://cms.parkin.ae/sites/default/files/2024-12/Offline%20Parkin%20Machine_0.png"
                  alt="Parkin Machines"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-[var(--parkin-dark-gray)] mb-4">
                Parkin Machines
              </h3>
              <p className="text-[var(--text-light)] mb-6 leading-relaxed flex-grow">
                Explore available options and familiarise yourself with how to operate offline parking machines, including the payment processes.
              </p>
              <motion.button
                className="px-8 py-3 bg-transparent text-[var(--parkin-primary-blue)] border-2 border-[var(--parkin-primary-blue)] rounded-full font-bold text-sm shadow-sm transition-all duration-300"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                }}
              >
                Learn More
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Discover the Key to Stress-Free Parking Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--parkin-dark-gray)] mb-6">
              Discover the Key to Stress-Free Parking
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-[var(--parkin-bg-green)] rounded-2xl flex items-center justify-center mb-6 text-[var(--parkin-primary-blue)] mx-auto">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-[var(--parkin-dark-gray)] mb-4">
                Seamless Experience
              </h3>
              <p className="text-[var(--text-light)] leading-relaxed">
                Find and reserve parking spots instantly with our user-friendly interface designed for efficiency
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-[var(--parkin-bg-green)] rounded-2xl flex items-center justify-center mb-6 text-[var(--parkin-primary-blue)] mx-auto">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-[var(--parkin-dark-gray)] mb-4">
                Effortless Transactions
              </h3>
              <p className="text-[var(--text-light)] leading-relaxed">
                Complete payments quickly and securely with multiple payment options and instant confirmations
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-[var(--parkin-bg-green)] rounded-2xl flex items-center justify-center mb-6 text-[var(--parkin-primary-blue)] mx-auto">
                <CreditCard className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-[var(--parkin-dark-gray)] mb-4">
                24/7 Customer Support
              </h3>
              <p className="text-[var(--text-light)] leading-relaxed">
                Get assistance whenever you need it with our dedicated customer support team available around the clock
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* New Feature Section */}
      <section className="py-24 bg-[var(--parkin-dark-gray)] relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-32 h-32 border border-white rounded-full"></div>
          <div className="absolute bottom-20 right-10 w-24 h-24 border border-white rounded-full"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-white rounded-full"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div 
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[var(--parkin-primary-green)] to-[var(--parkin-accent-blue)] text-white px-6 py-3 rounded-full text-sm font-bold mb-8 shadow-lg"
                whileHover={{ scale: 1.05 }}
                animate={{ 
                  boxShadow: [
                    "0 4px 20px rgba(0, 218, 178, 0.3)",
                    "0 6px 25px rgba(0, 218, 178, 0.5)",
                    "0 4px 20px rgba(0, 218, 178, 0.3)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                New Feature!
              </motion.div>
              
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
                <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  AI-Powered Smart Parking
                </span>
                <br />
                <span className="text-[var(--parkin-primary-green)]">Revolution</span>
              </h2>
              
              <div className="space-y-4 mb-10">
                <motion.div 
                  className="flex items-start gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <div className="w-8 h-8 bg-[var(--parkin-primary-green)] rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-1">Predictive Parking Intelligence</h3>
                    <p className="text-gray-300">AI algorithms predict parking availability 30 minutes in advance</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-start gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <div className="w-8 h-8 bg-[var(--parkin-primary-green)] rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-1">Seamless Navigation</h3>
                    <p className="text-gray-300">Turn-by-turn guidance directly to your reserved parking spot</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-start gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  <div className="w-8 h-8 bg-[var(--parkin-primary-green)] rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-1">Dynamic Pricing</h3>
                    <p className="text-gray-300">Smart pricing based on demand, time, and location for optimal value</p>
                  </div>
                </motion.div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  className="px-8 py-3 bg-[var(--parkin-primary-green)] text-white rounded-full font-bold text-sm shadow-sm"
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 8px 25px rgba(0, 218, 178, 0.4)"
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  Experience Now
                </motion.button>
                <motion.button
                  className="px-8 py-3 bg-transparent text-white rounded-full font-bold text-sm border-2 border-white/30 shadow-sm hover:border-white/60"
                  whileHover={{ 
                    scale: 1.02,
                    backgroundColor: "rgba(255, 255, 255, 0.1)"
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  Watch Demo
                </motion.button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Enhanced 3D visualization */}
              <div className="relative w-full h-[500px] bg-gradient-to-br from-[var(--parkin-primary-blue)] via-[var(--parkin-primary-blue)] to-[var(--parkin-primary-green)] rounded-3xl overflow-hidden shadow-2xl">
                {/* Floating elements */}
                <motion.div
                  className="absolute top-12 left-12 w-16 h-16 bg-white/20 rounded-2xl backdrop-blur-sm"
                  animate={{ 
                    rotate: [0, 360],
                    scale: [1, 1.1, 1],
                    y: [0, -10, 0]
                  }}
                  transition={{ 
                    duration: 8, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                <motion.div
                  className="absolute top-24 right-16 w-12 h-12 bg-[var(--parkin-primary-green)]/80 rounded-full shadow-lg"
                  animate={{ 
                    y: [0, -20, 0],
                    scale: [1, 1.3, 1],
                    opacity: [0.8, 1, 0.8]
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                <motion.div
                  className="absolute bottom-20 left-20 w-20 h-20 border-3 border-white/40 rounded-2xl backdrop-blur-sm"
                  animate={{ 
                    rotate: [0, -360],
                    scale: [1, 0.8, 1]
                  }}
                  transition={{ 
                    duration: 12, 
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
                
                {/* Central feature showcase */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="relative w-48 h-48 bg-white/10 rounded-3xl backdrop-blur-lg border border-white/20 shadow-2xl"
                    animate={{ 
                      rotateY: [0, 360],
                      scale: [1, 1.05, 1]
                    }}
                    transition={{ 
                      duration: 10, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <div className="absolute inset-4 bg-gradient-to-br from-white/20 to-transparent rounded-2xl flex items-center justify-center">
                      <motion.div
                        className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg"
                        animate={{ 
                          scale: [1, 1.2, 1],
                          rotate: [0, 180, 360]
                        }}
                        transition={{ 
                          duration: 6, 
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        <div className="w-8 h-8 bg-[var(--parkin-primary-blue)] rounded-lg"></div>
                      </motion.div>
                    </div>
                  </motion.div>
                </div>
                
                {/* Particle effects */}
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-white rounded-full"
                    style={{
                      left: `${20 + i * 15}%`,
                      top: `${30 + (i % 3) * 20}%`,
                    }}
                    animate={{
                      y: [0, -20, 0],
                      opacity: [0.3, 1, 0.3],
                      scale: [0.5, 1, 0.5]
                    }}
                    transition={{
                      duration: 3 + i * 0.5,
                      repeat: Infinity,
                      delay: i * 0.2,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </div>
              
              {/* Glowing effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-[var(--parkin-primary-green)]/20 to-[var(--parkin-primary-blue)]/20 rounded-3xl blur-xl -z-10"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Explore Our Most Popular Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--parkin-dark-gray)] mb-6">
              Explore Our Most Popular Services
            </h2>
            <p className="text-xl text-[var(--text-light)] max-w-3xl mx-auto">
              Discover our comprehensive parking solutions designed for your convenience
            </p>
          </motion.div>

          {/* Embla Carousel */}
          <div className="embla overflow-hidden mb-8 py-4" ref={emblaRef}>
            <div className="embla__container flex min-h-[400px] items-stretch">
              {/* Service Card 1 */}
              <div className="embla__slide flex-[0_0_100%] md:flex-[0_0_50%] pl-4">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-all duration-300 mr-4 h-full"
                >
                  <div className="w-full h-48 bg-[#E8F4F8] rounded-xl mb-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[var(--parkin-bg-green)] to-[var(--parkin-accent-blue)] opacity-30"></div>
                    <div className="relative z-10 h-full flex items-center justify-center">
                      <Car className="w-16 h-16 text-[var(--parkin-primary-blue)]" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--parkin-dark-gray)] mb-4">
                    Pay Parking Fees
                  </h3>
                  <p className="text-[var(--text-light)] mb-6 leading-relaxed">
                    Pay for your parking sessions quickly and securely through multiple convenient methods
                  </p>
                  <motion.button
                    className="px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm shadow-sm"
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Learn More
                  </motion.button>
                </motion.div>
              </div>

              {/* Service Card 2 */}
              <div className="embla__slide flex-[0_0_100%] md:flex-[0_0_50%] pl-4">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-all duration-300 mr-4 h-full"
                >
                  <div className="w-full h-48 bg-[#FFE4E1] rounded-xl mb-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-red-100 to-red-200 opacity-60"></div>
                    <div className="relative z-10 h-full flex items-center justify-center">
                      <CreditCard className="w-16 h-16 text-red-500" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--parkin-dark-gray)] mb-4">
                    Pay for Parking
                  </h3>
                  <p className="text-[var(--text-light)] mb-6 leading-relaxed">
                    Reserve and pay for parking spots in advance with our convenient booking system
                  </p>
                  <motion.button
                    className="px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm shadow-sm"
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Learn More
                  </motion.button>
                </motion.div>
              </div>

              {/* Service Card 3 */}
              <div className="embla__slide flex-[0_0_100%] md:flex-[0_0_50%] pl-4">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-all duration-300 mr-4 h-full"
                >
                  <div className="w-full h-48 bg-[#E6F3FF] rounded-xl mb-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-200 opacity-60"></div>
                    <div className="relative z-10 h-full flex items-center justify-center">
                      <MapPin className="w-16 h-16 text-blue-500" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--parkin-dark-gray)] mb-4">
                    Searching for Parking
                  </h3>
                  <p className="text-[var(--text-light)] mb-6 leading-relaxed">
                    Find available parking spaces near your destination with real-time availability updates
                  </p>
                  <motion.button
                    className="px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm shadow-sm"
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Learn More
                  </motion.button>
                </motion.div>
              </div>

              {/* Service Card 4 */}
              <div className="embla__slide flex-[0_0_100%] md:flex-[0_0_50%] pl-4">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-all duration-300 mr-4 h-full"
                >
                  <div className="w-full h-48 bg-[#F0F8E8] rounded-xl mb-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-green-200 opacity-60"></div>
                    <div className="relative z-10 h-full flex items-center justify-center">
                      <Clock className="w-16 h-16 text-green-500" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--parkin-dark-gray)] mb-4">
                    Long Stay Parking
                  </h3>
                  <p className="text-[var(--text-light)] mb-6 leading-relaxed">
                    Extended parking solutions for long-term stays with competitive rates and flexible options
                  </p>
                  <motion.button
                    className="px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm shadow-sm"
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Learn More
                  </motion.button>
                </motion.div>
              </div>

              {/* Add more service cards to demonstrate carousel functionality */}
              <div className="embla__slide flex-[0_0_100%] md:flex-[0_0_50%] pl-4">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-all duration-300 mr-4 h-full"
                >
                  <div className="w-full h-48 bg-[#F3E8FF] rounded-xl mb-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-purple-200 opacity-60"></div>
                    <div className="relative z-10 h-full flex items-center justify-center">
                      <Smartphone className="w-16 h-16 text-purple-500" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--parkin-dark-gray)] mb-4">
                    Mobile Payments
                  </h3>
                  <p className="text-[var(--text-light)] mb-6 leading-relaxed">
                    Quick and secure mobile payment solutions with digital receipts and transaction history
                  </p>
                  <motion.button
                    className="px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm shadow-sm"
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Learn More
                  </motion.button>
                </motion.div>
              </div>

              <div className="embla__slide flex-[0_0_100%] md:flex-[0_0_50%] pl-4">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-all duration-300 mr-4 h-full"
                >
                  <div className="w-full h-48 bg-[#FFF4E6] rounded-xl mb-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-100 to-orange-200 opacity-60"></div>
                    <div className="relative z-10 h-full flex items-center justify-center">
                      <Download className="w-16 h-16 text-orange-500" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--parkin-dark-gray)] mb-4">
                    Digital Receipts
                  </h3>
                  <p className="text-[var(--text-light)] mb-6 leading-relaxed">
                    Automatically generated digital receipts with detailed parking session information and expenses
                  </p>
                  <motion.button
                    className="px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm shadow-sm"
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Learn More
                  </motion.button>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Carousel Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <motion.button
              onClick={scrollPrev}
              className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[var(--parkin-primary-blue)] hover:bg-[var(--parkin-primary-blue)] hover:text-white transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>
            <div className="text-sm text-[var(--text-light)] font-medium">
              Swipe or use arrows to explore services
            </div>
            <motion.button
              onClick={scrollNext}
              className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[var(--parkin-primary-blue)] hover:bg-[var(--parkin-primary-blue)] hover:text-white transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>
        </div>
      </section>

      {/* Personalized Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--parkin-dark-gray)] mb-6">
              Personalized Features for the Ultimate Parking Convenience
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-full h-64 bg-[#E8F4F8] rounded-xl mb-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--parkin-bg-green)] to-[var(--parkin-accent-blue)] opacity-30"></div>
                <div className="relative z-10 h-full flex items-center justify-center">
                  <Smartphone className="w-20 h-20 text-[var(--parkin-primary-blue)]" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-[var(--parkin-dark-gray)] mb-4">
                Personalized Notifications
              </h3>
              <p className="text-[var(--text-light)] leading-relaxed">
                Get customized alerts and reminders based on your parking habits and preferences
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-full h-64 bg-[#FFE4E1] rounded-xl mb-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-red-100 to-red-200 opacity-60"></div>
                <div className="relative z-10 h-full flex items-center justify-center">
                  <Clock className="w-20 h-20 text-red-500" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-[var(--parkin-dark-gray)] mb-4">
                Parking Session Management
              </h3>
              <p className="text-[var(--text-light)] leading-relaxed">
                Manage your active parking sessions, extend time, and track your parking history easily
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-full h-64 bg-[#E6F3FF] rounded-xl mb-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-200 opacity-60"></div>
                <div className="relative z-10 h-full flex items-center justify-center">
                  <CreditCard className="w-20 h-20 text-blue-500" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-[var(--parkin-dark-gray)] mb-4">
                Integrated Payments
              </h3>
              <p className="text-[var(--text-light)] leading-relaxed">
                Seamless payment integration with your preferred methods and automatic transaction history
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Need Help Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--parkin-dark-gray)] mb-6">
              Need Help?
            </h2>
            <p className="text-xl text-[var(--text-light)] max-w-3xl mx-auto">
              We're here for you! If you have any questions or need assistance, don't hesitate to reach out. Contact our support team for quick and friendly help.
            </p>
          </motion.div>

          <div className="flex justify-center">
            <motion.button
              className="px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm shadow-sm"
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
              }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              Contact Us
            </motion.button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--parkin-dark-gray)] text-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <img 
                src={parkinLogo} 
                alt="Parkin Logo" 
                className="h-10 w-auto mb-6 filter brightness-0 invert"
              />
              <p className="text-gray-400 mb-6 max-w-md">
                Revolutionizing urban parking with smart technology and seamless user experiences across Dubai.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-[var(--parkin-primary-blue)] rounded-full flex items-center justify-center cursor-pointer hover:bg-[var(--parkin-accent-blue)] transition-colors">
                  <span className="text-sm font-bold">f</span>
                </div>
                <div className="w-10 h-10 bg-[var(--parkin-primary-blue)] rounded-full flex items-center justify-center cursor-pointer hover:bg-[var(--parkin-accent-blue)] transition-colors">
                  <span className="text-sm font-bold">t</span>
                </div>
                <div className="w-10 h-10 bg-[var(--parkin-primary-blue)] rounded-full flex items-center justify-center cursor-pointer hover:bg-[var(--parkin-accent-blue)] transition-colors">
                  <span className="text-sm font-bold">in</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">How It Works</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2025 Parkin. All rights reserved. This is a demo website for showcase purposes.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}