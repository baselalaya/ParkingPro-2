import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, ChevronDown, Plus, Car, CreditCard, Phone, Mail, MapPin } from "lucide-react";
import { useLocation } from "wouter";
import parkinLogo from "@assets/parkin-logo.svg";
import appStoreIcon from "@assets/get-app.12e87161_1753430988008.png";

export default function Login() {
  const [, setLocation] = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [language, setLanguage] = useState("EN");
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    rememberMe: false
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo login - redirect to home
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header - Same as Home Page */}
      <motion.header 
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div 
              className="flex items-center cursor-pointer"
              onClick={() => setLocation("/")}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <img 
                src={parkinLogo} 
                alt="Parkin Logo" 
                className="h-10 w-auto"
              />
            </motion.div>

            {/* Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {/* Home Link */}
              <motion.a
                href="/"
                className="relative text-[var(--parkin-dark-gray)] hover:text-[var(--parkin-primary-blue)] font-medium text-base transition-colors duration-200 group"
                whileHover={{ y: -1 }}
                transition={{ duration: 0.15 }}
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
                
                {/* Mega Menu - Compact for Login Page */}
                <div className="absolute top-full left-0 mt-1 w-[400px] bg-white rounded-2xl shadow-xl border border-gray-100/50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-1 group-hover:translate-y-0 z-50">
                  <div className="p-4">
                    <div className="space-y-2">
                      <a href="#" className="flex items-center p-2 rounded-lg hover:bg-[var(--parkin-bg-green)] transition-colors duration-150">
                        <Plus className="w-4 h-4 text-[var(--parkin-primary-blue)] mr-3" />
                        <span className="text-sm text-[var(--parkin-dark-gray)]">Subscribe</span>
                      </a>
                      <a href="#" className="flex items-center p-2 rounded-lg hover:bg-[var(--parkin-bg-green)] transition-colors duration-150">
                        <Car className="w-4 h-4 text-[var(--parkin-primary-blue)] mr-3" />
                        <span className="text-sm text-[var(--parkin-dark-gray)]">Pay For Parking</span>
                      </a>
                      <a href="#" className="flex items-center p-2 rounded-lg hover:bg-[var(--parkin-bg-green)] transition-colors duration-150">
                        <CreditCard className="w-4 h-4 text-[var(--parkin-primary-blue)] mr-3" />
                        <span className="text-sm text-[var(--parkin-dark-gray)]">Pay Fines</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <a href="#" className="text-[var(--parkin-dark-gray)] hover:text-[var(--parkin-primary-blue)] font-medium text-base transition-colors duration-200">Investors</a>
              <a href="#" className="text-[var(--parkin-dark-gray)] hover:text-[var(--parkin-primary-blue)] font-medium text-base transition-colors duration-200">More</a>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">
              {/* Language Selector */}
              <div className="relative">
                <select 
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="appearance-none bg-transparent border border-gray-300 rounded-lg px-3 py-2 text-sm font-medium text-[var(--parkin-dark-gray)] focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)] cursor-pointer"
                >
                  <option value="EN">EN</option>
                  <option value="AR">AR</option>
                </select>
              </div>
              
              {/* Back to Home Button */}
              <motion.button
                onClick={() => setLocation("/")}
                className="px-6 py-2 border border-[var(--parkin-primary-blue)] text-[var(--parkin-primary-blue)] rounded-full font-medium text-sm hover:bg-[var(--parkin-bg-green)] transition-colors duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Back
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <div className="pt-20 flex">
        {/* Left Side - 3D Parkin Logo */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-gray-100 to-gray-200 items-center justify-center relative overflow-hidden">
          {/* Background geometric shapes */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-32 h-32 bg-[var(--parkin-primary-blue)] rounded-3xl transform rotate-12"></div>
            <div className="absolute bottom-20 right-20 w-24 h-24 bg-[var(--parkin-accent-blue)] rounded-2xl transform -rotate-12"></div>
            <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-[var(--parkin-bg-green)] rounded-xl transform rotate-45"></div>
          </div>
          
          {/* Main 3D Logo Container */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* 3D Box Effect */}
            <div className="relative w-80 h-80 perspective-1000">
              {/* Front Face */}
              <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl border border-gray-200 flex items-center justify-center transform-gpu rotate-y-0">
                <img 
                  src={parkinLogo} 
                  alt="Parkin Logo" 
                  className="w-32 h-auto"
                />
              </div>
              
              {/* Right Face */}
              <div className="absolute top-0 right-0 w-6 h-full bg-gradient-to-b from-gray-200 to-gray-300 transform-gpu rotate-y-90 origin-right rounded-r-3xl"></div>
              
              {/* Bottom Face */}
              <div className="absolute bottom-0 left-0 w-full h-6 bg-gradient-to-r from-gray-200 to-gray-300 transform-gpu rotate-x-90 origin-bottom rounded-b-3xl"></div>
            </div>
          </motion.div>

          {/* Floating Elements */}
          <motion.div
            className="absolute top-1/4 right-1/4 w-8 h-8 bg-[var(--parkin-accent-blue)] rounded-full"
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-1/3 left-1/3 w-6 h-6 bg-[var(--parkin-bg-green)] rounded-lg"
            animate={{ x: [-5, 5, -5], rotate: [0, 180, 360] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
          <motion.div 
            className="w-full max-w-md"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Mobile Logo */}
            <div className="lg:hidden flex justify-center mb-8">
              <img 
                src={parkinLogo} 
                alt="Parkin Logo" 
                className="h-12 w-auto"
              />
            </div>

            {/* Login Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-[var(--parkin-dark-gray)] mb-2">Login</h1>
              <p className="text-[var(--text-light)]">Access your Parkin account</p>
            </div>

            {/* Social Login Buttons */}
            <div className="space-y-3 mb-6">
              <motion.button
                className="w-full flex items-center justify-center px-4 py-3 border-2 border-[var(--parkin-primary-blue)] text-[var(--parkin-primary-blue)] rounded-xl font-medium text-sm hover:bg-[var(--parkin-bg-green)] transition-colors duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-5 h-5 mr-3 bg-[var(--parkin-primary-blue)] rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">ID</span>
                </div>
                Login with RTA ID
              </motion.button>

              <motion.button
                className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 text-[var(--parkin-dark-gray)] rounded-xl font-medium text-sm hover:bg-gray-50 transition-colors duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-5 h-5 mr-3 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">UAE</span>
                </div>
                Login with UAE Pass
              </motion.button>
            </div>

            {/* Divider */}
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-gray-50 text-gray-500">Or sign in with</span>
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Username Field */}
              <div>
                <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] mb-2">
                  Username
                </label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  placeholder="Type in your username"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent transition-colors duration-200"
                  required
                />
                <div className="text-right mt-1">
                  <a href="#" className="text-sm text-[var(--parkin-primary-blue)] hover:underline">
                    Forgot Username?
                  </a>
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Enter password"
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent transition-colors duration-200"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-[var(--parkin-primary-blue)] transition-colors duration-200"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                <div className="text-right mt-1">
                  <a href="#" className="text-sm text-[var(--parkin-primary-blue)] hover:underline">
                    Forgot Password?
                  </a>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-[var(--parkin-primary-blue)] border-gray-300 rounded focus:ring-[var(--parkin-primary-blue)]"
                />
                <label className="ml-2 text-sm text-[var(--parkin-dark-gray)]">
                  Remember Me
                </label>
              </div>

              {/* Submit Button - Matching Home Page Style */}
              <motion.button
                type="submit"
                className="w-full px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-xl font-bold text-sm shadow-sm hover:shadow-lg transition-all duration-300"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 10px 25px rgba(0, 80, 96, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                }}
              >
                Continue
              </motion.button>
            </form>

            {/* Sign Up Link */}
            <div className="text-center mt-6">
              <span className="text-sm text-gray-600">Don't have an Account? </span>
              <a href="#" className="text-sm text-[var(--parkin-primary-blue)] font-medium hover:underline">
                Sign Up
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer - Same as Home Page */}
      <footer className="bg-[var(--parkin-dark-gray)] text-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Logo and Description */}
            <div className="lg:col-span-1">
              <img 
                src={parkinLogo} 
                alt="Parkin Logo" 
                className="h-12 w-auto mb-4 filter brightness-0 invert"
              />
              <p className="text-sm text-gray-300 leading-relaxed">
                Dubai Parking Company.<br />
                Smart Parking Solutions Using<br />
                Advanced Technology
              </p>
              
              {/* App Download Buttons */}
              <div className="mt-6 space-y-3">
                <motion.div
                  className="flex items-center space-x-3 cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <img 
                    src={appStoreIcon} 
                    alt="Get the App" 
                    className="h-10 w-auto"
                  />
                </motion.div>
                <motion.div
                  className="flex items-center space-x-3 cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <img 
                    src={appStoreIcon} 
                    alt="Google Play" 
                    className="h-10 w-auto"
                  />
                </motion.div>
              </div>
            </div>

            {/* Individuals */}
            <div>
              <h3 className="text-lg font-bold mb-4">Individuals</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-[var(--parkin-accent-blue)] transition-colors">Subscribe</a></li>
                <li><a href="#" className="hover:text-[var(--parkin-accent-blue)] transition-colors">Pay for Parking</a></li>
                <li><a href="#" className="hover:text-[var(--parkin-accent-blue)] transition-colors">Pay Fines</a></li>
                <li><a href="#" className="hover:text-[var(--parkin-accent-blue)] transition-colors">Announcements</a></li>
                <li><a href="#" className="hover:text-[var(--parkin-accent-blue)] transition-colors">Tenders, Reports, and Presentations</a></li>
                <li><a href="#" className="hover:text-[var(--parkin-accent-blue)] transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-[var(--parkin-accent-blue)] transition-colors">Sustainability</a></li>
              </ul>
            </div>

            {/* Investors */}
            <div>
              <h3 className="text-lg font-bold mb-4">Investors</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-[var(--parkin-accent-blue)] transition-colors">Company Overview</a></li>
                <li><a href="#" className="hover:text-[var(--parkin-accent-blue)] transition-colors">Share price information</a></li>
                <li><a href="#" className="hover:text-[var(--parkin-accent-blue)] transition-colors">Investor Relations Contact</a></li>
                <li><a href="#" className="hover:text-[var(--parkin-accent-blue)] transition-colors">Financial reports</a></li>
                <li><a href="#" className="hover:text-[var(--parkin-accent-blue)] transition-colors">Stock Public Offering (IPO)</a></li>
                <li><a href="#" className="hover:text-[var(--parkin-accent-blue)] transition-colors">RTA Investor Relations FAQ</a></li>
              </ul>
            </div>

            {/* More */}
            <div>
              <h3 className="text-lg font-bold mb-4">More</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-[var(--parkin-accent-blue)] transition-colors">About Parkin</a></li>
                <li><a href="#" className="hover:text-[var(--parkin-accent-blue)] transition-colors">Locations</a></li>
                <li><a href="#" className="hover:text-[var(--parkin-accent-blue)] transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-[var(--parkin-accent-blue)] transition-colors">Parkin FAQ</a></li>
                <li><a href="#" className="hover:text-[var(--parkin-accent-blue)] transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-[var(--parkin-accent-blue)] transition-colors">Partners</a></li>
                <li><a href="#" className="hover:text-[var(--parkin-accent-blue)] transition-colors">News Room</a></li>
                <li><a href="#" className="hover:text-[var(--parkin-accent-blue)] transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-[var(--parkin-accent-blue)] transition-colors">Terms & Conditions</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-bold mb-4">Contact</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-[var(--parkin-accent-blue)] mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Call Center</p>
                    <p className="text-sm text-gray-300">800-PARKIN (727546)</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-[var(--parkin-accent-blue)] mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Email</p>
                    <p className="text-sm text-gray-300">info@parkin.ae</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-[var(--parkin-accent-blue)] mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Address</p>
                    <p className="text-sm text-gray-300">Dubai, UAE</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400">
              © 2023 Parkin. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-[var(--parkin-accent-blue)] transition-colors">
                <span className="sr-only">Facebook</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M20 10C20 4.477 15.523 0 10 0S0 4.477 0 10c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V10h2.54V7.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V10h2.773l-.443 2.89h-2.33v6.988C16.343 19.128 20 14.991 20 10z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-[var(--parkin-accent-blue)] transition-colors">
                <span className="sr-only">Twitter</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.073 4.073 0 01.8 7.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-[var(--parkin-accent-blue)] transition-colors">
                <span className="sr-only">LinkedIn</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}