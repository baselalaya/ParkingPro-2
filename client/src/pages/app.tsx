import React from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import {
  Download,
  Star,
  Users,
  Shield,
  Clock,
  CreditCard,
  MapPin,
  Bell,
  Smartphone,
  Zap,
  Award,
  CheckCircle,
} from 'lucide-react';

// Import brand assets
import parkinLogo from '@assets/parkin-logo.svg';
import appStoreIcon from '@assets/appstore.svg';
import googlePlayIcon from '@assets/google-play.svg';

export default function AppLanding() {
  const appFeatures = [
    {
      icon: MapPin,
      title: 'Smart Parking Finder',
      description: 'Locate available parking spaces in real-time with GPS-powered search and live availability updates.',
      screenshot: '/api/placeholder/300/600'
    },
    {
      icon: CreditCard,
      title: 'Seamless Payments',
      description: 'Quick and secure payment processing with multiple payment methods and instant digital receipts.',
      screenshot: '/api/placeholder/300/600'
    },
    {
      icon: Bell,
      title: 'Smart Notifications',
      description: 'Personalized alerts for parking expiry, payment confirmations, and special offers.',
      screenshot: '/api/placeholder/300/600'
    },
    {
      icon: Clock,
      title: 'Session Management',
      description: 'Track active parking sessions, extend time remotely, and view comprehensive parking history.',
      screenshot: '/api/placeholder/300/600'
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Bank-level security with encrypted transactions and reliable service uptime.',
      screenshot: '/api/placeholder/300/600'
    },
    {
      icon: Zap,
      title: 'Instant Booking',
      description: 'Reserve parking spots in advance with one-tap booking and guaranteed space availability.',
      screenshot: '/api/placeholder/300/600'
    }
  ];

  const appStats = [
    { value: '500K+', label: 'Active Users' },
    { value: '4.8', label: 'App Store Rating' },
    { value: '2M+', label: 'Parking Sessions' },
    { value: '99.9%', label: 'Uptime' }
  ];

  const testimonials = [
    {
      name: 'Ahmed Al-Rashid',
      location: 'Dubai Marina',
      rating: 5,
      comment: 'The app makes parking so much easier. I can find and pay for spots without any hassle.',
      avatar: '/api/placeholder/60/60'
    },
    {
      name: 'Sarah Johnson',
      location: 'Business Bay',
      rating: 5,
      comment: 'Love the notification system. Never have to worry about parking fines anymore!',
      avatar: '/api/placeholder/60/60'
    },
    {
      name: 'Mohamed Hassan',
      location: 'JLT',
      rating: 5,
      comment: 'Quick payments and reliable service. This app is a game-changer for Dubai parking.',
      avatar: '/api/placeholder/60/60'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-[var(--parkin-primary-blue)] text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-32 h-32 border border-white/20 rounded-full"></div>
          <div className="absolute top-40 right-32 w-24 h-24 border border-white/20 rounded-full"></div>
          <div className="absolute bottom-40 left-1/4 w-16 h-16 border border-white/20 rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-white font-semibold text-sm backdrop-blur-sm"
                >
                  <Award className="w-4 h-4" />
                  #1 Parking App in UAE
                </motion.div>

                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                  Smart Parking
                  <span className="block text-[var(--parkin-primary-green)]">Made Simple</span>
                </h1>

                <p className="text-xl text-white/90 leading-relaxed max-w-lg">
                  Experience the future of parking with Dubai's most trusted app. Find, book, and pay for parking spots instantly with advanced technology and seamless user experience.
                </p>
              </div>

              {/* Download Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.a
                  href="#"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-[var(--parkin-primary-blue)] rounded-xl font-bold text-lg hover:bg-gray-50 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <img src={appStoreIcon} alt="App Store" className="w-6 h-6" />
                  Download for iOS
                </motion.a>

                <motion.a
                  href="#"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-bold text-lg hover:bg-white hover:text-[var(--parkin-primary-blue)] transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <img src={googlePlayIcon} alt="Google Play" className="w-6 h-6 filter brightness-0 invert" />
                  Get on Android
                </motion.a>
              </div>

              {/* App Stats */}
              <div className="flex flex-wrap gap-8 pt-8">
                {appStats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-3xl font-bold text-[var(--parkin-primary-green)]">
                      {stat.value}
                    </div>
                    <div className="text-white/80 text-sm">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Content - Phone Mockup */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative flex justify-center"
            >
              {/* Main Phone */}
              <div className="relative">
                <div className="w-80 h-[600px] bg-gray-900 rounded-[3rem] border-8 border-gray-800 shadow-2xl relative overflow-hidden">
                  {/* Screen */}
                  <div className="absolute inset-2 bg-white rounded-[2.5rem] overflow-hidden">
                    {/* Status Bar */}
                    <div className="h-12 bg-[var(--parkin-primary-blue)] flex items-center justify-between px-6 text-white text-sm">
                      <span className="font-semibold">9:41</span>
                      <div className="flex items-center gap-1">
                        <div className="w-4 h-2 border border-white rounded-sm"></div>
                        <div className="w-6 h-3 border border-white rounded-sm bg-white"></div>
                      </div>
                    </div>

                    {/* App Content */}
                    <div className="p-6 space-y-6">
                      {/* Header */}
                      <div className="flex items-center justify-between">
                        <div>
                          <img src={parkinLogo} alt="Parkin" className="h-8 w-auto" />
                          <p className="text-gray-600 text-sm mt-1">Welcome back, Ahmed</p>
                        </div>
                        <div className="w-10 h-10 bg-[var(--parkin-bg-green)] rounded-full flex items-center justify-center">
                          <Bell className="w-5 h-5 text-[var(--parkin-primary-blue)]" />
                        </div>
                      </div>

                      {/* Quick Actions */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-[var(--parkin-primary-blue)] text-white p-4 rounded-2xl">
                          <MapPin className="w-6 h-6 mb-2" />
                          <p className="text-sm font-semibold">Find Parking</p>
                        </div>
                        <div className="bg-[var(--parkin-bg-green)] text-[var(--parkin-primary-blue)] p-4 rounded-2xl">
                          <CreditCard className="w-6 h-6 mb-2" />
                          <p className="text-sm font-semibold">Quick Pay</p>
                        </div>
                      </div>

                      {/* Active Session */}
                      <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200">
                        <div className="flex items-center justify-between mb-3">
                          <p className="text-sm font-semibold text-gray-700">Active Session</p>
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        </div>
                        <div className="space-y-2">
                          <p className="text-xs text-gray-600">Zone: Business Bay - A1</p>
                          <p className="text-xs text-gray-600">Duration: 2h 45m remaining</p>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-[var(--parkin-primary-green)] h-2 rounded-full w-3/4"></div>
                          </div>
                        </div>
                      </div>

                      {/* Recent Activities */}
                      <div className="space-y-3">
                        <p className="text-sm font-semibold text-gray-700">Recent Activities</p>
                        <div className="space-y-2">
                          <div className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                            <div className="w-8 h-8 bg-[var(--parkin-primary-blue)] rounded-full flex items-center justify-center">
                              <CheckCircle className="w-4 h-4 text-white" />
                            </div>
                            <div className="flex-1">
                              <p className="text-xs font-medium text-gray-700">Payment Successful</p>
                              <p className="text-xs text-gray-500">JLT - Zone C2 • AED 15</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                            <div className="w-8 h-8 bg-[var(--parkin-primary-green)] rounded-full flex items-center justify-center">
                              <Clock className="w-4 h-4 text-white" />
                            </div>
                            <div className="flex-1">
                              <p className="text-xs font-medium text-gray-700">Session Extended</p>
                              <p className="text-xs text-gray-500">Marina Mall • +1 hour</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Home Indicator */}
                  <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-600 rounded-full"></div>
                </div>
              </div>

              {/* Floating UI Elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -left-8 bg-white rounded-2xl p-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700">Payment Success</p>
                    <p className="text-xs text-gray-500">AED 12 • DIFC Zone A</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                className="absolute -bottom-4 -right-8 bg-white rounded-2xl p-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[var(--parkin-primary-blue)] rounded-full flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700">Spot Found</p>
                    <p className="text-xs text-gray-500">3 spaces nearby</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--parkin-dark-gray)] mb-6">
              Everything You Need in One App
            </h2>
            <p className="text-xl text-[var(--text-light)] max-w-3xl mx-auto">
              Discover powerful features designed to make your parking experience effortless and efficient
            </p>
          </motion.div>

          <div className="space-y-24">
            {appFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className={`flex ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} flex-col gap-16 items-center`}
              >
                {/* Feature Screenshot */}
                <div className="flex-1">
                  <div className="relative max-w-md mx-auto">
                    <div className="bg-white rounded-3xl p-8 border border-gray-200 hover:border-[var(--parkin-primary-blue)]/30 transition-all duration-500">
                      <div className="w-72 h-96 bg-gray-900 rounded-3xl border-8 border-gray-800 relative overflow-hidden mx-auto">
                        <div className="absolute inset-2 bg-white rounded-2xl">
                          <div className="h-12 bg-[var(--parkin-primary-blue)] rounded-t-2xl flex items-center justify-center">
                            <div className="w-16 h-1 bg-white/30 rounded-full"></div>
                          </div>
                          <div className="p-6 space-y-4">
                            <div className="w-16 h-16 bg-[var(--parkin-bg-green)] rounded-3xl flex items-center justify-center mx-auto">
                              <feature.icon className="w-8 h-8 text-[var(--parkin-primary-blue)]" />
                            </div>
                            <div className="space-y-3 text-center">
                              <div className="h-3 bg-gray-200 rounded w-3/4 mx-auto"></div>
                              <div className="h-3 bg-gray-200 rounded w-1/2 mx-auto"></div>
                            </div>
                            <div className="space-y-2">
                              <div className="h-2 bg-gray-200 rounded w-full"></div>
                              <div className="h-2 bg-gray-200 rounded w-4/5"></div>
                              <div className="h-2 bg-gray-200 rounded w-3/5"></div>
                            </div>
                            <div className="h-12 bg-[var(--parkin-primary-blue)] rounded-2xl flex items-center justify-center">
                              <div className="h-2 bg-white/80 rounded w-16"></div>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                              <div className="h-8 bg-gray-100 rounded-lg"></div>
                              <div className="h-8 bg-[var(--parkin-bg-green)] rounded-lg"></div>
                              <div className="h-8 bg-gray-100 rounded-lg"></div>
                            </div>
                          </div>
                        </div>
                        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gray-600 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Feature Content */}
                <div className="flex-1 space-y-8">
                  <div className="space-y-6">
                    <div className="w-16 h-16 bg-[var(--parkin-bg-green)] rounded-3xl flex items-center justify-center">
                      <feature.icon className="w-8 h-8 text-[var(--parkin-primary-blue)]" />
                    </div>

                    <h3 className="text-3xl md:text-4xl font-bold text-[var(--parkin-dark-gray)]">
                      {feature.title}
                    </h3>

                    <p className="text-xl text-[var(--text-light)] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  <motion.button
                    className="px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm transition-all duration-300"
                    whileHover={{
                      scale: 1.02,
                      boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)",
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Learn More
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--parkin-dark-gray)] mb-6">
              What Our Users Say
            </h2>
            <p className="text-xl text-[var(--text-light)] max-w-3xl mx-auto">
              Join thousands of satisfied customers who trust Parkin for their daily parking needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-3xl p-8 border border-gray-200 hover:border-[var(--parkin-primary-blue)]/30 transition-all duration-300"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                <p className="text-[var(--text-light)] mb-6 leading-relaxed">
                  "{testimonial.comment}"
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[var(--parkin-bg-green)] rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-[var(--parkin-primary-blue)]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--parkin-dark-gray)]">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-[var(--text-light)]">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Download CTA Section */}
      <section className="py-24 bg-[var(--parkin-primary-blue)] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold">
              Ready to Transform Your Parking Experience?
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Download the Parkin app today and discover why over 500,000 users trust us for their parking needs
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.a
                href="#"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-[var(--parkin-primary-blue)] rounded-xl font-bold text-lg hover:bg-gray-50 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <img src={appStoreIcon} alt="App Store" className="w-6 h-6" />
                Download for iOS
              </motion.a>

              <motion.a
                href="#"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-bold text-lg hover:bg-white hover:text-[var(--parkin-primary-blue)] transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <img src={googlePlayIcon} alt="Google Play" className="w-6 h-6 filter brightness-0 invert" />
                Get on Android
              </motion.a>
            </div>

            <div className="flex justify-center items-center gap-8 pt-8">
              <div className="flex items-center gap-2 text-white/80">
                <Smartphone className="w-5 h-5" />
                <span className="text-sm">iOS 12+ & Android 7+</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <Download className="w-5 h-5" />
                <span className="text-sm">Free Download</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <Shield className="w-5 h-5" />
                <span className="text-sm">Secure & Safe</span>
              </div>
            </div>
          </motion.div>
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
                <h4 className="text-white font-bold text-sm mb-4">
                  Get the App
                </h4>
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

            {/* App Features Section */}
            <div>
              <h3 className="text-white font-bold text-base mb-6">App Features</h3>
              <ul className="space-y-3 text-white text-sm">
                <li>
                  <a href="#" className="hover:text-gray-200 transition-colors">
                    Smart Parking Finder
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gray-200 transition-colors">
                    Seamless Payments
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gray-200 transition-colors">
                    Session Management
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gray-200 transition-colors">
                    Smart Notifications
                  </a>
                </li>
              </ul>
            </div>

            {/* Support Section */}
            <div>
              <h3 className="text-white font-bold text-base mb-6">Support</h3>
              <ul className="space-y-3 text-white text-sm">
                <li>
                  <a href="#" className="hover:text-gray-200 transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gray-200 transition-colors">
                    Contact Support
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gray-200 transition-colors">
                    App Tutorial
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gray-200 transition-colors">
                    FAQs
                  </a>
                </li>
              </ul>
            </div>

            {/* Company Section */}
            <div>
              <h3 className="text-white font-bold text-base mb-6">Company</h3>
              <ul className="space-y-3 text-white text-sm">
                <li>
                  <a href="/" className="hover:text-gray-200 transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gray-200 transition-colors">
                    About Parkin
                  </a>
                </li>
                <li>
                  <a href="/investors" className="hover:text-gray-200 transition-colors">
                    Investors
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gray-200 transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gray-200 transition-colors">
                    Terms of Service
                  </a>
                </li>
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
              <a
                href="#"
                className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <span className="text-white text-sm font-bold">X</span>
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <span className="text-white text-sm font-bold">IG</span>
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <span className="text-white text-sm font-bold">FB</span>
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <span className="text-white text-sm font-bold">IN</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}