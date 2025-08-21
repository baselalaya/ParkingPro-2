import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Wallet, 
  CreditCard, 
  Bell, 
  Calendar, 
  AlertTriangle, 
  RefreshCw,
  User,
  Lock,
  Car,
  MapPin,
  Banknote,
  LogOut,
  Upload,
  Trash2,
  Settings
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Dashboard() {
  const [profileImage, setProfileImage] = useState(null);

  const fadeInUp = {
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.8 },
    viewport: { once: true },
  };

  const stagger = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
  };

  // Dashboard overview cards data
  const overviewCards = [
    {
      title: "Wallet",
      value: "AED 73",
      icon: Wallet,
      color: "bg-[var(--parkin-bg-green)]",
      iconColor: "text-[var(--parkin-primary-blue)]"
    },
    {
      title: "Transactions",
      value: "5 Transactions",
      icon: CreditCard,
      color: "bg-blue-50",
      iconColor: "text-blue-600"
    },
    {
      title: "Notifications",
      value: "2 Notifications",
      icon: Bell,
      color: "bg-orange-50",
      iconColor: "text-orange-600"
    },
    {
      title: "Subscriptions",
      value: "0 Active",
      icon: Calendar,
      color: "bg-[var(--parkin-bg-green)]",
      iconColor: "text-[var(--parkin-primary-blue)]"
    },
    {
      title: "Fines",
      value: "AED 0",
      icon: AlertTriangle,
      color: "bg-yellow-50",
      iconColor: "text-yellow-600"
    },
    {
      title: "Refunds",
      value: "0 Refunds",
      icon: RefreshCw,
      color: "bg-green-50",
      iconColor: "text-green-600"
    }
  ];

  // Account management menu items
  const accountMenuItems = [
    { title: "Link RTA account", icon: MapPin, hasArrow: true, isHighlight: true },
    { title: "Profile", icon: User, hasArrow: true },
    { title: "Change Password", icon: Lock, hasArrow: true },
    { title: "Vehicles", icon: Car, hasArrow: true },
    { title: "Favourite locations", icon: MapPin, hasArrow: true },
    { title: "Parking Row", icon: Settings, hasArrow: true },
    { title: "Payment", icon: Banknote, hasArrow: true },
    { title: "Logout", icon: LogOut, hasArrow: true, isDanger: true }
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-['PT_Sans',sans-serif]">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-12 bg-gradient-to-r from-gray-100 to-gray-200">
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-[var(--parkin-dark-gray)] mb-2">
              My Account
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          {/* Dashboard Overview */}
          <motion.div
            {...fadeInUp}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-[var(--parkin-primary-blue)] mb-8">
              Dashboard Overview
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {overviewCards.map((card, index) => {
                const IconComponent = card.icon;
                return (
                  <motion.div
                    key={card.title}
                    {...stagger}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 ${card.color} rounded-2xl flex items-center justify-center`}>
                        <IconComponent className={`w-6 h-6 ${card.iconColor}`} />
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-[var(--parkin-dark-gray)] mb-2">
                      {card.title}
                    </h3>
                    <p className="text-2xl font-bold text-[var(--parkin-primary-blue)]">
                      {card.value}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Account Management */}
            <motion.div
              {...fadeInUp}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-[var(--parkin-primary-blue)] mb-6">
                Account Management
              </h2>
              
              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                {accountMenuItems.map((item, index) => {
                  const IconComponent = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      {...stagger}
                      transition={{ delay: index * 0.05 }}
                      className={`flex items-center justify-between p-4 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors cursor-pointer ${
                        item.isHighlight ? 'bg-red-50 border-l-4 border-l-red-500' : ''
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          item.isDanger ? 'bg-red-50' : 'bg-gray-100'
                        }`}>
                          <IconComponent className={`w-5 h-5 ${
                            item.isDanger ? 'text-red-600' : 'text-[var(--parkin-primary-blue)]'
                          }`} />
                        </div>
                        <span className={`font-medium ${
                          item.isDanger ? 'text-red-600' : 'text-[var(--parkin-dark-gray)]'
                        }`}>
                          {item.title}
                        </span>
                      </div>
                      {item.hasArrow && (
                        <motion.div
                          whileHover={{ x: 5 }}
                          className="text-gray-400"
                        >
                          →
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Delete Account Button */}
              <motion.button
                className="w-full px-6 py-3 bg-transparent text-red-600 border-2 border-red-600 rounded-full font-bold text-sm hover:bg-red-50 transition-all duration-300"
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(239, 68, 68, 0.25)",
                }}
                whileTap={{ scale: 0.98 }}
              >
                <Trash2 className="w-4 h-4 inline mr-2" />
                Delete Account
              </motion.button>
            </motion.div>

            {/* Personal Information */}
            <motion.div
              {...fadeInUp}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-[var(--parkin-primary-blue)] mb-6">
                Personal Information
              </h2>
              
              <div className="bg-white rounded-2xl p-8 border border-gray-200">
                {/* Profile Picture */}
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                    {profileImage ? (
                      <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-10 h-10 text-gray-400" />
                    )}
                  </div>
                  <div>
                    <p className="text-lg font-bold text-[var(--parkin-dark-gray)] mb-1">
                      My Profile Picture
                    </p>
                    <p className="text-gray-500 text-sm mb-3">
                      No file chosen
                    </p>
                    <motion.button
                      className="px-4 py-2 bg-[var(--parkin-bg-green)] text-[var(--parkin-primary-blue)] rounded-lg font-medium text-sm hover:bg-[var(--parkin-primary-blue)] hover:text-white transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Upload className="w-4 h-4 inline mr-1" />
                      Upload New
                    </motion.button>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      defaultValue="BASEL"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      defaultValue="ALARA"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      defaultValue="basel.alara@gmail.com"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] mb-2">
                      Username
                    </label>
                    <input
                      type="text"
                      defaultValue="78419803409423"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] mb-2">
                      Country
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent">
                      <option>+971</option>
                      <option>+1</option>
                      <option>+44</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] mb-2">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      defaultValue="551273659"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] mb-2">
                      Nationality
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent">
                      <option>SYRIAN ARAB REPUBLIC</option>
                      <option>UNITED ARAB EMIRATES</option>
                      <option>UNITED STATES</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--parkin-dark-gray)] mb-2">
                      Traffic File
                    </label>
                    <input
                      type="text"
                      defaultValue="12500328"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Update Profile Button */}
                <div className="mt-8">
                  <motion.button
                    className="px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm"
                    whileHover={{
                      scale: 1.02,
                      boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)",
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Update Profile
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}