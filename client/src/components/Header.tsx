import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Globe, Plus, Car, CreditCard, Building2, TrendingUp, BarChart3, Users, MapPin, BookOpen, Phone, Mail, FileText, Clock, Calendar, Shield, Menu, X } from "lucide-react";
import { useLocation } from "wouter";

// Import assets
import parkinLogo from "@assets/parkin-logo.svg";

export default function Header() {
  const [language, setLanguage] = useState("EN");
  const [location, setLocation] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMobileSubmenu, setActiveMobileSubmenu] = useState<string | null>(null);
  
  // Check if user is on a logged-in page
  const isLoggedIn = location === '/dashboard';

  return (
    <motion.header 
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <motion.div 
            className="flex items-center cursor-pointer"
            onClick={() => setLocation("/")}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <img 
              src={parkinLogo} 
              alt="Parkin Logo" 
              className="h-8 sm:h-10 w-auto"
            />
          </motion.div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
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
              
              {/* Full Width Mega Menu */}
              <div className="fixed top-full left-0 right-0 mt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0 z-50">
                <div className="bg-white/95 backdrop-blur-md border-b border-gray-200/20">
                  <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
                    <div className="grid grid-cols-2 gap-8 max-w-4xl mx-auto">
                      {/* Left Column - Individual Services */}
                      <div>
                        <h3 className="text-base font-bold text-[var(--parkin-dark-gray)] mb-4">Individual Services</h3>
                        <div className="space-y-2">
                          <a href="#" className="flex items-center p-3 rounded-xl hover:bg-[var(--parkin-bg-green)] transition-colors duration-150 group/item">
                            <div className="w-10 h-10 bg-[var(--parkin-bg-green)] rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                              <Car className="w-5 h-5 text-[var(--parkin-primary-blue)]" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium text-[var(--parkin-dark-gray)] group-hover/item:text-[var(--parkin-primary-blue)] text-sm">Pay For Parking</div>
                              <div className="text-xs text-gray-500 truncate">Roadside, plots, and multistorey parking</div>
                            </div>
                          </a>
                          <a href="#" className="flex items-center p-3 rounded-xl hover:bg-[var(--parkin-bg-green)] transition-colors duration-150 group/item">
                            <div className="w-10 h-10 bg-[var(--parkin-bg-green)] rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                              <Plus className="w-5 h-5 text-[var(--parkin-primary-blue)]" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium text-[var(--parkin-dark-gray)] group-hover/item:text-[var(--parkin-primary-blue)] text-sm">Subscribe</div>
                              <div className="text-xs text-gray-500 truncate">Flexible packages, worry-free experience</div>
                            </div>
                          </a>
                          <a href="#" className="flex items-center p-3 rounded-xl hover:bg-[var(--parkin-bg-green)] transition-colors duration-150 group/item">
                            <div className="w-10 h-10 bg-[var(--parkin-bg-green)] rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                              <CreditCard className="w-5 h-5 text-[var(--parkin-primary-blue)]" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium text-[var(--parkin-dark-gray)] group-hover/item:text-[var(--parkin-primary-blue)] text-sm">Pay Fines</div>
                              <div className="text-xs text-gray-500 truncate">Quick and convenient payment</div>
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
                        
                        {/* CTA Card - App Focus */}
                        <div className="p-6 bg-[var(--parkin-primary-blue)] rounded-2xl text-white">
                          <h4 className="font-semibold mb-2 text-base">Get the App, Park Hassle-Free</h4>
                          <p className="text-sm opacity-90 mb-4">Experience seamless parking</p>
                          <button 
                            onClick={() => setLocation('/app')}
                            className="px-8 py-3 bg-white/90 text-[var(--parkin-primary-blue)] rounded-xl font-bold text-sm hover:bg-white hover:scale-105 transition-all duration-300 shadow-sm"
                          >
                            Learn More
                          </button>
                        </div>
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
              
              {/* Full Width Mega Menu */}
              <div className="fixed top-full left-0 right-0 mt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0 z-50">
                <div className="bg-white/95 backdrop-blur-md border-b border-gray-200/20">
                  <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
                    <div className="grid grid-cols-3 gap-8 max-w-5xl mx-auto">
                      {/* Column 1 - Company Info */}
                      <div>
                        <h3 className="text-base font-bold text-[var(--parkin-dark-gray)] mb-4">Company Information</h3>
                        <div className="space-y-1">
                          <a href="/investors" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Company Overview</a>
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
                        <div className="bg-gradient-to-br from-[var(--parkin-bg-green)] to-white p-4 rounded-2xl mb-4">
                          <div className="grid grid-cols-2 gap-3 mb-3">
                            <div className="text-center">
                              <div className="text-lg font-bold text-[var(--parkin-primary-blue)]">25M+</div>
                              <div className="text-xs text-gray-600">Parking Sessions</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-bold text-[var(--parkin-primary-blue)]">95%</div>
                              <div className="text-xs text-gray-600">Customer Satisfaction</div>
                            </div>
                          </div>
                          <div className="space-y-1">
                            <a href="#" className="block p-1.5 rounded-lg text-xs text-[var(--parkin-dark-gray)] hover:bg-white/60 hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Annual Report</a>
                            <a href="#" className="block p-1.5 rounded-lg text-xs text-[var(--parkin-dark-gray)] hover:bg-white/60 hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">ESG Reports</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Live Market Prices Marquee */}
                  <div className="bg-[var(--parkin-primary-blue)] text-white py-2 overflow-hidden">
                    <div className="whitespace-nowrap flex items-center text-sm animate-marquee">
                      <span className="mx-8 flex items-center">
                        <span className="font-semibold mr-2">LAST:</span>
                        <span className="text-[var(--parkin-secondary-teal)] font-bold mr-1">6.19</span>
                        <span className="text-gray-300">AED</span>
                      </span>
                      <span className="mx-8 flex items-center">
                        <span className="font-semibold mr-2">CHANGE:</span>
                        <span className="text-green-400 font-bold mr-1">+0.04</span>
                        <span className="text-green-400 mr-1">/</span>
                        <span className="text-green-400">+0.65%</span>
                      </span>
                      <span className="mx-8 flex items-center">
                        <span className="font-semibold mr-2">OPEN:</span>
                        <span className="text-white font-bold mr-1">6.20</span>
                        <span className="text-gray-300">AED</span>
                      </span>
                      <span className="mx-8 flex items-center">
                        <span className="font-semibold mr-2">HIGH:</span>
                        <span className="text-white font-bold mr-1">6.22</span>
                        <span className="text-gray-300">AED</span>
                      </span>
                      <span className="mx-8 flex items-center">
                        <span className="font-semibold mr-2">LOW:</span>
                        <span className="text-white font-bold mr-1">6.16</span>
                        <span className="text-gray-300">AED</span>
                      </span>
                      <span className="mx-8 flex items-center">
                        <span className="font-semibold mr-2">VOLUME:</span>
                        <span className="text-white font-bold">1,200,622</span>
                      </span>
                      <span className="mx-8 flex items-center">
                        <span className="font-semibold mr-2 text-[var(--parkin-secondary-teal)]">PARKIN</span>
                        <span className="text-gray-300 text-xs">31/07/2025 10:18</span>
                      </span>
                      
                      {/* Duplicate for seamless loop */}
                      <span className="mx-8 flex items-center">
                        <span className="font-semibold mr-2">LAST:</span>
                        <span className="text-[var(--parkin-secondary-teal)] font-bold mr-1">6.19</span>
                        <span className="text-gray-300">AED</span>
                      </span>
                      <span className="mx-8 flex items-center">
                        <span className="font-semibold mr-2">CHANGE:</span>
                        <span className="text-green-400 font-bold mr-1">+0.04</span>
                        <span className="text-green-400 mr-1">/</span>
                        <span className="text-green-400">+0.65%</span>
                      </span>
                      <span className="mx-8 flex items-center">
                        <span className="font-semibold mr-2">OPEN:</span>
                        <span className="text-white font-bold mr-1">6.20</span>
                        <span className="text-gray-300">AED</span>
                      </span>
                      <span className="mx-8 flex items-center">
                        <span className="font-semibold mr-2">HIGH:</span>
                        <span className="text-white font-bold mr-1">6.22</span>
                        <span className="text-gray-300">AED</span>
                      </span>
                      <span className="mx-8 flex items-center">
                        <span className="font-semibold mr-2">LOW:</span>
                        <span className="text-white font-bold mr-1">6.16</span>
                        <span className="text-gray-300">AED</span>
                      </span>
                      <span className="mx-8 flex items-center">
                        <span className="font-semibold mr-2">VOLUME:</span>
                        <span className="text-white font-bold">1,200,622</span>
                      </span>
                      <span className="mx-8 flex items-center">
                        <span className="font-semibold mr-2 text-[var(--parkin-secondary-teal)]">PARKIN</span>
                        <span className="text-gray-300 text-xs">31/07/2025 10:18</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Mega Menu */}
            <div className="relative group">
              <motion.button 
                className="flex items-center space-x-1 text-[var(--parkin-dark-gray)] hover:text-[var(--parkin-primary-blue)] font-medium text-base transition-colors duration-200"
                whileHover={{ y: -1 }}
                transition={{ duration: 0.15 }}
              >
                <span>Business and Institution</span>
                <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
              </motion.button>
              
              {/* Full Width Mega Menu */}
              <div className="fixed top-full left-0 right-0 mt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0 z-50">
                <div className="bg-white/95 backdrop-blur-md border-b border-gray-200/20">
                  <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
                    <div className="grid grid-cols-2 gap-8 max-w-4xl mx-auto">
                      {/* Left Column - Business Services */}
                      <div>
                        <h3 className="text-base font-bold text-[var(--parkin-dark-gray)] mb-4">Business Services</h3>
                        <div className="space-y-2">
                          <a href="#" className="flex items-center p-3 rounded-xl hover:bg-[var(--parkin-bg-green)] transition-colors duration-150 group/item">
                            <div className="w-10 h-10 bg-[var(--parkin-bg-green)] rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                              <Car className="w-5 h-5 text-[var(--parkin-primary-blue)]" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium text-[var(--parkin-dark-gray)] group-hover/item:text-[var(--parkin-primary-blue)] text-sm">Pay for parking</div>
                              <div className="text-xs text-gray-500 truncate">Fast, easy, commitment-free option</div>
                            </div>
                          </a>
                          <a href="#" className="flex items-center p-3 rounded-xl hover:bg-[var(--parkin-bg-green)] transition-colors duration-150 group/item">
                            <div className="w-10 h-10 bg-[var(--parkin-bg-green)] rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                              <Plus className="w-5 h-5 text-[var(--parkin-primary-blue)]" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium text-[var(--parkin-dark-gray)] group-hover/item:text-[var(--parkin-primary-blue)] text-sm">Subscribe</div>
                              <div className="text-xs text-gray-500 truncate">Cost-saving subscription plans</div>
                            </div>
                          </a>
                          <a href="#" className="flex items-center p-3 rounded-xl hover:bg-[var(--parkin-bg-green)] transition-colors duration-150 group/item">
                            <div className="w-10 h-10 bg-[var(--parkin-bg-green)] rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                              <Calendar className="w-5 h-5 text-[var(--parkin-primary-blue)]" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium text-[var(--parkin-dark-gray)] group-hover/item:text-[var(--parkin-primary-blue)] text-sm">Reserve</div>
                              <div className="text-xs text-gray-500 truncate">Exclusive reserved parking spaces</div>
                            </div>
                          </a>
                        </div>
                      </div>
                      
                      {/* Right Column - Services */}
                      <div>
                        <div className="space-y-2 mt-11">
                          <a href="#" className="flex items-center p-3 rounded-xl hover:bg-[var(--parkin-bg-green)] transition-colors duration-150 group/item">
                            <div className="w-10 h-10 bg-[var(--parkin-bg-green)] rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                              <CreditCard className="w-5 h-5 text-[var(--parkin-primary-blue)]" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium text-[var(--parkin-dark-gray)] group-hover/item:text-[var(--parkin-primary-blue)] text-sm">Pay fines</div>
                              <div className="text-xs text-gray-500 truncate">Swift corporate fine resolution</div>
                            </div>
                          </a>
                          <a href="#" className="flex items-center p-3 rounded-xl hover:bg-[var(--parkin-bg-green)] transition-colors duration-150 group/item">
                            <div className="w-10 h-10 bg-[var(--parkin-bg-green)] rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                              <Shield className="w-5 h-5 text-[var(--parkin-primary-blue)]" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium text-[var(--parkin-dark-gray)] group-hover/item:text-[var(--parkin-primary-blue)] text-sm">Get a permit</div>
                              <div className="text-xs text-gray-500 truncate">FREE permits for priority groups</div>
                            </div>
                          </a>
                        </div>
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
              
              {/* Full Width Mega Menu */}
              <div className="fixed top-full left-0 right-0 mt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0 z-50">
                <div className="bg-white/95 backdrop-blur-md border-b border-gray-200/20">
                  <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
                    <div className="grid grid-cols-3 gap-8 max-w-5xl mx-auto">
                      {/* Column 1 - Company */}
                      <div>
                        <h3 className="text-base font-bold text-[var(--parkin-dark-gray)] mb-4">Company</h3>
                        <div className="space-y-1">
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">About Parkin</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Careers</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Partners</a>
                          <a 
                            href="/news-room" 
                            onClick={(e) => {
                              e.preventDefault();
                              setLocation('/news-room');
                            }}
                            className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150"
                          >
                            News Room
                          </a>
                        </div>
                      </div>
                      
                      {/* Column 2 - Support */}
                      <div>
                        <h3 className="text-base font-bold text-[var(--parkin-dark-gray)] mb-4">Support</h3>
                        <div className="space-y-1">
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Contact Us</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Parkin FAQs</a>
                          <a 
                            href="/blog" 
                            onClick={(e) => {
                              e.preventDefault();
                              setLocation('/blog');
                            }}
                            className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150"
                          >
                            Blog
                          </a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Privacy Policy</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Terms & Conditions</a>
                        </div>
                      </div>
                      
                      {/* Column 3 - Contact Card */}
                      <div>
                        <h3 className="text-base font-bold text-[var(--parkin-dark-gray)] mb-4">Get in Touch</h3>
                        
                        {/* Contact Card - Optimized */}
                        <div className="bg-[var(--parkin-primary-blue)] p-6 rounded-2xl text-white">
                          <h4 className="font-semibold text-base mb-2">Need Help?</h4>
                          <p className="text-sm opacity-90 mb-4">Our support team is ready to assist you</p>
                          <div className="space-y-2 text-sm mb-4">
                            <div className="flex items-center">
                              <div className="w-2 h-2 rounded-full bg-white/60 mr-3 flex-shrink-0"></div>
                              <span className="truncate">Call: 800-PARKIN</span>
                            </div>
                            <div className="flex items-center">
                              <div className="w-2 h-2 rounded-full bg-white/60 mr-3 flex-shrink-0"></div>
                              <span className="truncate">Email: support@parkin.ae</span>
                            </div>
                          </div>
                          <button className="px-8 py-3 bg-white/90 text-[var(--parkin-primary-blue)] rounded-xl font-bold text-sm hover:bg-white hover:scale-105 transition-all duration-300 shadow-sm">Contact Support</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-3">
            {/* Language Switcher - Mobile */}
            <motion.button 
              className="flex items-center space-x-1 text-[var(--parkin-dark-gray)] hover:text-[var(--parkin-primary-blue)] font-medium text-sm transition-colors duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Globe className="w-4 h-4" />
              <span>{language}</span>
              <ChevronDown className="w-3 h-3" />
            </motion.button>

            {/* Hamburger Menu Button */}
            <motion.button
              className="w-10 h-10 flex items-center justify-center text-[var(--parkin-dark-gray)] hover:text-[var(--parkin-primary-blue)] rounded-lg hover:bg-gray-100 transition-all duration-200"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </motion.button>
          </div>
              
          {/* CTA Buttons and Language Switcher Section - Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Download App Button */}
            <motion.button
              onClick={() => setLocation('/app')}
              className="px-6 py-3 bg-[var(--parkin-bg-green)] text-[var(--parkin-primary-blue)] rounded-full font-bold text-sm hover:bg-[var(--parkin-primary-green)] hover:text-white transition-all duration-300"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 8px 25px rgba(0, 220, 181, 0.2)"
              }}
              whileTap={{ 
                scale: 0.95,
                boxShadow: "0 4px 15px rgba(0, 220, 181, 0.15)"
              }}
            >
              Download App
            </motion.button>

            {/* Dashboard Link - Only show when logged in */}
            {isLoggedIn && (
              <motion.button
                onClick={() => setLocation('/dashboard')}
                className="px-6 py-3 bg-gray-100 text-[var(--parkin-primary-blue)] rounded-full font-bold text-sm hover:bg-gray-200 transition-all duration-300"
                whileHover={{ 
                  scale: 1.05,
                }}
                whileTap={{ 
                  scale: 0.95,
                }}
              >
                Dashboard
              </motion.button>
            )}

            {/* Login/Logout Button */}
            {!isLoggedIn ? (
              <motion.button
                onClick={() => setLocation('/login')}
                className="px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm hover: transition-all duration-300"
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
            ) : (
              <motion.button
                onClick={() => setLocation('/')}
                className="px-8 py-3 bg-red-600 text-white rounded-full font-bold text-sm hover:bg-red-700 transition-all duration-300"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 12px 30px rgba(220, 38, 38, 0.3)"
                }}
                whileTap={{ 
                  scale: 0.95,
                  boxShadow: "0 6px 20px rgba(220, 38, 38, 0.2)"
                }}
              >
                Logout
              </motion.button>
            )}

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
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed top-16 sm:top-20 left-0 right-0 bg-white/95 backdrop-blur-md border-b border-gray-200/20 z-40 max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            <div className="px-4 sm:px-6 py-6">
              {/* Mobile Navigation Links */}
              <div className="space-y-4">
                {/* Individuals Section */}
                <div>
                  <motion.button
                    className="flex items-center justify-between w-full p-3 text-left text-[var(--parkin-dark-gray)] hover:text-[var(--parkin-primary-blue)] font-medium text-base transition-colors duration-200 rounded-lg hover:bg-gray-50"
                    onClick={() => setActiveMobileSubmenu(activeMobileSubmenu === 'individuals' ? null : 'individuals')}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>Individuals</span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeMobileSubmenu === 'individuals' ? 'rotate-180' : ''}`} />
                  </motion.button>
                  
                  <AnimatePresence>
                    {activeMobileSubmenu === 'individuals' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="pl-4 pt-2 space-y-2">
                          <a href="#" className="flex items-center p-3 rounded-lg hover:bg-[var(--parkin-bg-green)] transition-colors duration-150 group">
                            <Car className="w-5 h-5 text-[var(--parkin-primary-blue)] mr-3" />
                            <div>
                              <div className="font-medium text-[var(--parkin-dark-gray)] group-hover:text-[var(--parkin-primary-blue)] text-sm">Pay For Parking</div>
                              <div className="text-xs text-gray-500">Roadside, plots, and multistorey parking</div>
                            </div>
                          </a>
                          <a href="#" className="flex items-center p-3 rounded-lg hover:bg-[var(--parkin-bg-green)] transition-colors duration-150 group">
                            <Plus className="w-5 h-5 text-[var(--parkin-primary-blue)] mr-3" />
                            <div>
                              <div className="font-medium text-[var(--parkin-dark-gray)] group-hover:text-[var(--parkin-primary-blue)] text-sm">Subscribe</div>
                              <div className="text-xs text-gray-500">Flexible packages, worry-free experience</div>
                            </div>
                          </a>
                          <a href="#" className="flex items-center p-3 rounded-lg hover:bg-[var(--parkin-bg-green)] transition-colors duration-150 group">
                            <CreditCard className="w-5 h-5 text-[var(--parkin-primary-blue)] mr-3" />
                            <div>
                              <div className="font-medium text-[var(--parkin-dark-gray)] group-hover:text-[var(--parkin-primary-blue)] text-sm">Pay Fines</div>
                              <div className="text-xs text-gray-500">Quick and convenient payment</div>
                            </div>
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Investors Section */}
                <div>
                  <motion.button
                    className="flex items-center justify-between w-full p-3 text-left text-[var(--parkin-dark-gray)] hover:text-[var(--parkin-primary-blue)] font-medium text-base transition-colors duration-200 rounded-lg hover:bg-gray-50"
                    onClick={() => setActiveMobileSubmenu(activeMobileSubmenu === 'investors' ? null : 'investors')}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>Investors</span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeMobileSubmenu === 'investors' ? 'rotate-180' : ''}`} />
                  </motion.button>
                  
                  <AnimatePresence>
                    {activeMobileSubmenu === 'investors' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="pl-4 pt-2 space-y-1">
                          <a href="/investors" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Company Overview</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Share Price Information</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Financial Reports</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Investor Relations</a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* More Section */}
                <div>
                  <motion.button
                    className="flex items-center justify-between w-full p-3 text-left text-[var(--parkin-dark-gray)] hover:text-[var(--parkin-primary-blue)] font-medium text-base transition-colors duration-200 rounded-lg hover:bg-gray-50"
                    onClick={() => setActiveMobileSubmenu(activeMobileSubmenu === 'more' ? null : 'more')}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>More</span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeMobileSubmenu === 'more' ? 'rotate-180' : ''}`} />
                  </motion.button>
                  
                  <AnimatePresence>
                    {activeMobileSubmenu === 'more' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="pl-4 pt-2 space-y-1">
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">About Parkin</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Careers</a>
                          <a 
                            href="/news-room" 
                            onClick={(e) => {
                              e.preventDefault();
                              setLocation('/news-room');
                              setIsMobileMenuOpen(false);
                            }}
                            className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150"
                          >
                            News Room
                          </a>
                          <a 
                            href="/blog" 
                            onClick={(e) => {
                              e.preventDefault();
                              setLocation('/blog');
                              setIsMobileMenuOpen(false);
                            }}
                            className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150"
                          >
                            Blog
                          </a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Contact Us</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Support</a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Mobile CTA Buttons */}
                <div className="pt-4 space-y-3 border-t border-gray-200">
                  <motion.button
                    onClick={() => {
                      setLocation('/app');
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full px-6 py-3 bg-[var(--parkin-bg-green)] text-[var(--parkin-primary-blue)] rounded-full font-bold text-sm hover:bg-[var(--parkin-primary-green)] hover:text-white transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Download App
                  </motion.button>

                  {!isLoggedIn ? (
                    <motion.button
                      onClick={() => {
                        setLocation('/login');
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full px-6 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Login
                    </motion.button>
                  ) : (
                    <motion.button
                      onClick={() => {
                        setLocation('/');
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full px-6 py-3 bg-red-600 text-white rounded-full font-bold text-sm hover:bg-red-700 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Logout
                    </motion.button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}