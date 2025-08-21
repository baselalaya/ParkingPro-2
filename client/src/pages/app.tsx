import React from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  Download,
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
import phoneImage1 from '@assets/1.png';
import phoneImage2 from '@assets/2.png';
import servicesImage from '@assets/services.png';
import fullWidthImage from '@assets/tar_1755759834927.jpg';

export default function AppLanding() {
  const appFeatures = [
    {
      icon: MapPin,
      title: 'Smart Parking Finder',
      description: 'Locate available parking spaces in real-time with GPS-powered search and live availability updates.',
      image: phoneImage1
    },
    {
      icon: CreditCard,
      title: 'Seamless Payments',
      description: 'Quick and secure payment processing with multiple payment methods and instant digital receipts.',
      image: phoneImage2
    },
    {
      icon: Bell,
      title: 'Complete Parking Services',
      description: 'Access all Parkin services in one comprehensive platform. From finding spaces to managing payments, everything you need for seamless parking.',
      image: servicesImage
    },
    {
      icon: Clock,
      title: 'Session Management',
      description: 'Track active parking sessions, extend time remotely, and view comprehensive parking history.',
      image: phoneImage2
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Bank-level security with encrypted transactions and reliable service uptime.',
      image: phoneImage1
    },
    {
      icon: Zap,
      title: 'Instant Booking',
      description: 'Reserve parking spots in advance with one-tap booking and guaranteed space availability.',
      image: phoneImage2
    }
  ];

  const appStats = [
    { value: '500K+', label: 'Active Users' },
    { value: '4.8', label: 'App Store Rating' },
    { value: '2M+', label: 'Parking Sessions' },
    { value: '99.9%', label: 'Uptime' }
  ];



  return (
    <div className="min-h-screen bg-white">
      <Header />
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-[var(--parkin-primary-blue)] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Smart Parking
                <span className="block text-[var(--parkin-primary-green)]">Made Simple</span>
              </h1>

              <p className="text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
                Experience the future of parking with Dubai's most trusted app. Find, book, and pay for parking spots instantly.
              </p>
            </motion.div>

            {/* Download Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <motion.a
                href="#"
                className="inline-block"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <img
                  src={appStoreIcon}
                  alt="Download on the App Store"
                  className="h-16 w-auto hover:opacity-80 transition-opacity filter brightness-0 invert"
                />
              </motion.a>
              <motion.a
                href="#"
                className="inline-block"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <img
                  src={googlePlayIcon}
                  alt="Get it on Google Play"
                  className="h-16 w-auto hover:opacity-80 transition-opacity filter brightness-0 invert"
                />
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>
      {/* Features Section */}
      <section className="py-24 bg-[#ffffff]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">


          <div className="space-y-24">
            {/* First 3 features */}
            {appFeatures.slice(0, 3).map((feature, index) => (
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
                  <motion.img
                    src={feature.image}
                    alt={`${feature.title} - Parkin App Screenshot`}
                    className="w-full h-auto object-contain"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  />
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

            {/* Boxed Image Section - After 3rd feature */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="w-full max-w-6xl mx-auto px-4"
            >
              <img
                src={fullWidthImage}
                alt="Parkin Mobile App Features - Parking Fines Management"
                className="w-full h-auto object-cover"
              />
            </motion.div>


          </div>
        </div>
      </section>



      {/* Download CTA Section */}
      <section className="py-24 text-white bg-[#1ccda9]">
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
                className="inline-block"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <img
                  src={appStoreIcon}
                  alt="Download on the App Store"
                  className="h-16 w-auto hover:opacity-80 transition-opacity filter brightness-0 invert"
                />
              </motion.a>
              <motion.a
                href="#"
                className="inline-block"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <img
                  src={googlePlayIcon}
                  alt="Get it on Google Play"
                  className="h-16 w-auto hover:opacity-80 transition-opacity filter brightness-0 invert"
                />
              </motion.a>
            </div>


          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  );
}