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
  Settings,
  Home,
  BarChart3,
  FileText,
  HelpCircle,
  Menu,
  X,
  ChevronRight,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Plus
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import rtaLogoSvg from '@assets/rta-logo.svg';

export default function Dashboard() {
  const [profileImage, setProfileImage] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  };

  const stagger = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.3 },
  };

  // Sidebar navigation items - matching reference design
  const sidebarItems = [
    { 
      id: 'overview', 
      title: 'Dashboard Overview', 
      icon: Home, 
      active: activeSection === 'overview' 
    },
    { 
      id: 'profile', 
      title: 'Profile', 
      icon: User, 
      active: activeSection === 'profile' 
    },
    { 
      id: 'change-password', 
      title: 'Change Password', 
      icon: Lock, 
      active: activeSection === 'change-password' 
    },
    { 
      id: 'vehicles', 
      title: 'Vehicles', 
      icon: Car, 
      active: activeSection === 'vehicles' 
    },
    { 
      id: 'favourite-locations', 
      title: 'Favourite locations', 
      icon: MapPin, 
      active: activeSection === 'favourite-locations' 
    },
    { 
      id: 'parking-flow', 
      title: 'Parking flow', 
      icon: Settings, 
      active: activeSection === 'parking-flow' 
    },
    { 
      id: 'payment', 
      title: 'Payment', 
      icon: CreditCard, 
      active: activeSection === 'payment' 
    },
    { 
      id: 'rta-link', 
      title: 'Link RTA account', 
      icon: MapPin, 
      active: activeSection === 'rta-link',
      isHighlight: true
    }
  ];

  // Dashboard overview cards data
  const overviewCards = [
    {
      title: "Current Balance",
      value: "AED 73.50",
      change: "+12.5%",
      changeType: "positive",
      icon: Wallet,
      description: "Available wallet balance"
    },
    {
      title: "This Month",
      value: "5 Transactions",
      change: "+2 from last month",
      changeType: "positive",
      icon: CreditCard,
      description: "Parking payments made"
    },
    {
      title: "Active Alerts",
      value: "2 Notifications",
      change: "1 new today",
      changeType: "neutral",
      icon: Bell,
      description: "Unread notifications"
    },
    {
      title: "Subscriptions",
      value: "0 Active",
      change: "Available plans",
      changeType: "neutral",
      icon: Calendar,
      description: "Monthly parking plans"
    },
    {
      title: "Outstanding Fines",
      value: "AED 0",
      change: "All clear",
      changeType: "positive",
      icon: AlertTriangle,
      description: "Traffic violations"
    },
    {
      title: "Refund Status",
      value: "0 Pending",
      change: "Last processed: None",
      changeType: "neutral",
      icon: RefreshCw,
      description: "Payment refunds"
    }
  ];

  // Recent transactions data
  const recentTransactions = [
    {
      id: 1,
      type: "Parking Payment",
      location: "Dubai Mall - Zone A",
      amount: "AED 15.00",
      time: "2 hours ago",
      status: "completed"
    },
    {
      id: 2,
      type: "Wallet Top-up",
      location: "Online Payment",
      amount: "AED 50.00",
      time: "1 day ago",
      status: "completed"
    },
    {
      id: 3,
      type: "Parking Payment",
      location: "Business Bay - B12",
      amount: "AED 8.50",
      time: "2 days ago",
      status: "completed"
    }
  ];

  // Quick actions data
  const quickActions = [
    {
      title: "Pay for Parking",
      description: "Start a new parking session",
      icon: Car
    },
    {
      title: "Add Vehicle",
      description: "Register a new vehicle",
      icon: Plus
    },
    {
      title: "Top Up Wallet",
      description: "Add funds to your wallet",
      icon: Wallet
    },
    {
      title: "Download Receipt",
      description: "Get payment receipts",
      icon: Download
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-['PT_Sans',sans-serif]">
      <Header />
      
      <div className="flex pt-20">
        {/* Sidebar */}
        <div className={`fixed left-0 top-20 h-[calc(100vh-5rem)] bg-white border-r border-gray-200 transition-all duration-300 z-30 ${
          sidebarOpen ? 'w-72' : 'w-72'
        } lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
          
          {/* Sidebar Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-[var(--parkin-primary-blue)] rounded-xl flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="font-bold text-[var(--parkin-dark-gray)]">Basel Alara</h2>
                  <p className="text-sm text-gray-500">Premium Member</p>
                </div>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Sidebar Navigation */}
          <div className="flex-1 overflow-y-auto p-4">
            <nav className="space-y-2">
              {sidebarItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition-all duration-200 ${
                      item.active 
                        ? 'bg-[var(--parkin-primary-blue)] text-white shadow-lg'
                        : item.isHighlight
                        ? 'text-[var(--parkin-dark-gray)] hover:bg-red-50 border-l-4 border-l-red-500 bg-red-50/30'
                        : 'text-[var(--parkin-dark-gray)] hover:bg-gray-100'
                    }`}
                    whileHover={{ scale: item.active ? 1 : 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center space-x-3">
                      {item.isHighlight ? (
                        <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                          <img src={rtaLogoSvg} alt="RTA" className="w-5 h-5" />
                        </div>
                      ) : (
                        <IconComponent className={`w-5 h-5 ${item.active ? 'text-white' : 'text-[var(--parkin-primary-blue)]'}`} />
                      )}
                      <span className="font-medium">{item.title}</span>
                    </div>
                    <ChevronRight className={`w-4 h-4 ${item.active ? 'text-white' : 'text-gray-400'}`} />
                  </motion.button>
                );
              })}
            </nav>

            {/* Logout Button */}
            <div className="mt-8 pt-4 border-t border-gray-200">
              <motion.button
                onClick={() => setActiveSection('logout')}
                className="w-full flex items-center justify-between p-3 rounded-xl text-[var(--parkin-dark-gray)] hover:bg-gray-100 transition-all duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center space-x-3">
                  <LogOut className="w-5 h-5 text-[var(--parkin-primary-blue)]" />
                  <span className="font-medium">Logout</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-20 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <div className="flex-1 lg:ml-72">
          {/* Top Bar */}
          <div className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
                >
                  <Menu className="w-5 h-5" />
                </button>
                <div>
                  <h1 className="text-2xl font-bold text-[var(--parkin-dark-gray)]">
                    {sidebarItems.find(item => item.id === activeSection)?.title || 'Dashboard'}
                  </h1>
                  <p className="text-gray-500">Welcome back! Here's what's happening with your account.</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent"
                  />
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                </div>
                <motion.button
                  className="p-2 rounded-lg hover:bg-gray-100 relative"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Bell className="w-5 h-5 text-[var(--parkin-dark-gray)]" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                </motion.button>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="p-6">
            {activeSection === 'overview' && (
              <motion.div {...fadeInUp} className="space-y-8">
                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  {quickActions.map((action, index) => {
                    const IconComponent = action.icon;
                    return (
                      <motion.div
                        key={action.title}
                        {...stagger}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white rounded-2xl p-6 border border-gray-200 cursor-pointer hover:shadow-lg transition-all duration-300"
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="w-12 h-12 bg-[var(--parkin-bg-green)] rounded-2xl flex items-center justify-center mb-4">
                          <IconComponent className="w-6 h-6 text-[var(--parkin-primary-blue)]" />
                        </div>
                        <h3 className="font-bold text-lg mb-2 text-[var(--parkin-dark-gray)]">{action.title}</h3>
                        <p className="text-sm text-gray-500">{action.description}</p>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Overview Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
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
                          <div className="w-12 h-12 bg-[var(--parkin-bg-green)] rounded-2xl flex items-center justify-center">
                            <IconComponent className="w-6 h-6 text-[var(--parkin-primary-blue)]" />
                          </div>
                          <span className={`text-sm font-medium ${
                            card.changeType === 'positive' ? 'text-[var(--parkin-primary-blue)]' : 
                            card.changeType === 'negative' ? 'text-red-600' : 'text-gray-500'
                          }`}>
                            {card.change}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-[var(--parkin-dark-gray)] mb-1">
                          {card.title}
                        </h3>
                        <p className="text-2xl font-bold text-[var(--parkin-primary-blue)] mb-2">
                          {card.value}
                        </p>
                        <p className="text-sm text-gray-500">{card.description}</p>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Recent Activity */}
                <div className="bg-white rounded-2xl border border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-[var(--parkin-dark-gray)]">Recent Transactions</h3>
                    <motion.button
                      className="text-[var(--parkin-primary-blue)] font-medium text-sm hover:underline"
                      whileHover={{ scale: 1.02 }}
                    >
                      View All
                    </motion.button>
                  </div>
                  <div className="space-y-4">
                    {recentTransactions.map((transaction, index) => (
                      <motion.div
                        key={transaction.id}
                        {...stagger}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-[var(--parkin-bg-green)] rounded-xl flex items-center justify-center">
                            <CreditCard className="w-5 h-5 text-[var(--parkin-primary-blue)]" />
                          </div>
                          <div>
                            <p className="font-medium text-[var(--parkin-dark-gray)]">{transaction.type}</p>
                            <p className="text-sm text-gray-500">{transaction.location}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-[var(--parkin-primary-blue)]">{transaction.amount}</p>
                          <p className="text-sm text-gray-500">{transaction.time}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeSection === 'profile' && (
              <motion.div {...fadeInUp} className="space-y-8">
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
            )}

            {/* Other sections can be added here */}
            {activeSection !== 'overview' && activeSection !== 'profile' && (
              <motion.div {...fadeInUp} className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Settings className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-[var(--parkin-dark-gray)] mb-2">
                  Coming Soon
                </h3>
                <p className="text-gray-500">
                  This section is under development and will be available soon.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}