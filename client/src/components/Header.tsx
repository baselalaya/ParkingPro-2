import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Globe, Plus, Car, CreditCard, Building2, TrendingUp, BarChart3, Users, MapPin, BookOpen, Phone, Mail } from "lucide-react";
import { useLocation } from "wouter";

// Import assets
import parkinLogo from "@assets/parkin-logo.svg";

export default function Header() {
  const [language, setLanguage] = useState("EN");
  const [, setLocation] = useLocation();

  return (
    <motion.header 
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200/20"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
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
              className="h-10 w-auto"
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
                        <div className="p-6 bg-gradient-to-r from-[var(--parkin-primary-blue)] to-[var(--parkin-accent-blue)] rounded-2xl text-white">
                          <h4 className="font-semibold mb-2 text-base">Get the App</h4>
                          <p className="text-sm opacity-90 mb-4">Experience seamless parking</p>
                          <button 
                            onClick={() => setLocation('/app')}
                            className="px-4 py-2 bg-white/20 rounded-lg text-sm font-medium hover:bg-white/30 transition-colors duration-150"
                          >
                            Download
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
                <span>Business</span>
                <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
              </motion.button>
              
              {/* Full Width Mega Menu */}
              <div className="fixed top-full left-0 right-0 mt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0 z-50">
                <div className="bg-white/95 backdrop-blur-md border-b border-gray-200/20">
                  <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
                    <div className="grid grid-cols-3 gap-8 max-w-5xl mx-auto">
                      {/* Column 1 - Business Solutions */}
                      <div>
                        <h3 className="text-base font-bold text-[var(--parkin-dark-gray)] mb-4">Business Solutions</h3>
                        <div className="space-y-2">
                          <a href="#" className="flex items-center p-3 rounded-xl hover:bg-[var(--parkin-bg-green)] transition-colors duration-150 group/item">
                            <div className="w-10 h-10 bg-[var(--parkin-bg-green)] rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                              <Building2 className="w-5 h-5 text-[var(--parkin-primary-blue)]" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium text-[var(--parkin-dark-gray)] group-hover/item:text-[var(--parkin-primary-blue)] text-sm">Corporate Accounts</div>
                              <div className="text-xs text-gray-500 truncate">Enterprise parking management</div>
                            </div>
                          </a>
                          <a href="#" className="flex items-center p-3 rounded-xl hover:bg-[var(--parkin-bg-green)] transition-colors duration-150 group/item">
                            <div className="w-10 h-10 bg-[var(--parkin-bg-green)] rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                              <Users className="w-5 h-5 text-[var(--parkin-primary-blue)]" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium text-[var(--parkin-dark-gray)] group-hover/item:text-[var(--parkin-primary-blue)] text-sm">Fleet Management</div>
                              <div className="text-xs text-gray-500 truncate">Manage multiple vehicles</div>
                            </div>
                          </a>
                        </div>
                      </div>
                      
                      {/* Column 2 - Services */}
                      <div>
                        <h3 className="text-base font-bold text-[var(--parkin-dark-gray)] mb-4">Enterprise Services</h3>
                        <div className="space-y-1">
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Bulk Payments</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">API Integration</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Analytics Dashboard</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Custom Reports</a>
                        </div>
                      </div>
                      
                      {/* Column 3 - Business Card */}
                      <div>
                        <h3 className="text-base font-bold text-[var(--parkin-dark-gray)] mb-4">Business Support</h3>
                        
                        <div className="bg-gradient-to-br from-[var(--parkin-primary-blue)] to-[var(--parkin-accent-blue)] p-6 rounded-2xl text-white">
                          <h4 className="font-semibold text-base mb-2">Enterprise Solutions</h4>
                          <p className="text-sm opacity-90 mb-4">Streamline your business parking needs</p>
                          <div className="space-y-2 text-sm mb-4">
                            <div className="flex items-center">
                              <div className="w-2 h-2 rounded-full bg-white/60 mr-3 flex-shrink-0"></div>
                              <span className="truncate">Dedicated account manager</span>
                            </div>
                            <div className="flex items-center">
                              <div className="w-2 h-2 rounded-full bg-white/60 mr-3 flex-shrink-0"></div>
                              <span className="truncate">24/7 business support</span>
                            </div>
                          </div>
                          <button className="px-4 py-2 bg-white/20 rounded-lg text-sm font-medium hover:bg-white/30 transition-colors duration-150">Contact Sales</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Government Mega Menu */}
            <div className="relative group">
              <motion.button 
                className="flex items-center space-x-1 text-[var(--parkin-dark-gray)] hover:text-[var(--parkin-primary-blue)] font-medium text-base transition-colors duration-200"
                whileHover={{ y: -1 }}
                transition={{ duration: 0.15 }}
              >
                <span>Government</span>
                <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
              </motion.button>
              
              {/* Full Width Mega Menu */}
              <div className="fixed top-full left-0 right-0 mt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0 z-50">
                <div className="bg-white/95 backdrop-blur-md border-b border-gray-200/20">
                  <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
                    <div className="grid grid-cols-3 gap-8 max-w-5xl mx-auto">
                      {/* Column 1 - Government Solutions */}
                      <div>
                        <h3 className="text-base font-bold text-[var(--parkin-dark-gray)] mb-4">Government Solutions</h3>
                        <div className="space-y-2">
                          <a href="#" className="flex items-center p-3 rounded-xl hover:bg-[var(--parkin-bg-green)] transition-colors duration-150 group/item">
                            <div className="w-10 h-10 bg-[var(--parkin-bg-green)] rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                              <MapPin className="w-5 h-5 text-[var(--parkin-primary-blue)]" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium text-[var(--parkin-dark-gray)] group-hover/item:text-[var(--parkin-primary-blue)] text-sm">Smart City Integration</div>
                              <div className="text-xs text-gray-500 truncate">Urban mobility solutions</div>
                            </div>
                          </a>
                          <a href="#" className="flex items-center p-3 rounded-xl hover:bg-[var(--parkin-bg-green)] transition-colors duration-150 group/item">
                            <div className="w-10 h-10 bg-[var(--parkin-bg-green)] rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                              <BarChart3 className="w-5 h-5 text-[var(--parkin-primary-blue)]" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium text-[var(--parkin-dark-gray)] group-hover/item:text-[var(--parkin-primary-blue)] text-sm">Traffic Analytics</div>
                              <div className="text-xs text-gray-500 truncate">Real-time traffic insights</div>
                            </div>
                          </a>
                        </div>
                      </div>
                      
                      {/* Column 2 - Public Services */}
                      <div>
                        <h3 className="text-base font-bold text-[var(--parkin-dark-gray)] mb-4">Public Services</h3>
                        <div className="space-y-1">
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Municipality Integration</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Revenue Management</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Compliance Monitoring</a>
                          <a href="#" className="block p-2 rounded-lg text-sm text-[var(--parkin-dark-gray)] hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors duration-150">Policy Implementation</a>
                        </div>
                      </div>
                      
                      {/* Column 3 - Government Card */}
                      <div>
                        <h3 className="text-base font-bold text-[var(--parkin-dark-gray)] mb-4">Government Relations</h3>
                        
                        <div className="bg-gradient-to-br from-[var(--parkin-primary-blue)] to-[var(--parkin-accent-blue)] p-6 rounded-2xl text-white">
                          <h4 className="font-semibold text-base mb-2">Public Sector</h4>
                          <p className="text-sm opacity-90 mb-4">Transform urban parking infrastructure</p>
                          <div className="space-y-2 text-sm mb-4">
                            <div className="flex items-center">
                              <div className="w-2 h-2 rounded-full bg-white/60 mr-3 flex-shrink-0"></div>
                              <span className="truncate">Smart city partnerships</span>
                            </div>
                            <div className="flex items-center">
                              <div className="w-2 h-2 rounded-full bg-white/60 mr-3 flex-shrink-0"></div>
                              <span className="truncate">Government consultation</span>
                            </div>
                          </div>
                          <button className="px-4 py-2 bg-white/20 rounded-lg text-sm font-medium hover:bg-white/30 transition-colors duration-150">Contact Government Relations</button>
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
                        <div className="bg-gradient-to-br from-[var(--parkin-primary-blue)] to-[var(--parkin-accent-blue)] p-6 rounded-2xl text-white">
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
                          <button className="px-4 py-2 bg-white/20 rounded-lg text-sm font-medium hover:bg-white/30 transition-colors duration-150">Contact Support</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </nav>
              
          {/* CTA Buttons and Language Switcher Section */}
          <div className="flex items-center space-x-4">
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

            {/* Login Button with Enhanced Design */}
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
    </motion.header>
  );
}