import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { 
  ArrowLeft, 
  Heart, 
  Star, 
  Loader2, 
  Zap, 
  ShoppingCart, 
  Download,
  Bell,
  ToggleLeft,
  ToggleRight,
  ChevronDown,
  ChevronUp,
  Play,
  Pause,
  Volume2,
  Wifi,
  WifiOff,
  CreditCard,
  Check,
  X,
  Upload
} from 'lucide-react';

export default function Demo() {
  // Auto-cycling states
  const [isLiked, setIsLiked] = useState(false);
  const [isStarred, setIsStarred] = useState(false);
  const [counter, setCounter] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [cartItems, setCartItems] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [isToggled, setIsToggled] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isConnected, setIsConnected] = useState(true);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [paymentState, setPaymentState] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');

  // Auto animation cycles
  useEffect(() => {
    const intervals: NodeJS.Timeout[] = [];

    // Heart like animation - every 4 seconds
    intervals.push(setInterval(() => {
      setIsLiked(prev => !prev);
    }, 4000));

    // Star rating animation - every 5 seconds
    intervals.push(setInterval(() => {
      setIsStarred(prev => !prev);
    }, 5000));

    // Counter animation - every 3 seconds
    intervals.push(setInterval(() => {
      setCounter(prev => (prev + 1) % 10);
    }, 3000));

    // Loading states - every 6 seconds
    intervals.push(setInterval(() => {
      setIsLoading(true);
      setTimeout(() => setIsLoading(false), 3000);
    }, 6000));

    // Cart animation - every 7 seconds
    intervals.push(setInterval(() => {
      setCartItems(prev => (prev + 1) % 5);
    }, 7000));

    // Download animation - every 8 seconds
    intervals.push(setInterval(() => {
      setIsDownloading(true);
      setTimeout(() => setIsDownloading(false), 4000);
    }, 8000));

    // Notification animation - every 9 seconds
    intervals.push(setInterval(() => {
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 3000);
    }, 9000));

    // Toggle animation - every 4.5 seconds
    intervals.push(setInterval(() => {
      setIsToggled(prev => !prev);
    }, 4500));

    // Expand/collapse animation - every 6.5 seconds
    intervals.push(setInterval(() => {
      setIsExpanded(prev => !prev);
    }, 6500));

    // Audio player animation - every 5.5 seconds
    intervals.push(setInterval(() => {
      setIsPlaying(prev => !prev);
    }, 5500));

    // Connection status - every 10 seconds
    intervals.push(setInterval(() => {
      setIsConnected(prev => !prev);
    }, 10000));

    // Upload progress - every 12 seconds
    intervals.push(setInterval(() => {
      setIsUploading(true);
      let progress = 0;
      const progressInterval = setInterval(() => {
        progress += 10;
        setUploadProgress(progress);
        if (progress >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            setIsUploading(false);
            setUploadProgress(0);
          }, 1000);
        }
      }, 200);
    }, 12000));

    // Payment flow - every 15 seconds
    intervals.push(setInterval(() => {
      setPaymentState('processing');
      setTimeout(() => {
        setPaymentState(Math.random() > 0.3 ? 'success' : 'error');
        setTimeout(() => setPaymentState('idle'), 2000);
      }, 3000);
    }, 15000));

    return () => {
      intervals.forEach(clearInterval);
    };
  }, []);

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200 dark:bg-gray-900/80 dark:border-gray-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <motion.button
                className="flex items-center space-x-2 text-gray-600 hover:text-primary-400 transition-colors"
                whileHover={{ x: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowLeft size={20} />
                <span>Back to Home</span>
              </motion.button>
            </Link>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
              Auto Animation Demo
            </h1>
            <div className="w-24"></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
            Automatic Animation Showcase
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl">
            Watch as all animations play automatically in smooth, continuous loops. Perfect for presentations and demonstrations.
          </p>
        </motion.div>

        {/* Animation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          
          {/* Heart Like Button */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3 }}
            whileHover={{ y: -3, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.2)" }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Heart Like Button
            </h3>
            <div className="flex justify-center">
              <motion.div
                className="group relative p-4 transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: isLiked ? 0 : 3 }}
              >
                <motion.div
                  animate={isLiked ? { 
                    scale: [1, 1.4, 1.1],
                    rotate: [0, -10, 5, 0]
                  } : { scale: 1, rotate: 0 }}
                  transition={{ duration: 0.6, ease: "backOut" }}
                >
                  <Heart
                    size={40}
                    className={`transition-all duration-300 ${
                      isLiked ? 'text-red-500 fill-red-500 drop-shadow-lg' : 'text-gray-400'
                    }`}
                  />
                </motion.div>
                
                {/* Heart particles */}
                <AnimatePresence>
                  {isLiked && (
                    <>
                      {[...Array(6)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute"
                          style={{
                            left: '50%',
                            top: '50%',
                          }}
                          initial={{ 
                            scale: 0,
                            x: 0,
                            y: 0,
                            opacity: 1
                          }}
                          animate={{ 
                            scale: [0, 0.8, 0],
                            x: Math.cos(i * 60 * Math.PI / 180) * 30,
                            y: Math.sin(i * 60 * Math.PI / 180) * 30,
                            opacity: [1, 1, 0]
                          }}
                          transition={{ 
                            duration: 0.8,
                            delay: 0.2,
                            ease: "easeOut"
                          }}
                        >
                          <Heart size={8} className="text-red-400 fill-red-400" />
                        </motion.div>
                      ))}
                    </>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
            <div className="text-center mt-4">
              <motion.p 
                className="text-sm font-bold"
                animate={{ 
                  color: isLiked ? "#EF4444" : "#6B7280"
                }}
              >
                {isLiked ? "❤️ Liked!" : "Auto Like Demo"}
              </motion.p>
            </div>
          </motion.div>

          {/* Star Rating Animation */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 0.1 }}
            whileHover={{ y: -3, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.2)" }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Star Rating
            </h3>
            <div className="flex justify-center">
              <motion.div
                className="group relative p-4 transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: isStarred ? 0 : -3 }}
              >
                <motion.div
                  animate={isStarred ? { 
                    rotate: [0, 360, 720], 
                    scale: [1, 1.3, 1.1] 
                  } : { rotate: 0, scale: 1 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                >
                  <Star
                    size={40}
                    className={`transition-all duration-300 ${
                      isStarred ? 'text-yellow-500 fill-yellow-500 drop-shadow-lg filter brightness-110' : 'text-gray-400'
                    }`}
                  />
                </motion.div>
                
                {/* Star sparkles */}
                <AnimatePresence>
                  {isStarred && (
                    <>
                      {[...Array(4)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute"
                          style={{
                            left: '50%',
                            top: '50%',
                          }}
                          initial={{ 
                            scale: 0,
                            x: 0,
                            y: 0,
                            rotate: 0,
                            opacity: 1
                          }}
                          animate={{ 
                            scale: [0, 1, 0],
                            x: Math.cos(i * 90 * Math.PI / 180) * 35,
                            y: Math.sin(i * 90 * Math.PI / 180) * 35,
                            rotate: [0, 180],
                            opacity: [1, 1, 0]
                          }}
                          transition={{ 
                            duration: 1,
                            delay: 0.3,
                            ease: "easeOut"
                          }}
                        >
                          <div className="w-2 h-2 bg-yellow-400 rounded-full shadow-lg"></div>
                        </motion.div>
                      ))}
                    </>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
            <div className="text-center mt-4">
              <motion.p 
                className="text-sm font-bold"
                animate={{ 
                  color: isStarred ? "#EAB308" : "#6B7280"
                }}
              >
                {isStarred ? "⭐ Starred!" : "Auto Rating Demo"}
              </motion.p>
            </div>
          </motion.div>

          {/* Counter Animation */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 0.2 }}
            whileHover={{ y: -3, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.2)" }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Counter Animation
            </h3>
            <div className="text-center">
              <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6 mb-4 border-2 border-gray-100 dark:border-gray-600 shadow-inner">
                <motion.div
                  className="text-4xl font-black text-primary-400 mb-2"
                  key={counter}
                  animate={{ 
                    scale: [1, 1.2, 1],
                    y: [0, -5, 0]
                  }}
                  transition={{ 
                    duration: 0.5, 
                    ease: [0.68, -0.55, 0.265, 1.55]
                  }}
                >
                  {counter}
                </motion.div>
                <div className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Auto Count
                </div>
              </div>
            </div>
          </motion.div>

          {/* Loading States */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Loading States
            </h3>
            <div className="text-center">
              <motion.div
                className={`px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 shadow-sm ${
                  isLoading 
                    ? 'bg-gray-200 dark:bg-gray-700 text-gray-500' 
                    : 'bg-primary-400 text-white'
                }`}
              >
                <motion.div 
                  className="flex items-center justify-center space-x-2"
                >
                  {isLoading && (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Loader2 size={16} />
                    </motion.div>
                  )}
                  <span>{isLoading ? 'Loading...' : 'Ready'}</span>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          {/* Pulse Effect */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 0.4 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Pulse Effect
            </h3>
            <div className="flex justify-center">
              <motion.div
                className="p-4 bg-secondary-400 rounded-full text-white relative"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Zap size={32} />
                <motion.div
                  className="absolute inset-0 bg-secondary-400/30 rounded-full"
                  animate={{ scale: [1, 1.5], opacity: [0.7, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Shopping Cart */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 0.5 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Shopping Cart
            </h3>
            <div className="text-center">
              <motion.div
                className="relative inline-block p-3 bg-primary-400 text-white rounded-full shadow-sm"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                }}
              >
                <ShoppingCart size={24} />
                <AnimatePresence>
                  {cartItems > 0 && (
                    <motion.span
                      className="absolute -top-2 -right-2 bg-secondary-400 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    >
                      {cartItems}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
              <p className="text-xs text-gray-500 mt-2">Items: {cartItems}</p>
            </div>
          </motion.div>

          {/* Download Progress */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 0.6 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Download Progress
            </h3>
            <div className="text-center">
              <motion.div
                className="px-4 py-3 bg-primary-400 text-white rounded-full font-bold text-sm shadow-sm flex items-center space-x-2 mx-auto w-fit"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                }}
              >
                {isDownloading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Loader2 size={18} />
                    </motion.div>
                    <span>Downloading...</span>
                  </>
                ) : (
                  <>
                    <Download size={18} />
                    <span>Download</span>
                  </>
                )}
              </motion.div>
            </div>
          </motion.div>

          {/* Notification Badge */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 0.7 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Notification
            </h3>
            <div className="flex justify-center">
              <motion.div
                className="relative p-3 bg-primary-400 text-white rounded-full"
                animate={showNotification ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 0.3 }}
              >
                <Bell size={24} />
                <AnimatePresence>
                  {showNotification && (
                    <motion.div
                      className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white"
                      initial={{ scale: 0 }}
                      animate={{ scale: [0, 1.2, 1] }}
                      exit={{ scale: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </motion.div>

          {/* Toggle Switch */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 0.8 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Toggle Switch
            </h3>
            <div className="flex justify-center">
              <motion.div
                className={`relative w-16 h-8 rounded-full cursor-pointer transition-colors ${
                  isToggled ? 'bg-primary-400' : 'bg-gray-300'
                }`}
                animate={{ backgroundColor: isToggled ? '#005060' : '#D1D5DB' }}
              >
                <motion.div
                  className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-lg"
                  animate={{ x: isToggled ? 32 : 4 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Expand/Collapse */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 0.9 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Expand/Collapse
            </h3>
            <div className="text-center">
              <motion.div
                className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border"
                animate={{ height: isExpanded ? 120 : 60 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold">Content Panel</span>
                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown size={16} />
                  </motion.div>
                </div>
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="mt-3 text-xs text-gray-600 dark:text-gray-400"
                    >
                      Additional content that appears when expanded with smooth animations.
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </motion.div>

          {/* Audio Visualizer */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 1.0 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Audio Player
            </h3>
            <div className="text-center">
              <motion.div
                className="flex items-center justify-center space-x-2 mb-3"
              >
                <motion.div
                  className="p-2 bg-primary-400 text-white rounded-full"
                  whileHover={{ scale: 1.1 }}
                >
                  {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                </motion.div>
                <div className="flex items-end space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-1 bg-primary-400 rounded-full"
                      animate={{
                        height: isPlaying ? [8, 16, 12, 20, 8] : [8, 8, 8, 8, 8]
                      }}
                      transition={{
                        duration: 0.5,
                        repeat: isPlaying ? Infinity : 0,
                        delay: i * 0.1,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Connection Status */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 1.1 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Connection Status
            </h3>
            <div className="flex justify-center">
              <motion.div
                className={`p-3 rounded-full ${
                  isConnected ? 'bg-green-500' : 'bg-red-500'
                } text-white`}
                animate={{ 
                  scale: isConnected ? [1, 1.1, 1] : [1, 0.9, 1],
                  backgroundColor: isConnected ? '#10B981' : '#EF4444'
                }}
                transition={{ duration: 0.5 }}
              >
                {isConnected ? <Wifi size={24} /> : <WifiOff size={24} />}
              </motion.div>
            </div>
            <p className="text-center text-xs mt-2 font-bold">
              {isConnected ? 'Connected' : 'Disconnected'}
            </p>
          </motion.div>

          {/* Upload Progress */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 1.2 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Upload Progress
            </h3>
            <div className="text-center">
              <motion.div
                className="mb-3 p-3 bg-primary-400 text-white rounded-full inline-block"
              >
                <Upload size={20} />
              </motion.div>
              {isUploading && (
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <motion.div
                    className="bg-primary-400 h-2 rounded-full"
                    animate={{ width: `${uploadProgress}%` }}
                    transition={{ duration: 0.2 }}
                  />
                </div>
              )}
              <p className="text-xs text-gray-500">
                {isUploading ? `${uploadProgress}%` : 'Ready to upload'}
              </p>
            </div>
          </motion.div>

          {/* Notification Card */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 1.3 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Notification Alert
            </h3>
            <div className="text-center">
              <AnimatePresence mode="wait">
                {showNotification ? (
                  <motion.div
                    key="notification-active"
                    className="bg-secondary-400/10 border border-secondary-400/20 rounded-lg p-4"
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ 
                      opacity: 1, 
                      scale: 1, 
                      y: 0,
                      boxShadow: [
                        "0 4px 6px rgba(0, 218, 178, 0.1)",
                        "0 8px 20px rgba(0, 218, 178, 0.2)",
                        "0 4px 6px rgba(0, 218, 178, 0.1)"
                      ]
                    }}
                    exit={{ opacity: 0, scale: 0.8, y: -20 }}
                    transition={{ 
                      duration: 0.4,
                      boxShadow: { duration: 2, repeat: Infinity }
                    }}
                  >
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <motion.div
                        className="p-2 bg-secondary-400 rounded-full"
                        animate={{ 
                          scale: [1, 1.1, 1],
                          rotate: [0, 5, -5, 0]
                        }}
                        transition={{ 
                          duration: 0.6,
                          repeat: Infinity,
                          repeatDelay: 1
                        }}
                      >
                        <Bell size={16} className="text-white" />
                      </motion.div>
                      <span className="text-sm font-bold text-secondary-400">New Alert!</span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Auto notification demo
                    </p>
                    
                    {/* Progress indicator */}
                    <motion.div
                      className="mt-3 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden"
                    >
                      <motion.div
                        className="h-full bg-secondary-400 rounded-full"
                        initial={{ width: "100%" }}
                        animate={{ width: "0%" }}
                        transition={{ duration: 3, ease: "linear" }}
                      />
                    </motion.div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="notification-idle"
                    className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border-2 border-dashed border-gray-300 dark:border-gray-600"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      className="p-2 bg-gray-300 dark:bg-gray-600 rounded-full inline-block mb-2"
                      animate={{ 
                        opacity: [0.5, 1, 0.5]
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity
                      }}
                    >
                      <Bell size={16} className="text-gray-500 dark:text-gray-400" />
                    </motion.div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Waiting for notification...
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Payment Flow */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 1.4 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Payment Flow
            </h3>
            <div className="text-center">
              <motion.div
                className={`p-3 rounded-full inline-block ${
                  paymentState === 'processing' ? 'bg-yellow-500' :
                  paymentState === 'success' ? 'bg-green-500' :
                  paymentState === 'error' ? 'bg-red-500' :
                  'bg-primary-400'
                } text-white`}
                animate={{
                  scale: paymentState === 'processing' ? [1, 1.1, 1] : 1,
                  rotate: paymentState === 'processing' ? [0, 360] : 0
                }}
                transition={{ 
                  duration: paymentState === 'processing' ? 1 : 0.3,
                  repeat: paymentState === 'processing' ? Infinity : 0
                }}
              >
                {paymentState === 'processing' && <Loader2 size={20} />}
                {paymentState === 'success' && <Check size={20} />}
                {paymentState === 'error' && <X size={20} />}
                {paymentState === 'idle' && <CreditCard size={20} />}
              </motion.div>
              <p className="text-xs mt-2 font-bold">
                {paymentState === 'processing' && 'Processing...'}
                {paymentState === 'success' && 'Payment Success!'}
                {paymentState === 'error' && 'Payment Failed'}
                {paymentState === 'idle' && 'Ready to Pay'}
              </p>
            </div>
          </motion.div>

        </div>
      </main>
    </div>
  );
}