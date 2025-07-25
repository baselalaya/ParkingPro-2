import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { 
  MapPin, 
  Clock, 
  CreditCard, 
  Search, 
  Car, 
  Smartphone, 
  Download, 
  ChevronDown,
  Plus,
  Minus,
  Globe
} from "lucide-react";
import parkinLogo from "@assets/parkin-logo.svg";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [language, setLanguage] = useState("EN");
  const { scrollY } = useScroll();
  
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
                className="px-6 py-2 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm shadow-sm flex items-center space-x-2"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                }}
              >
                <Download className="w-4 h-4" />
                <span>Download App</span>
              </motion.button>
            </nav>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[var(--parkin-bg-green)] via-white to-[var(--parkin-bg-green)]">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-20 left-10 w-3 h-3 bg-[var(--parkin-primary-blue)] rounded-full"
            animate={{ y: [0, -20, 0], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-40 right-20 w-2 h-2 bg-[var(--parkin-primary-green)] rounded-full"
            animate={{ y: [0, -15, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
          />
          <motion.div
            className="absolute bottom-40 left-20 w-4 h-4 bg-[var(--parkin-accent-blue)] rounded-full"
            animate={{ y: [0, -25, 0], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 4, repeat: Infinity, delay: 1 }}
          />
        </div>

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
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                }}
              >
                Get Started Now
              </motion.button>
              <motion.button
                className="px-8 py-3 bg-transparent text-[var(--parkin-primary-blue)] rounded-full font-bold text-sm transition-all duration-300 border-2 border-[var(--parkin-primary-blue)]"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.15)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 80, 96, 0.1)"
                }}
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
            className="max-w-2xl mx-auto"
          >
            <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
              <div className="flex items-center space-x-4">
                <Search className="w-6 h-6 text-[var(--parkin-primary-blue)]" />
                <input
                  type="text"
                  placeholder="Search for parking near you..."
                  className="flex-1 text-lg border-none outline-none placeholder-gray-400"
                />
                <motion.button 
                  className="px-6 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm shadow-sm"
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                  }}
                  whileTap={{ 
                    scale: 0.98,
                    boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                  }}
                >
                  Search
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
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
              Why Choose Parkin?
            </h2>
            <p className="text-xl text-[var(--text-light)] max-w-3xl mx-auto">
              Experience the future of parking with our innovative features designed for modern urban mobility.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <div className="w-16 h-16 bg-[var(--parkin-bg-green)] rounded-2xl flex items-center justify-center mb-6 text-[var(--parkin-primary-blue)]">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-[var(--parkin-dark-gray)] mb-4">
                  {feature.title}
                </h3>
                <p className="text-[var(--text-light)] leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="py-20 bg-[var(--parkin-bg-green)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--parkin-dark-gray)] mb-6">
              Real-Time Parking Map
            </h2>
            <p className="text-xl text-[var(--text-light)]">
              See available parking spots updated in real-time across Dubai
            </p>
          </div>

          <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--parkin-bg-green)] to-white opacity-50"></div>
            <div className="relative z-10 h-full flex items-center justify-center">
              {/* Animated Parking Pins */}
              <motion.div
                className="absolute top-20 left-20 w-4 h-4 bg-[var(--parkin-primary-green)] rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div
                className="absolute top-32 right-24 w-4 h-4 bg-[var(--parkin-primary-blue)] rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              />
              <motion.div
                className="absolute bottom-24 left-32 w-4 h-4 bg-[var(--parkin-primary-green)] rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              />
              <motion.div
                className="absolute bottom-32 right-20 w-4 h-4 bg-[var(--parkin-accent-blue)] rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
              />
              <motion.div
                className="absolute top-40 left-1/2 w-4 h-4 bg-[var(--parkin-primary-green)] rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.8 }}
              />

              <div className="text-center">
                <MapPin className="w-16 h-16 text-[var(--parkin-primary-blue)] mx-auto mb-4" />
                <p className="text-lg font-semibold text-[var(--parkin-dark-gray)]">Interactive Map View</p>
                <p className="text-[var(--text-light)]">5 available spots nearby</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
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
              How It Works
            </h2>
            <p className="text-xl text-[var(--text-light)] max-w-3xl mx-auto">
              Get started with Parkin in three simple steps
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-12">
            {howItWorksSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.3 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="relative mb-8">
                  <div className="w-24 h-24 bg-[var(--parkin-primary-blue)] rounded-full flex items-center justify-center mx-auto text-white mb-4">
                    {step.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-12 h-12 bg-[var(--parkin-primary-green)] rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {step.number}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-[var(--parkin-dark-gray)] mb-4">
                  {step.title}
                </h3>
                <p className="text-[var(--text-light)] leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* App Download Section */}
      <section className="py-20 bg-[var(--parkin-bg-green)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-[var(--parkin-dark-gray)] mb-6">
                Download the
                <br />
                <span className="text-[var(--parkin-primary-blue)]">Parkin App</span>
              </h2>
              <p className="text-xl text-[var(--text-light)] mb-8">
                Get the full Parkin experience on your mobile device. Available for iOS and Android.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.div
                  className="flex items-center space-x-3 bg-black text-white px-6 py-3 rounded-full cursor-pointer shadow-sm"
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 8px 25px rgba(0, 0, 0, 0.25)"
                  }}
                  whileTap={{ 
                    scale: 0.98,
                    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.15)"
                  }}
                >
                  <Download className="w-6 h-6" />
                  <div>
                    <p className="text-xs">Download on the</p>
                    <p className="font-bold text-sm">App Store</p>
                  </div>
                </motion.div>
                
                <motion.div
                  className="flex items-center space-x-3 bg-black text-white px-6 py-3 rounded-full cursor-pointer shadow-sm"
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 8px 25px rgba(0, 0, 0, 0.25)"
                  }}
                  whileTap={{ 
                    scale: 0.98,
                    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.15)"
                  }}
                >
                  <Download className="w-6 h-6" />
                  <div>
                    <p className="text-xs">Get it on</p>
                    <p className="font-bold text-sm">Google Play</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="w-80 h-96 bg-gradient-to-br from-[var(--parkin-primary-blue)] to-[var(--parkin-accent-blue)] rounded-3xl mx-auto shadow-2xl relative overflow-hidden">
                <div className="absolute inset-4 bg-white rounded-2xl p-6">
                  <div className="w-full h-8 bg-[var(--parkin-bg-green)] rounded-lg mb-4"></div>
                  <div className="w-3/4 h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="w-1/2 h-4 bg-gray-200 rounded mb-6"></div>
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="h-20 bg-[var(--parkin-bg-green)] rounded-lg"></div>
                    <div className="h-20 bg-[var(--parkin-bg-green)] rounded-lg"></div>
                  </div>
                  <div className="w-full h-32 bg-gradient-to-br from-[var(--parkin-primary-blue)]/20 to-[var(--parkin-primary-green)]/20 rounded-lg"></div>
                </div>
                <Smartphone className="absolute bottom-4 right-4 w-8 h-8 text-white/30" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--parkin-dark-gray)] mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-[var(--text-light)]">
              Everything you need to know about Parkin
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="text-lg font-semibold text-[var(--parkin-dark-gray)]">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openFAQ === index ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Plus className="w-5 h-5 text-[var(--parkin-primary-blue)]" />
                  </motion.div>
                </button>
                
                <motion.div
                  initial={false}
                  animate={{ 
                    height: openFAQ === index ? "auto" : 0,
                    opacity: openFAQ === index ? 1 : 0 
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 text-[var(--text-light)] leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              </motion.div>
            ))}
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