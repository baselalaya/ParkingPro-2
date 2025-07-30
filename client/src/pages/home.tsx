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
import ParkingForm from "@/components/parking-form";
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
  const [language, setLanguage] = useState("EN");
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
            <nav className="hidden lg:flex items-center space-x-8">
              {/* Home Link */}
              <motion.a 
                href="#" 
                className="relative text-[var(--parkin-dark-gray)] hover:text-[var(--parkin-primary-blue)] font-medium text-base transition-all duration-300 group"
                whileHover={{ y: -2 }}
              >
                Home
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--parkin-primary-blue)] transition-all duration-300 group-hover:w-full"></div>
              </motion.a>

              {/* Individuals Mega Menu */}
              <div className="relative group">
                <motion.button 
                  className="flex items-center space-x-1 text-[var(--parkin-dark-gray)] hover:text-[var(--parkin-primary-blue)] font-medium text-base transition-colors duration-200"
                  whileHover={{ y: -1 }}
                  transition={{ duration: 0.15 }}
                >
                  <span>Individuals</span>
                  <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
                </motion.button>
                
                {/* Mega Menu - Optimized */}
                <div className="absolute top-full left-0 mt-1 w-[580px] bg-white rounded-2xl shadow-xl border border-gray-100/50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-1 group-hover:translate-y-0 z-50 backdrop-blur-sm">
                  <div className="p-6">
                    <div className="grid grid-cols-2 gap-6">
                      {/* Left Column - Services */}
                      <div>
                        <h3 className="text-base font-bold text-[var(--parkin-dark-gray)] mb-4">Services</h3>
                        <div className="space-y-2">
                          <a href="#" className="flex items-center p-3 rounded-xl hover:bg-[var(--parkin-bg-green)] transition-colors duration-150 group/item">
                            <div className="w-10 h-10 bg-[var(--parkin-bg-green)] rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                              <Plus className="w-5 h-5 text-[var(--parkin-primary-blue)]" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium text-[var(--parkin-dark-gray)] group-hover/item:text-[var(--parkin-primary-blue)] text-sm">Subscribe</div>
                              <div className="text-xs text-gray-500 truncate">Monthly parking plans</div>
                            </div>
                          </a>
                          <a href="#" className="flex items-center p-3 rounded-xl hover:bg-[var(--parkin-bg-green)] transition-colors duration-150 group/item">
                            <div className="w-10 h-10 bg-[var(--parkin-bg-green)] rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                              <Car className="w-5 h-5 text-[var(--parkin-primary-blue)]" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium text-[var(--parkin-dark-gray)] group-hover/item:text-[var(--parkin-primary-blue)] text-sm">Pay For Parking</div>
                              <div className="text-xs text-gray-500 truncate">Quick parking payments</div>
                            </div>
                          </a>
                          <a href="#" className="flex items-center p-3 rounded-xl hover:bg-[var(--parkin-bg-green)] transition-colors duration-150 group/item">
                            <div className="w-10 h-10 bg-[var(--parkin-bg-green)] rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                              <CreditCard className="w-5 h-5 text-[var(--parkin-primary-blue)]" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium text-[var(--parkin-dark-gray)] group-hover/item:text-[var(--parkin-primary-blue)] text-sm">Pay Fines</div>
                              <div className="text-xs text-gray-500 truncate">Settle parking violations</div>
                            </div>
                          </a>
                        </div>
                      </div>
                      
                      {/* Right Column - Quick Actions */}
                      <div>
                        <h3 className="text-base font-bold text-[var(--parkin-dark-gray)] mb-4">Quick Actions</h3>
                        <div className="space-y-1 mb-4">
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Find Parking Zones</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Check Parking Rates</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">View Payment History</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Download Receipts</a>
                        </div>
                        
                        {/* CTA Card - Optimized */}
                        <div className="p-4 bg-gradient-to-r from-[var(--parkin-primary-blue)] to-[var(--parkin-accent-blue)] rounded-xl text-white">
                          <h4 className="font-semibold mb-1 text-sm">Get the App</h4>
                          <p className="text-xs opacity-90 mb-3">Experience seamless parking</p>
                          <button className="px-3 py-1.5 bg-white/20 rounded-lg text-xs font-medium hover:bg-white/30 transition-colors duration-150">Download</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Investors Mega Menu */}
              <div className="relative group">
                <motion.button 
                  className="flex items-center space-x-1 text-[var(--parkin-dark-gray)] hover:text-[var(--parkin-primary-blue)] font-medium text-base transition-colors duration-200"
                  whileHover={{ y: -1 }}
                  transition={{ duration: 0.15 }}
                >
                  <span>Investors</span>
                  <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
                </motion.button>
                
                {/* Mega Menu - Optimized */}
                <div className="absolute top-full left-0 mt-1 w-[720px] bg-white rounded-2xl shadow-xl border border-gray-100/50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-1 group-hover:translate-y-0 z-50 backdrop-blur-sm">
                  <div className="p-6">
                    <div className="grid grid-cols-3 gap-6">
                      {/* Column 1 - Company Info */}
                      <div>
                        <h3 className="text-base font-bold text-[var(--parkin-dark-gray)] mb-4">Company Information</h3>
                        <div className="space-y-1">
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Company Overview</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Share Price Information</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Corporate Governance</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Sustainability</a>
                        </div>
                      </div>
                      
                      {/* Column 2 - Financial Reports */}
                      <div>
                        <h3 className="text-base font-bold text-[var(--parkin-dark-gray)] mb-4">Financial Reports</h3>
                        <div className="space-y-1">
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">DFM Announcements</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Reports & Presentations</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Initial Public Offering (IPO)</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Investor Relations</a>
                        </div>
                      </div>
                      
                      {/* Column 3 - Quick Stats & Resources */}
                      <div>
                        <h3 className="text-base font-bold text-[var(--parkin-dark-gray)] mb-4">Resources</h3>
                        
                        {/* Stats Card - Optimized */}
                        <div className="bg-gradient-to-br from-[var(--parkin-bg-green)] to-white p-3 rounded-xl mb-3">
                          <div className="text-xl font-bold text-[var(--parkin-primary-blue)] mb-0.5">AED 12.50</div>
                          <div className="text-xs text-gray-600">Current Share Price</div>
                          <div className="text-xs text-green-600 mt-0.5">+2.4% today</div>
                        </div>
                        
                        <div className="space-y-1">
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Annual Reports</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Financial Calendar</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">ESG Reports</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* More Mega Menu */}
              <div className="relative group">
                <motion.button 
                  className="flex items-center space-x-1 text-[var(--parkin-dark-gray)] hover:text-[var(--parkin-primary-blue)] font-medium text-base transition-colors duration-200"
                  whileHover={{ y: -1 }}
                  transition={{ duration: 0.15 }}
                >
                  <span>More</span>
                  <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
                </motion.button>
                
                {/* Mega Menu - Optimized */}
                <div className="absolute top-full left-0 mt-1 w-[620px] bg-white rounded-2xl shadow-xl border border-gray-100/50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-1 group-hover:translate-y-0 z-50 backdrop-blur-sm">
                  <div className="p-6">
                    <div className="grid grid-cols-3 gap-6">
                      {/* Column 1 - Company */}
                      <div>
                        <h3 className="text-base font-bold text-[var(--parkin-dark-gray)] mb-4">Company</h3>
                        <div className="space-y-1">
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">About Parkin</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Careers</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Partners</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">News Room</a>
                        </div>
                      </div>
                      
                      {/* Column 2 - Support */}
                      <div>
                        <h3 className="text-base font-bold text-[var(--parkin-dark-gray)] mb-4">Support</h3>
                        <div className="space-y-1">
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Contact Us</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Parkin FAQs</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Blog</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Privacy Policy</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Terms & Conditions</a>
                        </div>
                      </div>
                      
                      {/* Column 3 - Contact Card */}
                      <div>
                        <h3 className="text-base font-bold text-[var(--parkin-dark-gray)] mb-4">Get in Touch</h3>
                        
                        {/* Contact Card - Optimized */}
                        <div className="bg-gradient-to-br from-[var(--parkin-primary-blue)] to-[var(--parkin-accent-blue)] p-4 rounded-xl text-white">
                          <h4 className="font-semibold text-sm mb-1">Need Help?</h4>
                          <p className="text-xs opacity-90 mb-3">Our support team is ready to assist you</p>
                          <div className="space-y-1 text-xs mb-3">
                            <div className="flex items-center">
                              <div className="w-1.5 h-1.5 rounded-full bg-white/60 mr-2 flex-shrink-0"></div>
                              <span className="truncate">Call: 800-PARKIN</span>
                            </div>
                            <div className="flex items-center">
                              <div className="w-1.5 h-1.5 rounded-full bg-white/60 mr-2 flex-shrink-0"></div>
                              <span className="truncate">Email: support@parkin.ae</span>
                            </div>
                          </div>
                          <button className="px-3 py-1.5 bg-white/20 rounded-lg text-xs font-medium hover:bg-white/30 transition-colors duration-150">Contact Support</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Language Switcher with Modern Design */}
              <div className="flex items-center space-x-2 bg-gray-50 rounded-full px-3 py-2">
                <Globe className="w-4 h-4 text-[var(--parkin-primary-blue)]" />
                <select 
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="bg-transparent border-none text-sm font-medium text-[var(--parkin-dark-gray)] focus:outline-none cursor-pointer"
                >
                  <option value="EN">EN</option>
                  <option value="AR">AR</option>
                </select>
              </div>
              
              {/* Login Button with Enhanced Design */}
              <motion.button
                onClick={() => window.location.href = '/login'}
                className="px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 12px 30px rgba(0, 80, 96, 0.3)"
                }}
                whileTap={{ 
                  scale: 0.95,
                  boxShadow: "0 6px 20px rgba(0, 80, 96, 0.2)"
                }}
              >
                Login
              </motion.button>
            </nav>
          </div>
        </div>
      </motion.header>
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
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-4 md:mb-6 leading-tight drop-shadow-lg">
                      Smart Parking
                      <br />
                      <span className="text-[var(--parkin-primary-green)]">Made Simple</span>
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 md:mb-12 max-w-3xl mx-auto drop-shadow-md px-4 sm:px-0">
                      Find, reserve, and pay for parking instantly across Dubai with our intelligent parking management system.
                    </p>
                    
                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4 sm:px-0">
                      <motion.button
                        className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm shadow-lg"
                        whileHover={{ 
                          scale: 1.02,
                          boxShadow: "0 12px 30px rgba(0, 80, 96, 0.4)"
                        }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Get Started Now
                      </motion.button>
                      <motion.button
                        className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-transparent text-white rounded-full font-bold text-sm border-2 border-white shadow-lg backdrop-blur-sm"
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
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-4 md:mb-6 leading-tight drop-shadow-lg">
                      Pay Your Fines
                      <br />
                      <span className="text-[var(--parkin-primary-green)]">Instantly</span>
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 md:mb-12 max-w-3xl mx-auto drop-shadow-md px-4 sm:px-0">
                      Quick and secure fine payments with multiple search options. Resolve your parking violations with ease.
                    </p>
                    
                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4 sm:px-0">
                      <motion.button
                        className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm shadow-lg"
                        whileHover={{ 
                          scale: 1.02,
                          boxShadow: "0 12px 30px rgba(0, 80, 96, 0.4)"
                        }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Pay Fines Now
                      </motion.button>
                      <motion.button
                        className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-transparent text-white rounded-full font-bold text-sm border-2 border-white shadow-lg backdrop-blur-sm"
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
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-4 md:mb-6 leading-tight drop-shadow-lg">
                      Subscribe &
                      <br />
                      <span className="text-[var(--parkin-primary-green)]">Save More</span>
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 md:mb-12 max-w-3xl mx-auto drop-shadow-md px-4 sm:px-0">
                      Get unlimited parking access with flexible subscription plans. Perfect for daily commuters and frequent visitors.
                    </p>
                    
                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4 sm:px-0">
                      <motion.button
                        className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm shadow-lg"
                        whileHover={{ 
                          scale: 1.02,
                          boxShadow: "0 12px 30px rgba(0, 80, 96, 0.4)"
                        }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Subscribe Now
                      </motion.button>
                      <motion.button
                        className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-transparent text-white rounded-full font-bold text-sm border-2 border-white shadow-lg backdrop-blur-sm"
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

        {/* Fixed Parking Widget - Independent of Slider */}
        <div className="absolute bottom-0 left-0 right-0 z-30 pb-16 sm:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-full max-w-3xl mx-auto px-2 sm:px-4"
            >
              <ParkingForm />
            </motion.div>
          </div>
        </div>

        {/* Slider Navigation */}
        <div className="absolute bottom-28 sm:bottom-32 left-1/2 transform -translate-x-1/2 z-20">
          <div className="flex space-x-2 sm:space-x-3">
            {[0, 1, 2].map((index) => (
              <button
                key={index}
                onClick={() => scrollToHero(index)}
                className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                  selectedHeroIndex === index 
                    ? 'bg-white shadow-lg' 
                    : 'bg-white/50 hover:bg-white/70'
                }`}
              />
            ))}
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
          className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center cursor-pointer"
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
                className="px-8 py-3 bg-transparent text-white border-2 border-white rounded-full font-bold text-sm shadow-sm transition-all duration-300"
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
                <div className="w-64 h-96 bg-gray-100 rounded-3xl border-8 border-gray-300 shadow-2xl relative overflow-hidden">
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
                  className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 mr-4 h-full border border-gray-100 flex flex-col"
                >
                  <div className="w-full h-56 rounded-xl mb-6 relative overflow-hidden shadow-lg">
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
                  className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 mr-4 h-full border border-gray-100 flex flex-col"
                >
                  <div className="w-full h-56 rounded-xl mb-6 relative overflow-hidden shadow-lg">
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
                  className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 mr-4 h-full border border-gray-100 flex flex-col"
                >
                  <div className="w-full h-56 rounded-xl mb-6 relative overflow-hidden shadow-lg">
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
                  className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 mr-4 h-full border border-gray-100 flex flex-col"
                >
                  <div className="w-full h-56 rounded-xl mb-6 relative overflow-hidden shadow-lg">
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
                  className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 mr-4 h-full border border-gray-100 flex flex-col"
                >
                  <div className="w-full h-56 rounded-xl mb-6 relative overflow-hidden shadow-lg">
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
                  className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 mr-4 h-full border border-gray-100 flex flex-col"
                >
                  <div className="w-full h-56 rounded-xl mb-6 relative overflow-hidden shadow-lg">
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
              <div className="w-full h-64 bg-white rounded-xl mb-6 relative overflow-hidden shadow-lg">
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
              <div className="w-full h-64 bg-white rounded-xl mb-6 relative overflow-hidden shadow-lg">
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
              <div className="w-full h-64 bg-white rounded-xl mb-6 relative overflow-hidden shadow-lg">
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
    </div>
  );
}