import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import parkinLogo from "@assets/parkin-logo.svg";

export default function Login() {
  const [, setLocation] = useLocation();
  const [showPassword, setShowPassword] = useState(false);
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
    <div className="min-h-screen bg-gray-50 flex">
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
          {/* Back Button */}
          <motion.button
            onClick={() => setLocation("/")}
            className="flex items-center text-[var(--parkin-dark-gray)] hover:text-[var(--parkin-primary-blue)] mb-8 transition-colors duration-200"
            whileHover={{ x: -2 }}
            transition={{ duration: 0.2 }}
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            <span className="text-sm font-medium">Back to Home</span>
          </motion.button>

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

            {/* Submit Button */}
            <motion.button
              type="submit"
              className="w-full bg-[var(--parkin-primary-blue)] text-white py-3 px-4 rounded-xl font-bold text-sm shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 12px 30px rgba(0, 80, 96, 0.3)"
              }}
              whileTap={{ 
                scale: 0.98,
                boxShadow: "0 6px 20px rgba(0, 80, 96, 0.2)"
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
  );
}