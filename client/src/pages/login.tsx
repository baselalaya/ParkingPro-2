import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, ChevronDown, Plus, Car, CreditCard, Phone, Mail, MapPin, Globe, User, Building2, Landmark } from "lucide-react";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import FloatingPanel from "@/components/FloatingPanel";
import parkinLogo from "@assets/parkin-logo.svg";
import appStoreIcon from "@assets/appstore.svg";
import googlePlayIcon from "@assets/google-play.svg";
import rtaLogo from "@assets/rta-logo.svg";
import uaePassIcon from "@assets/uae-pass-icon.svg";

export default function Login() {
  const [, setLocation] = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [language, setLanguage] = useState("EN");
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [signupStep, setSignupStep] = useState('selection'); // 'selection' or 'form'
  const [signupType, setSignupType] = useState('');
  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
    rememberMe: false
  });
  const [signupData, setSignupData] = useState({
    firstName: "",
    lastName: "",
    nationality: "",
    username: "",
    country: "+971",
    mobileNumber: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false
  });

  const handleLoginInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setLoginData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSignupInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setSignupData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Check if any data is entered for demo purposes
    if (loginData.username.trim() || loginData.password.trim()) {
      // Demo login - redirect to dashboard
      setLocation("/dashboard");
    }
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Check if basic info is entered for demo purposes
    if (signupData.email.trim() || signupData.firstName.trim()) {
      // Demo signup - redirect to dashboard
      setLocation("/dashboard");
    }
  };

  const accountTypes = [
    {
      id: 'individual',
      title: 'Individual',
      icon: <User className="w-6 h-6" />,
      description: 'Personal parking account'
    },
    {
      id: 'business',
      title: 'Business',
      icon: <Building2 className="w-6 h-6" />,
      description: 'Business parking solutions'
    },
    {
      id: 'government',
      title: 'Governmental Entity',
      icon: <Landmark className="w-6 h-6" />,
      description: 'Government organization account'
    }
  ];

  const handleAccountTypeSelect = (type: string) => {
    setSignupType(type);
    setSignupStep('form');
  };

  const handleBackToSelection = () => {
    setSignupStep('selection');
    setSignupType('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Component */}
      <Header />
      
      {/* Main Content */}
      <div className="pt-20 flex min-h-screen">
        {/* Left Side - Full Background Image */}
        <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
          {/* Full Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(https://cms.parkin.ae/sites/default/files/2024-12/Notify.png)`
            }}
          >
            {/* Optional overlay for better contrast if needed */}
            <div className="absolute inset-0 bg-black/5"></div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
          <motion.div 
            className="w-full max-w-md"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >


            {/* Tab Pills - Matching Home Page Widget Style */}
            <div className="mb-8">
              <div className="bg-[#005060] rounded-full p-1 flex mb-6">
                <motion.button
                  onClick={() => setActiveTab('login')}
                  className={`flex-1 py-3 px-4 text-sm font-bold rounded-full transition-all duration-300 text-center ${
                    activeTab === 'login'
                      ? 'bg-white text-[#005060]'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Login
                </motion.button>
                <motion.button
                  onClick={() => {
                    setActiveTab('signup');
                    setSignupStep('selection');
                    setSignupType('');
                  }}
                  className={`flex-1 py-3 px-4 text-sm font-bold rounded-full transition-all duration-300 text-center ${
                    activeTab === 'signup'
                      ? 'bg-white text-[#005060]'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Sign Up
                </motion.button>
              </div>

              {/* Dynamic Header */}
              <div>
                <h1 className="text-3xl font-bold text-[var(--parkin-dark-gray)] mb-2">
                  {activeTab === 'login' ? 'Login' : 'Create Account'}
                </h1>
                <p className="text-[var(--text-light)]">
                  {activeTab === 'login' ? 'Access your Parkin account' : 'Join Parkin for seamless parking solutions'}
                </p>
              </div>
            </div>

            {/* Social Login Buttons - Only show for Login */}
            {activeTab === 'login' && (
              <>
                <div className="space-y-3 mb-6">
                  <motion.button
                    className="w-full flex items-center justify-center px-4 py-3 border-2 border-[var(--parkin-primary-blue)] text-[var(--parkin-primary-blue)] rounded-xl font-medium text-sm hover:bg-[var(--parkin-bg-green)] transition-colors duration-200"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <img 
                      src={rtaLogo} 
                      alt="RTA Logo" 
                      className="w-8 h-8 mr-3"
                    />
                    Login with RTA ID
                  </motion.button>

                  <motion.button
                    className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 text-[var(--parkin-dark-gray)] rounded-xl font-medium text-sm hover:bg-gray-50 transition-colors duration-200"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <img 
                      src={uaePassIcon} 
                      alt="UAE Pass Icon" 
                      className="w-8 h-8 mr-3"
                    />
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
              </>
            )}

            {/* Login Form */}
            {activeTab === 'login' && (
              <motion.form 
                onSubmit={handleLoginSubmit} 
                className="space-y-6"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* Username Field */}
                <div>
                  <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    name="username"
                    value={loginData.username}
                    onChange={handleLoginInputChange}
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
                      value={loginData.password}
                      onChange={handleLoginInputChange}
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
                    checked={loginData.rememberMe}
                    onChange={handleLoginInputChange}
                    className="w-4 h-4 text-[var(--parkin-primary-blue)] border-gray-300 rounded focus:ring-[var(--parkin-primary-blue)]"
                  />
                  <label className="ml-2 text-sm text-[var(--parkin-dark-gray)]">
                    Remember Me
                  </label>
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  className="w-full px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-xl font-bold text-sm transition-all duration-300"
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 10px 25px rgba(0, 80, 96, 0.25)"
                  }}
                  whileTap={{ 
                    scale: 0.98,
                    boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                  }}
                >
                  Login
                </motion.button>
              </motion.form>
            )}

            {/* Signup Content */}
            {activeTab === 'signup' && (
              <>
                {/* Step 1: Account Type Selection */}
                {signupStep === 'selection' && (
                  <motion.div
                    className="space-y-6"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    

                    <div className="space-y-4">
                      {accountTypes.map((type) => (
                        <motion.button
                          key={type.id}
                          onClick={() => handleAccountTypeSelect(type.id)}
                          className="w-full p-6 bg-white border border-gray-200 rounded-xl hover:border-[var(--parkin-primary-blue)] hover:bg-[var(--parkin-bg-green)] transition-all duration-200 flex items-center justify-between group"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <div className="flex items-center space-x-4">
                            <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center text-2xl group-hover:bg-[var(--parkin-primary-blue)] group-hover:text-white transition-colors duration-200">
                              {type.icon}
                            </div>
                            <div className="text-left">
                              <h3 className="text-lg font-bold text-[var(--parkin-dark-gray)] group-hover:text-[var(--parkin-primary-blue)] transition-colors duration-200">
                                {type.title}
                              </h3>
                              <p className="text-sm text-gray-500 mt-1">
                                {type.description}
                              </p>
                            </div>
                          </div>
                          <div className="text-[var(--parkin-primary-blue)] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Registration Form */}
                {signupStep === 'form' && (
                  <motion.div
                    className="space-y-4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Back Button */}
                    <motion.button
                      onClick={handleBackToSelection}
                      className="flex items-center text-[var(--parkin-primary-blue)] hover:text-[var(--parkin-primary-blue)]/80 text-sm font-medium mb-4"
                      whileHover={{ x: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                      Back to account selection
                    </motion.button>

                    {/* Account Type Header */}
                    <div className="mb-6">
                      <h3 className="text-xl font-bold text-[var(--parkin-dark-gray)] mb-2">
                        {accountTypes.find(type => type.id === signupType)?.title} Account
                      </h3>
                      <p className="text-sm text-gray-500">
                        {accountTypes.find(type => type.id === signupType)?.description}
                      </p>
                    </div>

                    <motion.form 
                      onSubmit={handleSignupSubmit} 
                      className="space-y-4"
                    >
                      {/* First Name and Last Name Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={signupData.firstName}
                      onChange={handleSignupInputChange}
                      placeholder="Enter first name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent transition-colors duration-200"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={signupData.lastName}
                      onChange={handleSignupInputChange}
                      placeholder="Enter last name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent transition-colors duration-200"
                      required
                    />
                  </div>
                </div>

                {/* Nationality */}
                <div>
                  <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] mb-2">
                    Nationality
                  </label>
                  <select
                    name="nationality"
                    value={signupData.nationality}
                    onChange={handleSignupInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent transition-colors duration-200 bg-white"
                    required
                  >
                    <option value="">Select</option>
                    <option value="AE">United Arab Emirates</option>
                    <option value="SA">Saudi Arabia</option>
                    <option value="US">United States</option>
                    <option value="GB">United Kingdom</option>
                    <option value="IN">India</option>
                    <option value="PK">Pakistan</option>
                    <option value="BD">Bangladesh</option>
                    <option value="PH">Philippines</option>
                    <option value="EG">Egypt</option>
                    <option value="JO">Jordan</option>
                    <option value="LB">Lebanon</option>
                    <option value="SY">Syria</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Username */}
                <div>
                  <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    name="username"
                    value={signupData.username}
                    onChange={handleSignupInputChange}
                    placeholder="Type in your username"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent transition-colors duration-200"
                    required
                  />
                </div>

                {/* Country and Mobile Number Row */}
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] mb-2">
                      Country
                    </label>
                    <select
                      name="country"
                      value={signupData.country}
                      onChange={handleSignupInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent transition-colors duration-200 bg-white"
                    >
                      <option value="+971">+971</option>
                      <option value="+966">+966</option>
                      <option value="+1">+1</option>
                      <option value="+44">+44</option>
                      <option value="+91">+91</option>
                      <option value="+92">+92</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] mb-2">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      name="mobileNumber"
                      value={signupData.mobileNumber}
                      onChange={handleSignupInputChange}
                      placeholder="Enter mobile number"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent transition-colors duration-200"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={signupData.email}
                    onChange={handleSignupInputChange}
                    placeholder="Enter email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent transition-colors duration-200"
                    required
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={signupData.password}
                      onChange={handleSignupInputChange}
                      placeholder="Create a strong password"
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
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] mb-2">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={signupData.confirmPassword}
                    onChange={handleSignupInputChange}
                    placeholder="Confirm your password"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent transition-colors duration-200"
                    required
                  />
                </div>

                {/* Terms and Conditions */}
                <div className="flex items-start space-x-2">
                  <input
                    type="checkbox"
                    name="acceptTerms"
                    checked={signupData.acceptTerms}
                    onChange={handleSignupInputChange}
                    className="w-4 h-4 text-[var(--parkin-primary-blue)] border-gray-300 rounded focus:ring-[var(--parkin-primary-blue)] mt-0.5"
                    required
                  />
                  <label className="text-sm text-[var(--parkin-dark-gray)] leading-relaxed">
                    I accept all the{' '}
                    <a href="#" className="text-[var(--parkin-primary-blue)] hover:underline">
                      Terms & Conditions
                    </a>
                  </label>
                </div>

                      {/* Submit Button */}
                      <motion.button
                        type="submit"
                        className="w-full px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-xl font-bold text-sm transition-all duration-300"
                        whileHover={{ 
                          scale: 1.02,
                          boxShadow: "0 10px 25px rgba(0, 80, 96, 0.25)"
                        }}
                        whileTap={{ 
                          scale: 0.98,
                          boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                        }}
                      >
                        Create Account
                      </motion.button>
                    </motion.form>
                  </motion.div>
                )}
              </>
            )}
          </motion.div>
        </div>
      </div>

      {/* Footer - Exact Copy from Homepage */}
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

      {/* Floating Help Panel */}
      <FloatingPanel />
    </div>
  );
}