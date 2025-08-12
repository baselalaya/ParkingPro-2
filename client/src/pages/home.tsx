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
import appStoreIcon from "@assets/appstore.svg";
import googlePlayIcon from "@assets/google-play.svg";
import Header from "@/components/Header";
import FloatingPanel from "@/components/FloatingPanel";
import ParkingForm from "@/components/parking-form";
import ParkingFormCollapsed from "@/components/parking-form-collapsed";
import parkingFinesApp from "@assets/en_1753430988008.jpg";
import parkingSpacesAerial from "@assets/Pay for Parking-min_0_1753430988009.png";
import parkingAppMap from "@assets/get-app.12e87161_1753430988008.png";
import undergroundParking from "@assets/Subscribe to a Parking_0_1753430988009.png";
import dubaiParkingPermit from "@assets/Get a Permit_0_1753430988008.png";
// App features for personalized section
import appNotifications from "@assets/Get a Permit_0_1753430988008.png";
import appPayments from "@assets/Pay for Parking-min_0_1753430988009.png";
import appSubscription from "@assets/Subscribe to a Parking_0_1753430988009.png";
// Hero slider images
import heroPayFines from "@assets/en_1753435150996.jpg";
import heroSmartParking from "@assets/Pay for Parking-min_0_1753435150996.png";
import heroSubscription from "@assets/Subscribe to a Parking_0_1753435150996.png";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const { scrollY } = useScroll();
  
  // Embla carousel setup for services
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

  // Hero slider setup
  const [emblaHeroRef, emblaHeroApi] = useEmblaCarousel({ 
    loop: true,
    slidesToScroll: 1
  });
  const [selectedHeroIndex, setSelectedHeroIndex] = useState(0);

  const scrollPrevHero = useCallback(() => {
    if (emblaHeroApi) emblaHeroApi.scrollPrev()
  }, [emblaHeroApi]);

  const scrollNextHero = useCallback(() => {
    if (emblaHeroApi) emblaHeroApi.scrollNext()
  }, [emblaHeroApi]);

  const scrollToHero = useCallback((index: number) => {
    if (emblaHeroApi) emblaHeroApi.scrollTo(index)
  }, [emblaHeroApi]);

  const onSelectHero = useCallback(() => {
    if (!emblaHeroApi) return;
    setSelectedHeroIndex(emblaHeroApi.selectedScrollSnap());
  }, [emblaHeroApi, setSelectedHeroIndex]);

  useEffect(() => {
    if (!emblaHeroApi) return;
    onSelectHero();
    emblaHeroApi.on('select', onSelectHero);
  }, [emblaHeroApi, onSelectHero]);
  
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
      {/* Header Component */}
      <Header />
      
      {/* Hero Slider Section */}
      <section className="relative min-h-screen overflow-hidden">
        <div className="embla-hero overflow-hidden min-h-screen" ref={emblaHeroRef}>
          <div className="embla__container-hero flex min-h-screen">
            
            {/* Slide 1 - Smart Parking */}
            <div className="embla__slide-hero flex-[0_0_100%] relative min-h-screen">
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage: `url(${heroSmartParking})`
                }}
              >
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--parkin-primary-blue)]/20 via-transparent to-[var(--parkin-bg-green)]/20"></div>
              </div>
              
              {/* Content */}
              <div className="relative z-10 min-h-screen flex items-center justify-center pb-32 sm:pb-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-12"
                  >
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-4 md:mb-6 leading-tight drop-">
                      Smart Parking
                      <br />
                      <span className="text-[var(--parkin-primary-green)]">Made Simple</span>
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 md:mb-12 max-w-3xl mx-auto drop- px-4 sm:px-0">
                      Find, reserve, and pay for parking instantly across Dubai with our intelligent parking management system.
                    </p>
                    
                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4 sm:px-0 mb-8">
                      <motion.button
                        className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm "
                        whileHover={{ 
                          scale: 1.02,
                          boxShadow: "0 12px 30px rgba(0, 80, 96, 0.4)"
                        }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Get Started Now
                      </motion.button>
                      <motion.button
                        className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-transparent text-white rounded-full font-bold text-sm border-2 border-white  backdrop-blur-sm"
                        whileHover={{ 
                          scale: 1.02,
                          boxShadow: "0 12px 30px rgba(255, 255, 255, 0.2)"
                        }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Watch Demo
                      </motion.button>
                    </div>


                  </motion.div>
                </div>
              </div>
            </div>

            {/* Slide 2 - Pay Fines */}
            <div className="embla__slide-hero flex-[0_0_100%] relative min-h-screen">
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage: `url(${heroPayFines})`
                }}
              >
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--parkin-primary-blue)]/20 via-transparent to-[var(--parkin-bg-green)]/20"></div>
              </div>
              
              {/* Content */}
              <div className="relative z-10 min-h-screen flex items-center justify-center pb-32 sm:pb-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-12"
                  >
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-4 md:mb-6 leading-tight drop-">
                      Pay Your Fines
                      <br />
                      <span className="text-[var(--parkin-primary-green)]">Instantly</span>
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 md:mb-12 max-w-3xl mx-auto drop- px-4 sm:px-0">
                      Quick and secure fine payments with multiple search options. Resolve your parking violations with ease.
                    </p>
                    
                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4 sm:px-0">
                      <motion.button
                        className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm "
                        whileHover={{ 
                          scale: 1.02,
                          boxShadow: "0 12px 30px rgba(0, 80, 96, 0.4)"
                        }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Pay Fines Now
                      </motion.button>
                      <motion.button
                        className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-transparent text-white rounded-full font-bold text-sm border-2 border-white  backdrop-blur-sm"
                        whileHover={{ 
                          scale: 1.02,
                          boxShadow: "0 12px 30px rgba(255, 255, 255, 0.2)"
                        }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Learn More
                      </motion.button>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Slide 3 - Subscription */}
            <div className="embla__slide-hero flex-[0_0_100%] relative min-h-screen">
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage: `url(${heroSubscription})`
                }}
              >
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--parkin-primary-blue)]/20 via-transparent to-[var(--parkin-bg-green)]/20"></div>
              </div>
              
              {/* Content */}
              <div className="relative z-10 min-h-screen flex items-center justify-center pb-32 sm:pb-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-12"
                  >
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-4 md:mb-6 leading-tight drop-">
                      Subscribe &
                      <br />
                      <span className="text-[var(--parkin-primary-green)]">Save More</span>
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 md:mb-12 max-w-3xl mx-auto drop- px-4 sm:px-0">
                      Get unlimited parking access with flexible subscription plans. Perfect for daily commuters and frequent visitors.
                    </p>
                    
                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4 sm:px-0">
                      <motion.button
                        className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm "
                        whileHover={{ 
                          scale: 1.02,
                          boxShadow: "0 12px 30px rgba(0, 80, 96, 0.4)"
                        }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Subscribe Now
                      </motion.button>
                      <motion.button
                        className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-transparent text-white rounded-full font-bold text-sm border-2 border-white  backdrop-blur-sm"
                        whileHover={{ 
                          scale: 1.02,
                          boxShadow: "0 12px 30px rgba(255, 255, 255, 0.2)"
                        }}
                        whileTap={{ scale: 0.98 }}
                      >
                        View Plans
                      </motion.button>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>





        {/* Fixed Parking Widget - Stays visible across all slides */}
        <div className="absolute bottom-52 sm:bottom-32 lg:bottom-40 xl:bottom-44 left-0 right-0 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-full max-w-sm sm:max-w-2xl lg:max-w-3xl mx-auto px-2 sm:px-4"
            >
              <ParkingFormCollapsed />
            </motion.div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={() => scrollPrevHero()}
          className="absolute left-4 sm:left-6 top-1/2 transform -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
        <button
          onClick={() => scrollNextHero()}
          className="absolute right-4 sm:right-6 top-1/2 transform -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Scroll Down Indicator */}
        <motion.div 
          className="absolute bottom-2 sm:bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center cursor-pointer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          onClick={() => {
            const nextSection = document.querySelector('.py-20');
            nextSection?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span className="text-white text-xs sm:text-sm mb-1 sm:mb-2 font-medium">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/60 rounded-full flex justify-center relative"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-0.5 h-2 sm:w-1 sm:h-3 bg-white/80 rounded-full mt-1.5 sm:mt-2"
            />
          </motion.div>
        </motion.div>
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
              className="bg-white rounded-2xl p-8 transition-all duration-300 flex flex-col h-full"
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
                className="px-8 py-3 bg-transparent text-[var(--parkin-primary-blue)] border-2 border-[var(--parkin-primary-blue)] rounded-full font-bold text-sm  transition-all duration-300"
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
              className="bg-white rounded-2xl p-8 transition-all duration-300 flex flex-col h-full"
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
                className="px-8 py-3 bg-transparent text-[var(--parkin-primary-blue)] border-2 border-[var(--parkin-primary-blue)] rounded-full font-bold text-sm  transition-all duration-300"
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
              className="bg-white rounded-2xl p-8 transition-all duration-300 flex flex-col h-full"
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
                className="px-8 py-3 bg-transparent text-[var(--parkin-primary-blue)] border-2 border-[var(--parkin-primary-blue)] rounded-full font-bold text-sm  transition-all duration-300"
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

      {/* Modern 2025 Variant: Payment Methods Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-[0.02]">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <defs>
              <pattern id="payment-grid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="10" cy="10" r="1" fill="currentColor"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#payment-grid)"/>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          {/* Modern Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--parkin-primary-blue)]/10 rounded-full text-[var(--parkin-primary-blue)] font-semibold text-sm mb-6">
              <div className="w-2 h-2 bg-[var(--parkin-primary-blue)] rounded-full animate-pulse"></div>
              Payment Solutions 2025
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-[var(--parkin-dark-gray)] mb-6 tracking-tight">
              Smart Payment
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[var(--parkin-primary-blue)] to-[var(--parkin-primary-green)]">
                Experience
              </span>
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Revolutionary payment methods designed for the future of urban mobility and seamless transactions.
            </p>
          </motion.div>

          {/* Modern Cards Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Card 1: AI-Powered Rates */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--parkin-primary-blue)]/5 to-transparent rounded-3xl transform rotate-1 group-hover:rotate-0 transition-transform duration-500"></div>
              <div className="relative bg-white/80 backdrop-blur-sm border border-white/50 rounded-3xl p-8 h-full transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-[var(--parkin-primary-blue)]/10">
                {/* Modern Icon */}
                <div className="relative mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-[var(--parkin-primary-blue)] to-[var(--parkin-primary-blue)]/80 rounded-2xl flex items-center justify-center rotate-3 group-hover:rotate-0 transition-transform duration-500">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-[var(--parkin-primary-green)] rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-[var(--parkin-dark-gray)] mb-4 group-hover:text-[var(--parkin-primary-blue)] transition-colors duration-300">
                  AI-Dynamic Pricing
                </h3>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  Machine learning algorithms analyze real-time demand patterns, traffic flow, and peak hours to provide optimal pricing strategies that save you money.
                </p>
                
                {/* Progress Indicator */}
                <div className="mb-6">
                  <div className="flex justify-between text-sm text-slate-500 mb-2">
                    <span>Smart Savings</span>
                    <span>85%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <motion.div 
                      className="h-2 bg-gradient-to-r from-[var(--parkin-primary-blue)] to-[var(--parkin-primary-green)] rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: "85%" }}
                      transition={{ duration: 1.5, delay: 0.5 }}
                      viewport={{ once: true }}
                    ></motion.div>
                  </div>
                </div>

                <motion.button
                  className="w-full px-6 py-4 bg-gradient-to-r from-[var(--parkin-primary-blue)] to-[var(--parkin-primary-blue)]/90 text-white rounded-2xl font-semibold text-sm transition-all duration-300 group-hover:shadow-lg group-hover:shadow-[var(--parkin-primary-blue)]/25"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Explore AI Rates
                </motion.button>
              </div>
            </motion.div>

            {/* Card 2: Zone Intelligence */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--parkin-primary-green)]/5 to-transparent rounded-3xl transform -rotate-1 group-hover:rotate-0 transition-transform duration-500"></div>
              <div className="relative bg-white/80 backdrop-blur-sm border border-white/50 rounded-3xl p-8 h-full transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-[var(--parkin-primary-green)]/10">
                {/* Modern Icon */}
                <div className="relative mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-[var(--parkin-primary-green)] to-[var(--parkin-primary-green)]/80 rounded-2xl flex items-center justify-center -rotate-3 group-hover:rotate-0 transition-transform duration-500">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                  </div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-[var(--parkin-primary-blue)] rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">3D</span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-[var(--parkin-dark-gray)] mb-4 group-hover:text-[var(--parkin-primary-green)] transition-colors duration-300">
                  3D Zone Mapping
                </h3>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  Interactive 3D maps with augmented reality overlays show real-time parking availability, pricing tiers, and optimal routes to your destination.
                </p>

                {/* Feature Pills */}
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-[var(--parkin-primary-green)]/10 text-[var(--parkin-primary-green)] rounded-full text-xs font-medium">
                    AR Enabled
                  </span>
                  <span className="px-3 py-1 bg-[var(--parkin-primary-green)]/10 text-[var(--parkin-primary-green)] rounded-full text-xs font-medium">
                    Real-time
                  </span>
                  <span className="px-3 py-1 bg-[var(--parkin-primary-green)]/10 text-[var(--parkin-primary-green)] rounded-full text-xs font-medium">
                    GPS Guided
                  </span>
                </div>

                <motion.button
                  className="w-full px-6 py-4 bg-gradient-to-r from-[var(--parkin-primary-green)] to-[var(--parkin-primary-green)]/90 text-white rounded-2xl font-semibold text-sm transition-all duration-300 group-hover:shadow-lg group-hover:shadow-[var(--parkin-primary-green)]/25"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  View 3D Map
                </motion.button>
              </div>
            </motion.div>

            {/* Card 3: Quantum Payments */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent rounded-3xl transform rotate-1 group-hover:rotate-0 transition-transform duration-500"></div>
              <div className="relative bg-white/80 backdrop-blur-sm border border-white/50 rounded-3xl p-8 h-full transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-purple-500/10">
                {/* Modern Icon */}
                <div className="relative mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center rotate-3 group-hover:rotate-0 transition-transform duration-500">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-[var(--parkin-dark-gray)] mb-4 group-hover:text-purple-500 transition-colors duration-300">
                  Quantum Security
                </h3>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  Next-generation contactless payments with quantum encryption, biometric verification, and instant settlement for maximum security and speed.
                </p>

                {/* Security Indicators */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-slate-600">Quantum Encrypted</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-slate-600">Biometric Verified</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-slate-600">Instant Settlement</span>
                  </div>
                </div>

                <motion.button
                  className="w-full px-6 py-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-2xl font-semibold text-sm transition-all duration-300 group-hover:shadow-lg group-hover:shadow-purple-500/25"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Secure Payment
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <motion.button
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[var(--parkin-primary-blue)] via-[var(--parkin-primary-blue)] to-[var(--parkin-primary-green)] text-white rounded-2xl font-semibold text-sm transition-all duration-300 shadow-lg shadow-[var(--parkin-primary-blue)]/25"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(0, 80, 96, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              Experience All Payment Methods
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.button>
          </motion.div>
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
      <section className="py-20 bg-gray-600 relative overflow-hidden text-[#005060]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                New Feature!
              </h2>
              
              <p className="text-white/90 text-lg leading-relaxed">
                Take control and manage your subscription with ease from your Parkin dashboard. Renew your card, Update your vehicle details, or modify your subscription terms with just a few clicks.
              </p>
              
              <motion.button
                className="px-8 py-3 bg-transparent text-white border-2 border-white rounded-full font-bold text-sm  transition-all duration-300"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(255, 255, 255, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(255, 255, 255, 0.15)"
                }}
              >
                Check it Out
              </motion.button>
            </motion.div>
            
            {/* Right Content - Mobile Wireframe */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative flex items-center justify-center"
            >
              {/* Mobile Phone Wireframe */}
              <div className="relative">
                {/* Phone Frame */}
                <div className="w-64 h-96 bg-gray-100 rounded-3xl border-8 border-gray-300  relative overflow-hidden">
                  {/* Screen Content */}
                  <div className="absolute inset-2 bg-white rounded-2xl overflow-hidden">
                    {/* Status Bar */}
                    <div className="h-6 bg-gray-50 flex items-center justify-between px-4">
                      <div className="flex gap-1">
                        <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                        <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                        <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                      </div>
                      <div className="w-4 h-2 bg-gray-400 rounded-sm"></div>
                    </div>
                    
                    {/* Header */}
                    <div className="p-4 border-b border-gray-100">
                      <div className="w-20 h-4 bg-[var(--parkin-primary-blue)] rounded-sm mb-2"></div>
                      <div className="w-32 h-3 bg-gray-200 rounded-sm"></div>
                    </div>
                    
                    {/* Dashboard Cards */}
                    <div className="p-4 space-y-3">
                      {/* Subscription Card */}
                      <div className="bg-[var(--parkin-bg-green)] rounded-xl p-3 border border-[var(--parkin-primary-green)]/20">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-3 h-3 bg-[var(--parkin-primary-green)] rounded-full"></div>
                          <div className="w-20 h-2 bg-[var(--parkin-primary-green)] rounded-sm"></div>
                        </div>
                        <div className="space-y-1">
                          <div className="w-full h-2 bg-[var(--parkin-primary-green)]/30 rounded-sm"></div>
                          <div className="w-3/4 h-2 bg-[var(--parkin-primary-green)]/30 rounded-sm"></div>
                        </div>
                      </div>
                      
                      {/* Vehicle Details Card */}
                      <div className="bg-gray-50 rounded-xl p-3 border border-gray-200">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-3 h-3 bg-[var(--parkin-primary-blue)] rounded-sm"></div>
                          <div className="w-16 h-2 bg-[var(--parkin-primary-blue)] rounded-sm"></div>
                        </div>
                        <div className="space-y-1">
                          <div className="w-5/6 h-2 bg-gray-300 rounded-sm"></div>
                          <div className="w-2/3 h-2 bg-gray-300 rounded-sm"></div>
                        </div>
                      </div>
                      
                      {/* Payment Card */}
                      <div className="bg-gray-50 rounded-xl p-3 border border-gray-200">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                          <div className="w-14 h-2 bg-gray-400 rounded-sm"></div>
                        </div>
                        <div className="space-y-1">
                          <div className="w-4/5 h-2 bg-gray-300 rounded-sm"></div>
                          <div className="w-1/2 h-2 bg-gray-300 rounded-sm"></div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Bottom Navigation */}
                    <div className="absolute bottom-0 left-0 right-0 h-12 bg-gray-50 border-t border-gray-200 flex items-center justify-around">
                      <div className="w-4 h-4 bg-[var(--parkin-primary-blue)] rounded-sm"></div>
                      <div className="w-4 h-4 bg-gray-300 rounded-sm"></div>
                      <div className="w-4 h-4 bg-gray-300 rounded-sm"></div>
                      <div className="w-4 h-4 bg-gray-300 rounded-sm"></div>
                    </div>
                  </div>
                  
                  {/* Home Indicator */}
                  <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gray-400 rounded-full"></div>
                </div>
              </div>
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
            <div className="embla__container flex min-h-[480px] items-stretch">
              {/* Service Card 1 */}
              <div className="embla__slide flex-[0_0_100%] md:flex-[0_0_50%] pl-4">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-3xl p-6 transition-all duration-300 mr-4 h-full border border-gray-100 flex flex-col"
                >
                  <div className="w-full h-56 rounded-xl mb-6 relative overflow-hidden ">
                    <img 
                      src={parkingFinesApp}
                      alt="Parkin app showing parking fines interface"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--parkin-dark-gray)] mb-3">
                    Pay Parking Fees
                  </h3>
                  <p className="text-[var(--text-light)] mb-6 leading-relaxed text-sm flex-grow">
                    Pay for your parking sessions quickly and securely through multiple convenient methods
                  </p>
                  <motion.button
                    className="px-8 py-3 bg-transparent text-[var(--parkin-primary-blue)] border-2 border-[var(--parkin-primary-blue)] rounded-full font-bold text-sm  transition-all duration-300"
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                    }}
                    whileTap={{ 
                      scale: 0.98,
                      boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                    }}
                  >
                    Pay Now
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
                  className="bg-white rounded-3xl p-6 transition-all duration-300 mr-4 h-full border border-gray-100 flex flex-col"
                >
                  <div className="w-full h-56 rounded-xl mb-6 relative overflow-hidden ">
                    <img 
                      src={parkingSpacesAerial}
                      alt="Aerial view of parking spaces with cars"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--parkin-dark-gray)] mb-3">
                    Pay for Parking
                  </h3>
                  <p className="text-[var(--text-light)] mb-6 leading-relaxed text-sm flex-grow">
                    Reserve and pay for parking spots in advance with our convenient booking system
                  </p>
                  <motion.button
                    className="px-8 py-3 bg-transparent text-[var(--parkin-primary-blue)] border-2 border-[var(--parkin-primary-blue)] rounded-full font-bold text-sm  transition-all duration-300"
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                    }}
                    whileTap={{ 
                      scale: 0.98,
                      boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                    }}
                  >
                    Book Spot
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
                  className="bg-white rounded-3xl p-6 transition-all duration-300 mr-4 h-full border border-gray-100 flex flex-col"
                >
                  <div className="w-full h-56 rounded-xl mb-6 relative overflow-hidden ">
                    <img 
                      src={parkingAppMap}
                      alt="Parkin app map showing parking zone detection"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--parkin-dark-gray)] mb-3">
                    Searching for Parking
                  </h3>
                  <p className="text-[var(--text-light)] mb-6 leading-relaxed text-sm flex-grow">
                    Find available parking spaces near your destination with real-time availability updates
                  </p>
                  <motion.button
                    className="px-8 py-3 bg-transparent text-[var(--parkin-primary-blue)] border-2 border-[var(--parkin-primary-blue)] rounded-full font-bold text-sm  transition-all duration-300"
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                    }}
                    whileTap={{ 
                      scale: 0.98,
                      boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                    }}
                  >
                    Find Parking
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
                  className="bg-white rounded-3xl p-6 transition-all duration-300 mr-4 h-full border border-gray-100 flex flex-col"
                >
                  <div className="w-full h-56 rounded-xl mb-6 relative overflow-hidden ">
                    <img 
                      src={undergroundParking}
                      alt="Underground parking garage with multiple vehicles"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--parkin-dark-gray)] mb-3">
                    Long Stay Parking
                  </h3>
                  <p className="text-[var(--text-light)] mb-6 leading-relaxed text-sm flex-grow">
                    Extended parking solutions for long-term stays with competitive rates and flexible options
                  </p>
                  <motion.button
                    className="px-8 py-3 bg-transparent text-[var(--parkin-primary-blue)] border-2 border-[var(--parkin-primary-blue)] rounded-full font-bold text-sm  transition-all duration-300"
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                    }}
                    whileTap={{ 
                      scale: 0.98,
                      boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                    }}
                  >
                    Reserve Long Stay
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
                  className="bg-white rounded-3xl p-6 transition-all duration-300 mr-4 h-full border border-gray-100 flex flex-col"
                >
                  <div className="w-full h-56 rounded-xl mb-6 relative overflow-hidden ">
                    <img 
                      src={parkingFinesApp}
                      alt="Mobile app interface for parking payments"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--parkin-dark-gray)] mb-3">
                    Mobile Payments
                  </h3>
                  <p className="text-[var(--text-light)] mb-6 leading-relaxed text-sm flex-grow">
                    Quick and secure mobile payment solutions with digital receipts and transaction history
                  </p>
                  <motion.button
                    className="px-8 py-3 bg-transparent text-[var(--parkin-primary-blue)] border-2 border-[var(--parkin-primary-blue)] rounded-full font-bold text-sm  transition-all duration-300"
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                    }}
                    whileTap={{ 
                      scale: 0.98,
                      boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                    }}
                  >
                    Pay Mobile
                  </motion.button>
                </motion.div>
              </div>

              <div className="embla__slide flex-[0_0_100%] md:flex-[0_0_50%] pl-4">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-3xl p-6 transition-all duration-300 mr-4 h-full border border-gray-100 flex flex-col"
                >
                  <div className="w-full h-56 rounded-xl mb-6 relative overflow-hidden ">
                    <img 
                      src={dubaiParkingPermit}
                      alt="Dubai city parking area with permit system"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--parkin-dark-gray)] mb-3">
                    Digital Receipts
                  </h3>
                  <p className="text-[var(--text-light)] mb-6 leading-relaxed text-sm flex-grow">
                    Automatically generated digital receipts with detailed parking session information and expenses
                  </p>
                  <motion.button
                    className="px-8 py-3 bg-transparent text-[var(--parkin-primary-blue)] border-2 border-[var(--parkin-primary-blue)] rounded-full font-bold text-sm  transition-all duration-300"
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                    }}
                    whileTap={{ 
                      scale: 0.98,
                      boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                    }}
                  >
                    View Receipts
                  </motion.button>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Carousel Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <motion.button
              onClick={scrollPrev}
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[var(--parkin-primary-blue)] hover:bg-[var(--parkin-primary-blue)] hover:text-white transition-all duration-300"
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
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[var(--parkin-primary-blue)] hover:bg-[var(--parkin-primary-blue)] hover:text-white transition-all duration-300"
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
            <p className="text-xl text-[var(--text-light)] max-w-4xl mx-auto">
              Seamlessly tailored to your needs, our innovative features redefine the parking experience, ensuring smooth transactions, streamlined management, and hassle-free payments
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-full h-64 bg-white rounded-xl mb-6 relative overflow-hidden">
                <img 
                  src={appNotifications} 
                  alt="Parkin App Notifications" 
                  className="w-full h-full object-cover"
                />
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
              <div className="w-full h-64 bg-white rounded-xl mb-6 relative overflow-hidden">
                <img 
                  src={appPayments} 
                  alt="Parkin App Payment Management" 
                  className="w-full h-full object-cover"
                />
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
              <div className="w-full h-64 bg-white rounded-xl mb-6 relative overflow-hidden">
                <img 
                  src={appSubscription} 
                  alt="Parkin App Subscription Features" 
                  className="w-full h-full object-cover"
                />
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
              className="px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm "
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
      <footer className="bg-[var(--parkin-primary-blue)] text-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12">
            {/* Logo and Tagline Section */}
            <div className="md:col-span-1">
              <img 
                src={parkinLogo} 
                alt="Parkin Logo" 
                className="h-12 w-auto mb-4 filter brightness-0 invert"
              />
              <p className="text-white text-sm mb-8 font-medium">
                Easy Parking Effortless Living
              </p>
              
              {/* Get the App Section */}
              <div className="mb-6">
                <h4 className="text-white font-bold text-sm mb-4">Get the App</h4>
                <div className="flex flex-col space-y-3">
                  <a href="#" className="inline-block">
                    <img 
                      src={appStoreIcon} 
                      alt="Download on the App Store" 
                      className="h-12 w-auto hover:opacity-80 transition-opacity filter brightness-0 invert"
                    />
                  </a>
                  <a href="#" className="inline-block">
                    <img 
                      src={googlePlayIcon} 
                      alt="Get it on Google Play" 
                      className="h-12 w-auto hover:opacity-80 transition-opacity filter brightness-0 invert"
                    />
                  </a>
                </div>
              </div>
            </div>

            {/* Individuals Section */}
            <div>
              <h3 className="text-white font-bold text-base mb-6">Individuals</h3>
              <ul className="space-y-3 text-white text-sm">
                <li><a href="#" className="hover:text-gray-200 transition-colors">Subscribe</a></li>
                <li><a href="#" className="hover:text-gray-200 transition-colors">Pay For Parking</a></li>
                <li><a href="#" className="hover:text-gray-200 transition-colors">Pay Fines</a></li>
              </ul>
            </div>

            {/* Investors Section */}
            <div>
              <h3 className="text-white font-bold text-base mb-6">Investors</h3>
              <ul className="space-y-3 text-white text-sm">
                <li><a href="#" className="hover:text-gray-200 transition-colors">Company Overview</a></li>
                <li><a href="#" className="hover:text-gray-200 transition-colors">Share price information</a></li>
                <li><a href="#" className="hover:text-gray-200 transition-colors">Dubai Financial Market (DFM) Announcements</a></li>
                <li><a href="#" className="hover:text-gray-200 transition-colors">Results, Reports, and Presentations</a></li>
                <li><a href="#" className="hover:text-gray-200 transition-colors">Corporate Governance</a></li>
                <li><a href="#" className="hover:text-gray-200 transition-colors">Sustainability</a></li>
                <li><a href="#" className="hover:text-gray-200 transition-colors">Initial Public Offering (IPO)</a></li>
                <li><a href="#" className="hover:text-gray-200 transition-colors">Investor Relations (IR) / Media Enquiries</a></li>
              </ul>
            </div>

            {/* More Section */}
            <div>
              <h3 className="text-white font-bold text-base mb-6">More</h3>
              <ul className="space-y-3 text-white text-sm">
                <li><a href="#" className="hover:text-gray-200 transition-colors">About Parkin</a></li>
                <li><a href="#" className="hover:text-gray-200 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-gray-200 transition-colors">Parkin FAQs</a></li>
                <li><a href="#" className="hover:text-gray-200 transition-colors">Blog</a></li>
                <li><a href="/hero-demo" className="hover:text-gray-200 transition-colors">Hero Demo</a></li>
                <li><a href="#" className="hover:text-gray-200 transition-colors">Partners</a></li>
                <li><a href="#" className="hover:text-gray-200 transition-colors">News Room</a></li>
                <li><a href="#" className="hover:text-gray-200 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-gray-200 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-gray-200 transition-colors">Terms & Conditions</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Section with Copyright and Social */}
          <div className="border-t border-white/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-white text-sm mb-4 md:mb-0">
              © 2025 Parkin All rights reserved.
            </p>
            
            {/* Social Media Icons */}
            <div className="flex space-x-4">
              <a href="#" className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                <span className="text-white text-sm font-bold">X</span>
              </a>
              <a href="#" className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                <span className="text-white text-sm font-bold">IG</span>
              </a>
              <a href="#" className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                <span className="text-white text-sm font-bold">FB</span>
              </a>
              <a href="#" className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                <span className="text-white text-sm font-bold">IN</span>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Help Panel */}
      <FloatingPanel />
    </div>
  );
}