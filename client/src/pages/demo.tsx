import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Link } from "wouter";
import {
  ArrowLeft,
  Heart,
  Star,
  Loader2,
  ShoppingCart,
  Download,
  ChevronDown,
  Zap,
  Bell,
  X,
  Settings,
  Wifi,
  CreditCard,
  Bookmark,
  Car,
  Scan,
  Timer,
  Activity,
  CheckCircle,
  Target,
  MapPin,
  Check,
  FileText,
  Search,
  Scale,
  AlertTriangle,
  Clock,
  DollarSign,
  TrendingUp,
  BarChart3,
  PieChart,
  Users,
  Calendar,
  Wallet,
  CreditCard as CreditCardIcon,
  Camera,
} from "lucide-react";
import parkinLogo from "@assets/parkin-logo.svg";
import logoPdot from "@assets/logoPdot.svg";

export default function AutoAnimationDemo() {
  // Core animation states
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isStarred, setIsStarred] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [counter, setCounter] = useState(0);
  const [cartItems, setCartItems] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [ripples, setRipples] = useState<
    Array<{ id: number; x: number; y: number }>
  >([]);
  const [showNotification, setShowNotification] = useState(false);
  const [primaryHovered, setPrimaryHovered] = useState(false);
  const [secondaryHovered, setSecondaryHovered] = useState(false);
  const [toggleState, setToggleState] = useState(false);
  const [sliderValue, setSliderValue] = useState(50);
  const [isMorphed, setIsMorphed] = useState(false);
  const [isFloating, setIsFloating] = useState(false);
  const [circularProgress, setCircularProgress] = useState(0);
  const [pulseActive, setPulseActive] = useState(false);
  const [parkingDuration, setParkingDuration] = useState(2);
  const [toastType, setToastType] = useState("success");
  const [themeMode, setThemeMode] = useState("light");
  const [checkboxStates, setCheckboxStates] = useState({
    notification: false,
    autoLock: false,
    reminder: false,
  });
  const [activeTab, setActiveTab] = useState(0);
  const [tabGroupStates, setTabGroupStates] = useState({
    group1: 0,
    group2: 1,
  });

  // Swipe button states
  const [swipeStates, setSwipeStates] = useState({
    confirm: {
      isActive: false,
      progress: 0,
      status: "idle" as "idle" | "loading" | "success",
    },
    cancel: {
      isActive: false,
      progress: 0,
      status: "idle" as "idle" | "loading" | "success",
    },
    extend: {
      isActive: false,
      progress: 0,
      status: "idle" as "idle" | "loading" | "success",
    },
  });

  // Parking fine animation states
  const [fineStates, setFineStates] = useState({
    fineAmount: 150,
    paymentProgress: 0,
    isDisputing: false,
    disputeStage: 0,
    violationType: "overtime",
    fineStatus: "pending" as "pending" | "paid" | "disputed" | "overdue",
  });

  // Data visualization states
  const [chartData, setChartData] = useState({
    currentMetric: "spent",
    animationPhase: 0,
    walletData: [
      { month: "Jan", spent: 45, topup: 100, balance: 55 },
      { month: "Feb", spent: 32, topup: 50, balance: 73 },
      { month: "Mar", spent: 68, topup: 75, balance: 80 },
      { month: "Apr", spent: 25, topup: 30, balance: 85 },
      { month: "May", spent: 54, topup: 80, balance: 111 },
      { month: "Jun", spent: 42, topup: 60, balance: 129 },
    ],
    usageData: [
      { category: "Street Parking", amount: 45, color: "#005060" },
      { category: "Monthly Passes", amount: 25, color: "#00DAB2" },
      { category: "Hourly Sessions", amount: 20, color: "#94A3B8" },
      { category: "Reservations", amount: 10, color: "#E5E7EB" },
    ],
    currentBalance: 29,
  });

  // Auto animation cycles
  useEffect(() => {
    const intervals: NodeJS.Timeout[] = [];

    // Heart like animation - every 4 seconds
    intervals.push(
      setInterval(() => {
        setIsLiked((prev) => !prev);
      }, 4000),
    );

    // Bookmark animation - every 4.5 seconds (between heart and star)
    intervals.push(
      setInterval(() => {
        setIsBookmarked((prev) => !prev);
      }, 4500),
    );

    // Star rating animation - every 5 seconds
    intervals.push(
      setInterval(() => {
        setIsStarred((prev) => !prev);
      }, 5000),
    );

    // Counter animation - every 3 seconds
    intervals.push(
      setInterval(() => {
        setCounter((prev) => (prev + 1) % 10);
      }, 3000),
    );

    // Loading states - every 6 seconds
    intervals.push(
      setInterval(() => {
        setIsLoading(true);
        setTimeout(() => setIsLoading(false), 3000);
      }, 6000),
    );

    // Cart animation - every 7 seconds
    intervals.push(
      setInterval(() => {
        setCartItems((prev) => (prev + 1) % 5);
      }, 7000),
    );

    // Download animation - every 8 seconds
    intervals.push(
      setInterval(() => {
        setIsDownloading(true);
        setTimeout(() => setIsDownloading(false), 4000);
      }, 8000),
    );

    // Expand/collapse animation - every 6.5 seconds
    intervals.push(
      setInterval(() => {
        setIsExpanded((prev) => !prev);
      }, 6500),
    );

    // Upload progress - every 12 seconds
    intervals.push(
      setInterval(() => {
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
      }, 12000),
    );

    // Notification animation - disabled
    // intervals.push(setInterval(() => {
    //   setShowNotification(true);
    //   setTimeout(() => setShowNotification(false), 3000);
    // }, 9000));

    // Primary button hover cycle - every 4 seconds
    intervals.push(
      setInterval(() => {
        setPrimaryHovered((prev) => !prev);
      }, 4000),
    );

    // Secondary button hover cycle - every 5 seconds (offset)
    intervals.push(
      setInterval(() => {
        setSecondaryHovered((prev) => !prev);
      }, 5000),
    );

    // Toggle switch animation - every 3.5 seconds
    intervals.push(
      setInterval(() => {
        setToggleState((prev) => !prev);
      }, 3500),
    );

    // Slider animation - continuous sweep every 7 seconds
    intervals.push(
      setInterval(() => {
        let currentValue = 0;
        const sliderInterval = setInterval(() => {
          currentValue += 2;
          setSliderValue(currentValue);
          if (currentValue >= 100) {
            clearInterval(sliderInterval);
            setTimeout(() => setSliderValue(0), 500);
          }
        }, 50);
      }, 7000),
    );

    // Morphing button animation - every 6 seconds
    intervals.push(
      setInterval(() => {
        setIsMorphed((prev) => !prev);
      }, 6000),
    );

    // Floating animation toggle - every 5.5 seconds
    intervals.push(
      setInterval(() => {
        setIsFloating((prev) => !prev);
      }, 5500),
    );

    // Circular progress animation - every 8 seconds
    intervals.push(
      setInterval(() => {
        let progress = 0;
        const progressInterval = setInterval(() => {
          progress += 5;
          setCircularProgress(progress);
          if (progress >= 100) {
            clearInterval(progressInterval);
            setTimeout(() => setCircularProgress(0), 1000);
          }
        }, 80);
      }, 8000),
    );

    // Pulse animation toggle - every 7 seconds
    intervals.push(
      setInterval(() => {
        setPulseActive((prev) => !prev);
      }, 7000),
    );

    // Theme mode cycling - every 5 seconds
    intervals.push(
      setInterval(() => {
        const modes = ["light", "auto", "dark"];
        setThemeMode((prev) => {
          const currentIndex = modes.indexOf(prev);
          return modes[(currentIndex + 1) % modes.length];
        });
      }, 5000),
    );

    // Checkbox cycling - every 4 seconds
    intervals.push(
      setInterval(() => {
        setCheckboxStates((prev) => ({
          notification: !prev.notification,
          autoLock: !prev.autoLock,
          reminder: !prev.reminder,
        }));
      }, 4000),
    );

    // Tab cycling - every 3.5 seconds
    intervals.push(
      setInterval(() => {
        setActiveTab((prev) => (prev + 1) % 3);
      }, 3500),
    );

    // Tab group cycling - every 4.5 seconds
    intervals.push(
      setInterval(() => {
        setTabGroupStates((prev) => ({
          group1: (prev.group1 + 1) % 3,
          group2: (prev.group2 + 1) % 3,
        }));
      }, 4500),
    );

    // Toast type cycle - every 6 seconds
    intervals.push(
      setInterval(() => {
        const toastTypes = ["success", "warning", "error"];
        setToastType((prev) => {
          const currentIndex = toastTypes.indexOf(prev);
          return toastTypes[(currentIndex + 1) % toastTypes.length];
        });
      }, 6000),
    );

    // Swipe buttons cycling - every 10 seconds
    intervals.push(
      setInterval(() => {
        const swipeTypes = ["confirm", "cancel", "extend"] as const;
        const currentType =
          swipeTypes[Math.floor(Date.now() / 10000) % swipeTypes.length];

        setSwipeStates((prev) => ({
          ...prev,
          [currentType]: { isActive: true, progress: 0, status: "idle" },
        }));

        // Simulate swipe animation
        let progress = 0;
        const swipeInterval = setInterval(() => {
          progress += 5;
          setSwipeStates((prev) => ({
            ...prev,
            [currentType]: { ...prev[currentType], progress },
          }));

          if (progress >= 100) {
            clearInterval(swipeInterval);
            setSwipeStates((prev) => ({
              ...prev,
              [currentType]: { ...prev[currentType], status: "loading" },
            }));

            setTimeout(() => {
              setSwipeStates((prev) => ({
                ...prev,
                [currentType]: { ...prev[currentType], status: "success" },
              }));

              setTimeout(() => {
                setSwipeStates((prev) => ({
                  ...prev,
                  [currentType]: {
                    isActive: false,
                    progress: 0,
                    status: "idle",
                  },
                }));
              }, 2000);
            }, 1500);
          }
        }, 100);
      }, 10000),
    );

    // Parking fine animations - every 8 seconds
    intervals.push(
      setInterval(() => {
        const violationTypes = [
          "overtime",
          "noPayment",
          "wrongZone",
          "disabled",
        ];
        const fineAmounts = [150, 200, 100, 300];
        const statuses = ["pending", "overdue", "disputed"] as const;

        const currentViolation =
          violationTypes[Math.floor(Date.now() / 8000) % violationTypes.length];
        const currentAmount =
          fineAmounts[violationTypes.indexOf(currentViolation)];
        const currentStatus =
          statuses[Math.floor(Date.now() / 8000) % statuses.length];

        setFineStates((prev) => ({
          ...prev,
          violationType: currentViolation,
          fineAmount: currentAmount,
          fineStatus: currentStatus,
          paymentProgress: 0,
        }));

        // Simulate payment progress for pending fines
        if (currentStatus === "pending") {
          setTimeout(() => {
            let progress = 0;
            const paymentInterval = setInterval(() => {
              progress += 10;
              setFineStates((prev) => ({ ...prev, paymentProgress: progress }));

              if (progress >= 100) {
                clearInterval(paymentInterval);
                setTimeout(() => {
                  setFineStates((prev) => ({ ...prev, fineStatus: "paid" }));
                  setTimeout(() => {
                    setFineStates((prev) => ({ ...prev, paymentProgress: 0 }));
                  }, 1500);
                }, 500);
              }
            }, 150);
          }, 2000);
        }

        // Simulate dispute process
        if (currentStatus === "disputed") {
          setTimeout(() => {
            setFineStates((prev) => ({
              ...prev,
              isDisputing: true,
              disputeStage: 0,
            }));

            const disputeStages = [1, 2, 3];
            disputeStages.forEach((stage, index) => {
              setTimeout(
                () => {
                  setFineStates((prev) => ({ ...prev, disputeStage: stage }));
                },
                (index + 1) * 800,
              );
            });

            setTimeout(() => {
              setFineStates((prev) => ({
                ...prev,
                isDisputing: false,
                disputeStage: 0,
              }));
            }, 4000);
          }, 1000);
        }
      }, 8000),
    );

    // Data visualization cycling - every 6 seconds
    intervals.push(
      setInterval(() => {
        const metrics = ["spent", "topup", "balance"];
        setChartData((prev) => ({
          ...prev,
          currentMetric: metrics[Math.floor(Math.random() * metrics.length)],
          animationPhase: (prev.animationPhase + 1) % 4,
          currentBalance: Math.floor(Math.random() * 100) + 29,
        }));
      }, 6000),
    );

    return () => {
      intervals.forEach(clearInterval);
    };
  }, []);

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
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
            Watch as all animations play automatically in smooth, continuous
            loops. Perfect for presentations and demonstrations.
          </p>
        </motion.div>

        {/* INTERACTIVE BUTTONS Section */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
            Interactive Buttons
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Heart Like Animation */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3 }}
              whileHover={{
                y: -3,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.2)",
              }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Heart Like Button
              </h3>
              <div className="flex justify-center flex-1 items-center">
                <motion.button
                  className="group relative p-4 transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: isLiked ? 0 : 3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    animate={
                      isLiked
                        ? {
                            scale: [1, 1.4, 1.1],
                            rotate: [0, -10, 0],
                          }
                        : { scale: 1, rotate: 0 }
                    }
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                  >
                    <Heart
                      size={40}
                      className={`transition-all duration-300 ${
                        isLiked
                          ? "text-red-500 fill-red-500 drop-shadow-lg filter brightness-110"
                          : "text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300"
                      }`}
                    />
                  </motion.div>
                </motion.button>
              </div>
            </motion.div>

            {/* Bookmark Animation */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.05 }}
              whileHover={{
                y: -3,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.2)",
              }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Bookmark Button
              </h3>
              <div className="flex justify-center flex-1 items-center">
                <motion.button
                  className="group relative p-6 transition-all duration-300 overflow-visible"
                  whileHover={{ scale: 1.08, rotate: isBookmarked ? 0 : -1 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setIsBookmarked(!isBookmarked)}
                >
                  {/* Animated background circle - hidden when active */}
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-primary-400/20"
                    animate={{ scale: 1, opacity: 0, rotate: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                  />

                  {/* Ripple effect background */}
                  <motion.div
                    className="absolute inset-0 rounded-full bg-primary-400/10"
                    animate={
                      isBookmarked
                        ? {
                            scale: [1, 1.6, 1],
                            opacity: [0, 0.4, 0],
                          }
                        : { scale: 1, opacity: 0 }
                    }
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />

                  {/* Main bookmark icon */}
                  <motion.div
                    className="relative z-10"
                    animate={
                      isBookmarked
                        ? {
                            scale: [1, 1.35, 1.15],
                            rotate: [0, 12, -2, 0],
                            y: [0, -6, 0],
                          }
                        : { scale: 1, rotate: 0, y: 0 }
                    }
                    transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
                  >
                    <Bookmark
                      size={42}
                      className={`transition-all duration-400 ${
                        isBookmarked
                          ? "text-primary-400 fill-primary-400 drop-shadow-lg filter brightness-110 contrast-110"
                          : "text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300"
                      }`}
                    />
                  </motion.div>

                  {/* Enhanced floating particles effect */}
                  <AnimatePresence>
                    {isBookmarked && (
                      <>
                        {[...Array(5)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute rounded-full"
                            style={{
                              width: i < 2 ? "6px" : "4px",
                              height: i < 2 ? "6px" : "4px",
                              backgroundColor:
                                i % 2 === 0 ? "#00DAB2" : "#005060",
                            }}
                            initial={{
                              x: 0,
                              y: 0,
                              scale: 0,
                              opacity: 1,
                            }}
                            animate={{
                              x: [0, (i - 2) * 25 + Math.sin(i) * 10],
                              y: [0, -35 - i * 8 + Math.cos(i) * 5],
                              scale: [0, 1.2, 0.8, 0],
                              opacity: [1, 1, 0.8, 0],
                              rotate: [0, 360 * (i % 2 === 0 ? 1 : -1)],
                            }}
                            exit={{ opacity: 0 }}
                            transition={{
                              duration: 1.2,
                              delay: i * 0.08,
                              ease: [0.25, 0.46, 0.45, 0.94],
                            }}
                          />
                        ))}

                        {/* Sparkle effect */}
                        {[...Array(3)].map((_, i) => (
                          <motion.div
                            key={`sparkle-${i}`}
                            className="absolute text-secondary-400 font-bold text-xs"
                            style={{
                              left: `${20 + i * 15}px`,
                              top: `${15 + i * 10}px`,
                            }}
                            initial={{
                              scale: 0,
                              opacity: 0,
                              rotate: 0,
                            }}
                            animate={{
                              scale: [0, 1.5, 0],
                              opacity: [0, 1, 0],
                              rotate: [0, 180, 360],
                            }}
                            exit={{ opacity: 0 }}
                            transition={{
                              duration: 0.8,
                              delay: 0.3 + i * 0.15,
                              ease: "easeOut",
                            }}
                          >
                            ✦
                          </motion.div>
                        ))}
                      </>
                    )}
                  </AnimatePresence>

                  {/* Subtle glow when bookmarked - disabled */}
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    animate={{
                      boxShadow: "0 0 0 rgba(0, 80, 96, 0)",
                    }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                </motion.button>
              </div>
            </motion.div>

            {/* Star Rating Animation */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.1 }}
              whileHover={{
                y: -3,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.2)",
              }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Star Rating
              </h3>
              <div className="flex justify-center flex-1 items-center">
                <motion.button
                  className="group relative p-4 transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: isStarred ? 0 : -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    animate={
                      isStarred
                        ? {
                            rotate: [0, 360, 720],
                            scale: [1, 1.3, 1.1],
                          }
                        : { rotate: 0, scale: 1 }
                    }
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                  >
                    <Star
                      size={40}
                      className={`transition-all duration-300 ${
                        isStarred
                          ? "text-yellow-500 fill-yellow-500 drop-shadow-lg filter brightness-110"
                          : "text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300"
                      }`}
                    />
                  </motion.div>
                </motion.button>
              </div>
            </motion.div>

            {/* Shopping Cart Animation */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Shopping Cart
              </h3>
              <div className="text-center flex-1 flex flex-col justify-center">
                <motion.button
                  className="relative w-14 h-14 bg-primary-400 text-white rounded-full font-bold text-sm shadow-sm flex items-center justify-center mx-auto"
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)",
                  }}
                  whileTap={{
                    scale: 0.98,
                    boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)",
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
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 30,
                        }}
                      >
                        {cartItems}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
                <p className="text-xs text-gray-500 mt-2">Items: {cartItems}</p>
              </div>
            </motion.div>

            {/* Primary Button Demo */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                  Primary Button
                </h3>
                <motion.span
                  className="px-2 py-1 text-xs font-bold rounded-full transition-all duration-300"
                  animate={{
                    backgroundColor: primaryHovered ? "#00DAB2" : "#E5E7EB",
                    color: primaryHovered ? "#FFFFFF" : "#6B7280",
                  }}
                >
                  {primaryHovered ? "Hovered" : "Default"}
                </motion.span>
              </div>
              <div className="text-center flex-1 flex flex-col justify-center">
                <motion.button
                  className="px-8 py-3 text-white rounded-full font-bold text-sm transition-all duration-300 shadow-sm mx-auto"
                  animate={{
                    scale: primaryHovered ? 1.02 : 1,
                    backgroundColor: primaryHovered ? "#004A5C" : "#005060",
                    x: primaryHovered ? 2 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <span>Primary button</span>
                </motion.button>
                <p className="text-xs text-gray-500 mt-2">
                  Auto hover effects every 4 seconds
                </p>
              </div>
            </motion.div>

            {/* Secondary Button Demo */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.4 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                  Secondary Button
                </h3>
                <motion.span
                  className="px-2 py-1 text-xs font-bold rounded-full transition-all duration-300"
                  animate={{
                    backgroundColor: secondaryHovered ? "#00DAB2" : "#E5E7EB",
                    color: secondaryHovered ? "#FFFFFF" : "#6B7280",
                  }}
                >
                  {secondaryHovered ? "Hovered" : "Default"}
                </motion.span>
              </div>
              <div className="text-center flex-1 flex flex-col justify-center">
                <motion.button
                  className="px-8 py-3 text-primary-400 rounded-full font-bold text-sm transition-all duration-300 shadow-sm mx-auto"
                  animate={{
                    scale: secondaryHovered ? 1.02 : 1,
                    backgroundColor: secondaryHovered ? "#E6FFFA" : "#E8F9F4",
                    boxShadow: secondaryHovered
                      ? "0 8px 25px rgba(0, 80, 96, 0.15)"
                      : "0 1px 3px rgba(0, 0, 0, 0.1)",
                    x: secondaryHovered ? 2 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <span>Secondary button</span>
                </motion.button>
                <p className="text-xs text-gray-500 mt-2">
                  Auto hover effects every 5 seconds
                </p>
              </div>
            </motion.div>

            {/* Morphing Button Demo */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.5 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Morphing Button
              </h3>
              <div className="flex-1 flex flex-col justify-center items-center space-y-4">
                <motion.button
                  className="bg-primary-400 text-white font-bold text-sm shadow-sm overflow-hidden relative border-none outline-none"
                  initial={{
                    width: "120px",
                    height: "48px",
                    borderRadius: "24px",
                  }}
                  animate={{
                    width: isMorphed ? "48px" : "120px",
                    height: "48px",
                    borderRadius: isMorphed ? "50%" : "24px",
                  }}
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)",
                  }}
                  whileTap={{
                    scale: 0.98,
                  }}
                  transition={{
                    duration: 0.4,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                  onClick={() => setIsMorphed(!isMorphed)}
                >
                  <motion.div
                    className="absolute inset-0 bg-secondary-400"
                    initial={{ x: "-100%" }}
                    animate={{
                      x: isMorphed ? "0%" : "-100%",
                    }}
                    transition={{ duration: 0.4, delay: isMorphed ? 0.2 : 0 }}
                  />
                  <motion.span
                    className="relative z-10 flex items-center justify-center h-full"
                    animate={{
                      opacity: isMorphed ? 0 : 1,
                      scale: isMorphed ? 0.5 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    Click Me
                  </motion.span>
                  <AnimatePresence>
                    {isMorphed && (
                      <motion.div
                        className="absolute inset-0 flex items-center justify-center text-white z-20"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        transition={{ duration: 0.3, delay: 0.3 }}
                      >
                        ✓
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
                <p className="text-xs text-gray-500 text-center">
                  Auto-morphs every 6 seconds
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* LOADING STATES Section */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
            Loading States
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Circular Progress Preloader */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Circular Progress
              </h3>
              <div className="flex-1 flex flex-col justify-center items-center space-y-4">
                <div className="relative w-20 h-20">
                  <svg
                    className="w-20 h-20 transform -rotate-90"
                    viewBox="0 0 80 80"
                  >
                    <circle
                      cx="40"
                      cy="40"
                      r="35"
                      stroke="currentColor"
                      strokeWidth="6"
                      fill="none"
                      className="text-gray-200"
                    />
                    <motion.circle
                      cx="40"
                      cy="40"
                      r="35"
                      stroke="currentColor"
                      strokeWidth="6"
                      fill="none"
                      className="text-primary-400"
                      strokeLinecap="round"
                      initial={{
                        strokeDasharray: "220",
                        strokeDashoffset: 220,
                      }}
                      animate={{
                        strokeDashoffset: 220 - (220 * circularProgress) / 100,
                      }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-bold text-primary-400">
                      {Math.round(circularProgress)}%
                    </span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 text-center">
                  Auto-cycles every 8 seconds
                </p>
              </div>
            </motion.div>

            {/* Pulse Wave Preloader */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Pulse Wave
              </h3>
              <div className="flex-1 flex flex-col justify-center items-center space-y-4">
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <motion.div
                    className="w-12 h-12 bg-secondary-400 rounded-full"
                    animate={{
                      scale: pulseActive ? [1, 1.2, 1] : [1, 1.1, 1],
                      opacity: pulseActive ? [1, 0.8, 1] : [1, 0.9, 1],
                    }}
                    transition={{
                      duration: pulseActive ? 1.5 : 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  {[1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      className="absolute w-12 h-12 border-2 border-secondary-400 rounded-full"
                      animate={{
                        scale: pulseActive ? [1, 1.8, 1] : [1, 1.5, 1],
                        opacity: [1, 0, 1],
                      }}
                      transition={{
                        duration: pulseActive ? 2 : 2.5,
                        repeat: Infinity,
                        delay: i * 0.3,
                        ease: "easeOut",
                      }}
                    />
                  ))}
                </div>
                <p className="text-xs text-gray-500 text-center">
                  Toggles intensity every 7 seconds
                </p>
              </div>
            </motion.div>

            {/* Brand Logo Preloader */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Brand Logo Loader
              </h3>
              <div className="flex-1 flex flex-col justify-center items-center space-y-4">
                <motion.div
                  className="relative"
                  animate={{
                    scale: [1, 1.05, 1],
                    opacity: [0.8, 1, 0.8],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <svg width="61" height="30" viewBox="0 0 122 60" fill="none">
                    {/* Green P symbol */}
                    <motion.path
                      d="M45.7341 12.2734L33.2616 12.2734V18.7433L0 18.7433L0 38.2084H4.8317L4.8317 33.387H30.46C38.5884 32.9929 45.1916 26.8163 46.2035 18.8651C46.2086 18.8246 46.2126 18.7838 46.2175 18.7433C46.2798 18.2219 46.3193 17.6934 46.3326 17.1584C46.336 17.018 46.3379 16.8771 46.3379 16.7357C46.3379 15.1901 46.127 13.694 45.7341 12.2734ZM39.1177 48.9602C39.1177 52.8318 35.9792 55.9705 32.1076 55.9705C28.2358 55.9705 25.0973 52.8318 25.0973 48.9602C25.0973 45.0886 28.2358 41.9499 32.1076 41.9499C35.9792 41.9499 39.1177 45.0886 39.1177 48.9602Z"
                      fill="#00DCB5"
                      animate={{
                        scale: [1, 1.05, 1],
                        opacity: [0.9, 1, 0.9],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />

                    {/* Complete "arkin" text in dark blue */}
                    <motion.path
                      d="M103.113 35.5366C103.113 34.4007 103.98 33.534 105.116 33.534C106.251 33.534 107.148 34.4007 107.148 35.5366C107.148 36.6723 106.251 37.5691 105.116 37.5691C103.98 37.5691 103.113 36.6723 103.113 35.5366ZM121.861 52.9965V45.4118C121.861 41.2872 119.37 39.5988 116.491 39.5988C114.692 39.5988 113.778 40.263 113.031 40.8167L113.031 39.8478H109.626V52.9965H113.031V45.9101C113.031 43.3911 114.387 42.8651 115.744 42.8651C117.1 42.8651 118.456 43.4188 118.456 45.9655V52.9965H121.861ZM106.83 39.8478H103.425V52.9965H106.83V39.8478ZM102.428 52.9965L96.1169 45.8547L101.875 39.8478H97.5009L92.7397 44.9414V32.5123L89.3349 32.5123V52.9965L92.7397 52.9965V47.1281L97.9439 52.9965H102.428ZM82.8848 52.9965V46.3531C82.8848 44.0831 83.6046 42.8651 87.9505 42.8651V39.5988C85.4038 39.5988 84.1581 39.8755 82.8848 40.8167V39.8478H79.48V52.9965H82.8848ZM73.3067 46.4637C73.3067 48.429 71.6734 50.09 69.6526 50.09C67.6596 50.09 66.0263 48.429 66.0263 46.4637C66.0263 44.526 67.6596 42.8652 69.6526 42.8652C71.6734 42.8652 73.3067 44.526 73.3067 46.4637ZM76.7114 52.9966V39.8478H73.3067V40.8167C72.227 39.9586 70.9815 39.5988 69.6526 39.5988C65.7773 39.5988 62.6769 42.6437 62.6769 46.4637C62.6769 50.2561 65.7773 53.3565 69.6526 53.3565C71.0091 53.3565 72.2547 52.9965 73.3067 52.1384V52.9965H76.7114V52.9966ZM51.2164 46.3254C51.2994 44.4708 52.9049 42.8652 54.8703 42.8652C56.8634 42.8652 58.4966 44.526 58.4966 46.4638C58.4966 48.4291 56.8634 50.0901 54.8703 50.0901C52.9049 50.0901 51.2994 48.5121 51.2164 46.6298V46.3254ZM51.2164 60V52.1384C52.2683 52.9966 53.5138 53.3565 54.8703 53.3565C58.7457 53.3565 61.846 50.2561 61.846 46.4638C61.846 42.6437 58.7457 39.5988 54.8703 39.5988C53.5138 39.5988 52.2683 39.9586 51.2164 40.8168V39.8479H47.8116V60H51.2164ZM121.861 12.1863V19.6438C121.861 23.242 120.149 25.0991 116.956 25.0991H114.679C110.617 25.0991 109.572 23.155 109.572 20.4563V6.09122L113.054 6.09122V19.5858C113.054 21.2688 113.664 21.8492 115.347 21.8492H116.172C117.768 21.8492 118.378 21.0076 118.378 19.4697V12.1863H121.861ZM119.828 27.1303C118.693 27.1303 117.826 28.0269 117.826 29.1629C117.826 30.2987 118.693 31.1655 119.828 31.1655C120.964 31.1655 121.861 30.2987 121.861 29.1629C121.861 28.0269 120.964 27.1303 119.828 27.1303ZM99.9727 30.6715H100.263C105.138 30.6715 106.415 28.0596 106.415 23.9969V12.1857H102.933V24.142C102.933 26.2894 102.41 27.4502 100.205 27.4502H99.9727V30.6715ZM99.441 18.5412V25.0991H86.5545C85.3938 25.0991 84.3795 24.838 83.6251 24.3157C83.3639 27.8848 81.2746 30.6719 76.2836 30.6719C72.2211 30.6719 69.1439 28.2621 69.1439 24.0255C69.1439 22.0233 69.8707 19.7309 71.4086 17.8157L74.1363 19.4407C73.0916 20.9206 72.6273 22.3134 72.6273 23.7933C72.6273 25.8536 73.9622 27.4206 76.4577 27.4206C78.7791 27.4206 80.1719 26.0277 80.1719 23.6773V14.6528H83.654V19.3536C83.654 21.3269 85.2197 21.8492 86.5558 21.8492H95.9589V19.0925C95.9589 16.5679 94.9143 15.4072 92.2156 15.4072H88.0938V12.1863L95.3495 5.48185L97.6419 7.91934L93.0862 12.1863C97.3808 12.2733 99.441 14.7108 99.441 18.5412ZM76.8053 13.6085C77.9411 13.6085 78.8378 12.7118 78.8378 11.576C78.8378 10.4401 77.9411 9.57322 76.8053 9.57322C75.6694 9.57322 74.8026 10.4401 74.8026 11.576C74.8026 12.7118 75.6694 13.6085 76.8053 13.6085ZM4.83167 48.4289C4.83167 52.5952 8.20904 55.9724 12.3753 55.9724C16.5415 55.9724 19.9189 52.5952 19.9189 48.4289L19.9189 33.389H4.83167L4.83167 48.4289ZM33.2615 18.0162C33.1688 16.3244 32.3708 12.2754 26.8387 12.2754L19.9189 12.2754V18.7453L4.83167 18.7453L4.83167 0.0375753L29.5769 0L29.6379 0.0375753C37.3154 0.0375753 43.782 5.21898 45.7341 12.2754L33.2617 12.2754V18.0163L33.2615 18.0162Z"
                      fill="#005060"
                      animate={{
                        opacity: [0.8, 1, 0.8],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </svg>
                </motion.div>
                <motion.div
                  className="w-32 h-1 bg-gray-200 rounded-full overflow-hidden"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <motion.div
                    className="h-full bg-secondary-400 rounded-full"
                    animate={{
                      x: ["-100%", "100%"],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </motion.div>
                <p className="text-xs text-gray-500 text-center">
                  Styled like homepage preloader
                </p>
              </div>
            </motion.div>

            {/* Bouncing Balls Preloader */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.5 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Loading Animation
              </h3>
              <div className="flex-1 flex flex-col justify-center items-center space-y-4">
                {/* Logo with bouncing balls */}
                <div className="flex items-end space-x-1">
                  {/* LogoPdot.svg */}
                  <img
                    src={logoPdot}
                    alt="Parkin P Logo"
                    className="h-12 w-auto"
                  />
                  {/* Bouncing balls next to logo */}
                  <div className="flex space-x-1">
                    {[0, 1, 2, 3].map((i) => (
                      <motion.div
                        key={i}
                        className="w-3 h-3 rounded-full"
                        style={{
                          backgroundColor: i % 2 === 0 ? "#005060" : "#00DCB5",
                        }}
                        animate={{
                          y: [0, -15, 0],
                          scale: [1, 0.8, 1],
                        }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          delay: i * 0.1,
                          ease: "easeInOut",
                        }}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-500 text-center">
                  Parkin P logo with animated loading dots
                </p>
              </div>
            </motion.div>

            {/* Pulse Loading Animation */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.6 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Pulse Loading
              </h3>
              <div className="flex-1 flex flex-col justify-center items-center space-y-4">
                {/* Static Parkin Logo */}
                <img
                  src={parkinLogo}
                  alt="Parkin Logo"
                  className="h-8 w-auto mb-2"
                />
                {/* Pulse rings below logo */}
                <div className="relative w-16 h-16 flex items-center justify-center">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="absolute w-full h-full rounded-full border-2 border-primary-400"
                      initial={{ scale: 0, opacity: 1 }}
                      animate={{
                        scale: [0, 1.5, 2],
                        opacity: [1, 0.6, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.6,
                        ease: "easeOut",
                      }}
                    />
                  ))}
                  {/* Center dot */}
                  <motion.div
                    className="w-3 h-3 rounded-full bg-secondary-400"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.8, 1, 0.8],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </div>
                <p className="text-xs text-gray-500 text-center">
                  Pulse wave scanning effect
                </p>
              </div>
            </motion.div>

            {/* Progressive Loading Animation */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.7 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Progressive Loading
              </h3>
              <div className="flex-1 flex flex-col justify-center items-center space-y-4">
                {/* Static Parkin Logo */}
                <img
                  src={parkinLogo}
                  alt="Parkin Logo"
                  className="h-8 w-auto mb-2"
                />
                {/* Progressive loading bars */}
                <div className="w-20 space-y-1">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <motion.div
                      key={i}
                      className="h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden"
                    >
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background:
                            i % 2 === 0
                              ? "linear-gradient(90deg, #005060, #003A47)"
                              : "linear-gradient(90deg, #00DCB5, #00B8A0)",
                        }}
                        initial={{ width: "0%" }}
                        animate={{ width: ["0%", "100%", "0%"] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.2,
                          ease: "easeInOut",
                        }}
                      />
                    </motion.div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 text-center">
                  Progressive bar animation
                </p>
              </div>
            </motion.div>

            {/* Loading States */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.8 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Loading States
              </h3>
              <div className="text-center flex-1 flex flex-col justify-center">
                <motion.button
                  className={`px-8 py-3 rounded-full font-bold text-sm transition-all duration-300 shadow-sm ${
                    isLoading
                      ? "bg-gray-200 dark:bg-gray-700 text-gray-500 cursor-not-allowed"
                      : "bg-primary-400 text-white"
                  }`}
                  whileHover={
                    !isLoading
                      ? {
                          scale: 1.02,
                          backgroundColor: "#004A5C",
                        }
                      : {}
                  }
                  whileTap={
                    !isLoading
                      ? {
                          scale: 0.98,
                        }
                      : {}
                  }
                  disabled={isLoading}
                >
                  <motion.div
                    className="flex items-center justify-center space-x-2"
                    whileHover={!isLoading ? { x: 2 } : {}}
                    transition={{ duration: 0.2 }}
                  >
                    {isLoading && (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      >
                        <Loader2 size={16} />
                      </motion.div>
                    )}
                    <span>{isLoading ? "Loading..." : "Start Loading"}</span>
                  </motion.div>
                </motion.button>
              </div>
            </motion.div>

            {/* Download Progress */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Download Progress
              </h3>
              <div className="text-center flex-1 flex flex-col justify-center">
                <motion.button
                  className="px-6 py-3 bg-primary-400 text-white rounded-full font-bold text-sm shadow-sm flex items-center space-x-2 mx-auto"
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)",
                  }}
                  whileTap={{
                    scale: 0.98,
                    boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)",
                  }}
                  disabled={isDownloading}
                >
                  {isDownloading ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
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
                </motion.button>
              </div>
            </motion.div>

            {/* File Upload Progress */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                File Upload
              </h3>
              <div className="text-center space-y-4 flex-1 flex flex-col justify-center">
                <motion.button
                  className="px-6 py-3 bg-secondary-400 text-white rounded-full font-bold text-sm shadow-sm"
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 8px 25px rgba(0, 218, 178, 0.25)",
                  }}
                  whileTap={{
                    scale: 0.98,
                    boxShadow: "0 4px 15px rgba(0, 218, 178, 0.15)",
                  }}
                  disabled={isUploading}
                >
                  {isUploading
                    ? `Uploading... ${uploadProgress}%`
                    : "Upload File"}
                </motion.button>

                {isUploading && (
                  <motion.div
                    className="w-full bg-gray-200 rounded-full h-2"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      className="bg-secondary-400 h-2 rounded-full"
                      initial={{ width: "0%" }}
                      animate={{ width: `${uploadProgress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* CREATIVE ANIMATIONS Section */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
            Creative Animations - Parkin.ae Branded
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Parking Zone Detector */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Zone Detector
              </h3>
              <div className="flex-1 flex flex-col justify-center items-center space-y-4">
                <motion.div
                  className="relative w-20 h-20 rounded-lg border-2 border-primary-400 bg-primary-50 dark:bg-primary-900/20 overflow-hidden"
                  animate={{
                    scale: [1, 1.05, 1],
                    borderColor: ["#005060", "#00DAB2", "#005060"],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  {/* Car icon */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    animate={{
                      y: [0, -2, 0],
                      rotate: [0, 1, -1, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Car size={24} className="text-primary-400" />
                  </motion.div>

                  {/* Scanning lines */}
                  <motion.div
                    className="absolute inset-0 border-2 border-secondary-400/50 rounded-lg"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  {/* Corner markers */}
                  {[0, 1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-secondary-400 rounded-full"
                      style={{
                        top: i < 2 ? "4px" : "calc(100% - 12px)",
                        left: i % 2 === 0 ? "4px" : "calc(100% - 12px)",
                      }}
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.6, 1, 0.6],
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        delay: i * 0.2,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </motion.div>

                <div className="text-center">
                  <div className="text-sm font-bold text-primary-400">
                    Zone A-2 Detected
                  </div>
                  <p className="text-xs text-gray-500">
                    Smart zone recognition
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Payment Processing */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Payment Flow
              </h3>
              <div className="flex-1 flex flex-col justify-center items-center space-y-4">
                <motion.div
                  className="relative w-16 h-12 bg-primary-400 rounded-lg flex items-center justify-center overflow-hidden"
                  animate={{
                    scale: [1, 1.02, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <motion.div className="text-white text-xl font-bold">
                    💳
                  </motion.div>

                  {/* Processing wave */}
                  <motion.div
                    className="absolute inset-0 bg-secondary-400/30"
                    animate={{
                      x: ["-100%", "100%"],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  {/* Success checkmark overlay */}
                  <AnimatePresence>
                    <motion.div
                      className="absolute inset-0 bg-green-500 flex items-center justify-center text-white text-xl"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{
                        opacity: [0, 1, 1, 0],
                        scale: [0, 1.2, 1, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        times: [0, 0.3, 0.7, 1],
                        ease: "easeInOut",
                      }}
                    >
                      ✓
                    </motion.div>
                  </AnimatePresence>
                </motion.div>

                <div className="text-center">
                  <motion.div
                    className="text-sm font-bold"
                    animate={{
                      color: ["#005060", "#10B981", "#005060"],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    AED 15.0 Processed
                  </motion.div>
                  <p className="text-xs text-gray-500">
                    Secure payment gateway
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Parking Timer */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Parking Timer
              </h3>
              <div className="flex-1 flex flex-col justify-center items-center space-y-4">
                <div className="relative w-20 h-20">
                  <svg
                    className="w-20 h-20 transform -rotate-90"
                    viewBox="0 0 80 80"
                  >
                    <circle
                      cx="40"
                      cy="40"
                      r="35"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                      className="text-gray-200"
                    />
                    <motion.circle
                      cx="40"
                      cy="40"
                      r="35"
                      stroke="#00DAB2"
                      strokeWidth="4"
                      fill="none"
                      strokeLinecap="round"
                      animate={{
                        strokeDasharray: "220",
                        strokeDashoffset: [220, 55, 220],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <motion.span
                      className="text-lg font-bold text-primary-400"
                      animate={{
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      2:45
                    </motion.span>
                    <span className="text-xs text-gray-500">left</span>
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-sm font-bold text-secondary-400">
                    Active Session
                  </div>
                  <p className="text-xs text-gray-500">Real-time countdown</p>
                </div>
              </div>
            </motion.div>

            {/* Vehicle Animation */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Vehicle Entry
              </h3>
              <div className="flex-1 flex flex-col justify-center items-center space-y-4">
                <div className="relative w-24 h-16 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden border-2 border-primary-400">
                  {/* Parking space */}
                  <div className="absolute inset-2 border-2 border-dashed border-gray-300 rounded"></div>

                  {/* Moving car */}
                  <motion.div
                    className="absolute top-1/2 transform -translate-y-1/2 text-xl"
                    animate={{
                      x: [-40, 8, -40],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    🚗
                  </motion.div>

                  {/* Entry sensor beam */}
                  <motion.div
                    className="absolute left-0 top-0 bottom-0 w-1 bg-secondary-400"
                    animate={{
                      opacity: [0.3, 1, 0.3],
                      scaleY: [0.8, 1, 0.8],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </div>

                <div className="text-center">
                  <motion.div
                    className="text-sm font-bold text-secondary-400"
                    animate={{
                      opacity: [1, 0.6, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    Vehicle Entering
                  </motion.div>
                  <p className="text-xs text-gray-500">Automated detection</p>
                </div>
              </div>
            </motion.div>

            {/* Parking Confirmation */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.4 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Booking Success
              </h3>
              <div className="flex-1 flex flex-col justify-center items-center space-y-4">
                <motion.div
                  className="relative w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center"
                  animate={{
                    scale: [1, 1.1, 1],
                    backgroundColor: ["#DCFCE7", "#BBF7D0", "#DCFCE7"],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <motion.div
                    className="text-3xl text-green-600"
                    animate={{
                      scale: [1, 1.2, 1],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    ✓
                  </motion.div>

                  {/* Success rings */}
                  {[1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="absolute inset-0 border-2 border-green-400 rounded-full"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.8, 0, 0.8],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.3,
                        ease: "easeOut",
                      }}
                    />
                  ))}
                </motion.div>

                <div className="text-center">
                  <div className="text-sm font-bold text-green-600">
                    Booking Confirmed
                  </div>
                  <p className="text-xs text-gray-500">
                    SMS sent to +971-XXX-XXXX
                  </p>
                </div>
              </div>
            </motion.div>

            {/* QR Code Scanner */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.5 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                QR Scanner
              </h3>
              <div className="flex-1 flex flex-col justify-center items-center space-y-4">
                <div className="relative w-20 h-20">
                  {/* QR Code grid */}
                  <div className="grid grid-cols-8 gap-0.5 w-full h-full">
                    {[...Array(64)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="bg-gray-800 dark:bg-white rounded-sm"
                        animate={{
                          opacity:
                            Math.random() > 0.5 ? [1, 0.3, 1] : [0.3, 1, 0.3],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: Math.random() * 2,
                          ease: "easeInOut",
                        }}
                      />
                    ))}
                  </div>

                  {/* Scanning lines */}
                  <motion.div
                    className="absolute inset-0 border-2 border-secondary-400 rounded-lg"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  {/* Corner brackets */}
                  {[0, 1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      className="absolute w-4 h-4 border-2 border-secondary-400"
                      style={{
                        top: i < 2 ? "-2px" : "calc(100% - 14px)",
                        left: i % 2 === 0 ? "-2px" : "calc(100% - 14px)",
                        borderRight: i % 2 === 0 ? "none" : "2px solid #00DAB2",
                        borderLeft: i % 2 === 1 ? "none" : "2px solid #00DAB2",
                        borderBottom: i < 2 ? "none" : "2px solid #00DAB2",
                        borderTop: i >= 2 ? "none" : "2px solid #00DAB2",
                      }}
                      animate={{
                        opacity: [0.6, 1, 0.6],
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        delay: i * 0.2,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </div>

                <div className="text-center">
                  <motion.div
                    className="text-sm font-bold text-secondary-400"
                    animate={{
                      opacity: [1, 0.7, 1],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    Scanning QR Code
                  </motion.div>
                  <p className="text-xs text-gray-500">Hold steady to scan</p>
                </div>
              </div>
            </motion.div>

            {/* Premium Checkboxes */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.6 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Smart Preferences
              </h3>
              <div className="flex-1 flex flex-col justify-center space-y-3">
                {/* Notification Checkbox */}
                <div className="flex items-center space-x-3">
                  <motion.button
                    className="relative w-5 h-5 rounded border-2 focus:outline-none overflow-hidden"
                    animate={{
                      backgroundColor: checkboxStates.notification
                        ? "#005060"
                        : "#FFFFFF",
                      borderColor: checkboxStates.notification
                        ? "#005060"
                        : "#D1D5DB",
                      scale: checkboxStates.notification ? [1, 1.1, 1] : 1,
                    }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() =>
                      setCheckboxStates((prev) => ({
                        ...prev,
                        notification: !prev.notification,
                      }))
                    }
                  >
                    <AnimatePresence>
                      {checkboxStates.notification && (
                        <motion.div
                          className="absolute inset-0 flex items-center justify-center"
                          initial={{ opacity: 0, scale: 0, rotate: -90 }}
                          animate={{ opacity: 1, scale: 1, rotate: 0 }}
                          exit={{ opacity: 0, scale: 0, rotate: 90 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                        >
                          <Check
                            size={12}
                            className="text-white"
                            strokeWidth={3}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    Push Notifications
                  </span>
                </div>

                {/* Auto-Lock Checkbox */}
                <div className="flex items-center space-x-3">
                  <motion.button
                    className="relative w-5 h-5 rounded border-2 focus:outline-none overflow-hidden"
                    animate={{
                      backgroundColor: checkboxStates.autoLock
                        ? "#005060"
                        : "#FFFFFF",
                      borderColor: checkboxStates.autoLock
                        ? "#005060"
                        : "#D1D5DB",
                      scale: checkboxStates.autoLock ? [1, 1.1, 1] : 1,
                    }}
                    transition={{
                      duration: 0.3,
                      ease: "easeInOut",
                      delay: 0.1,
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() =>
                      setCheckboxStates((prev) => ({
                        ...prev,
                        autoLock: !prev.autoLock,
                      }))
                    }
                  >
                    <AnimatePresence>
                      {checkboxStates.autoLock && (
                        <motion.div
                          className="absolute inset-0 flex items-center justify-center"
                          initial={{ opacity: 0, scale: 0, rotate: -90 }}
                          animate={{ opacity: 1, scale: 1, rotate: 0 }}
                          exit={{ opacity: 0, scale: 0, rotate: 90 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                        >
                          <Check
                            size={12}
                            className="text-white"
                            strokeWidth={3}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    Auto-Lock Vehicle
                  </span>
                </div>

                {/* Reminder Checkbox */}
                <div className="flex items-center space-x-3">
                  <motion.button
                    className="relative w-5 h-5 rounded border-2 focus:outline-none overflow-hidden"
                    animate={{
                      backgroundColor: checkboxStates.reminder
                        ? "#005060"
                        : "#FFFFFF",
                      borderColor: checkboxStates.reminder
                        ? "#005060"
                        : "#D1D5DB",
                      scale: checkboxStates.reminder ? [1, 1.1, 1] : 1,
                    }}
                    transition={{
                      duration: 0.3,
                      ease: "easeInOut",
                      delay: 0.2,
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() =>
                      setCheckboxStates((prev) => ({
                        ...prev,
                        reminder: !prev.reminder,
                      }))
                    }
                  >
                    <AnimatePresence>
                      {checkboxStates.reminder && (
                        <motion.div
                          className="absolute inset-0 flex items-center justify-center"
                          initial={{ opacity: 0, scale: 0, rotate: -90 }}
                          animate={{ opacity: 1, scale: 1, rotate: 0 }}
                          exit={{ opacity: 0, scale: 0, rotate: 90 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                        >
                          <Check
                            size={12}
                            className="text-white"
                            strokeWidth={3}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    Time Reminders
                  </span>
                </div>

                <p className="text-xs text-gray-500 text-center mt-2">
                  Auto-cycles every 4 seconds
                </p>
              </div>
            </motion.div>

            {/* Interactive Tab Bar */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.7 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Smart Tab Navigation
              </h3>
              <div className="flex-1 flex flex-col justify-center space-y-4">
                {/* Tab Bar */}
                <div className="relative bg-gray-100 dark:bg-gray-700 rounded-full p-1 flex">
                  {/* Animated Background */}
                  <motion.div
                    className="absolute top-1 bottom-1 bg-primary-400 rounded-full shadow-lg"
                    animate={{
                      left: `${activeTab * 33.333}%`,
                      width: "33.333%",
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
                    }}
                  />

                  {/* Tab Buttons */}
                  {["Bookings", "History", "Settings"].map((tab, index) => (
                    <motion.button
                      key={index}
                      className="relative z-10 flex-1 py-2 px-3 text-xs font-medium rounded-full transition-colors duration-200"
                      animate={{
                        color: activeTab === index ? "#FFFFFF" : "#6B7280",
                      }}
                      whileHover={{
                        scale: 1.02,
                        color: activeTab === index ? "#FFFFFF" : "#374151",
                      }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveTab(index)}
                    >
                      {tab}
                    </motion.button>
                  ))}
                </div>

                {/* Tab Content */}
                <div className="relative h-16 bg-gray-50 dark:bg-gray-700 rounded-lg overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      className="absolute inset-0 flex items-center justify-center"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="text-center">
                        <motion.div
                          className="text-sm font-bold text-primary-400 mb-1"
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ duration: 0.5 }}
                        >
                          {activeTab === 0 && "My Bookings"}
                          {activeTab === 1 && "Parking History"}
                          {activeTab === 2 && "App Settings"}
                        </motion.div>
                        <p className="text-xs text-gray-500">
                          {activeTab === 0 && "3 active reservations"}
                          {activeTab === 1 && "24 completed sessions"}
                          {activeTab === 2 && "Notifications & preferences"}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <p className="text-xs text-gray-500 text-center">
                  Auto-cycles every 3.5 seconds
                </p>
              </div>
            </motion.div>

            {/* Multi-Tab Groups */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.8 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Grouped Tabs
              </h3>
              <div className="flex-1 flex flex-col justify-center space-y-3">
                {/* First Tab Group */}
                <div className="relative">
                  <div className="flex bg-gray-100 dark:bg-gray-700 rounded-full p-0.5">
                    <motion.div
                      className="absolute top-0.5 bottom-0.5 bg-primary-400 rounded-full shadow-sm"
                      animate={{
                        left: `${tabGroupStates.group1 * 33.333}%`,
                        width: "33.333%",
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                    {["Zones", "Rates", "Time"].map((label, index) => (
                      <motion.button
                        key={index}
                        className="relative z-10 flex-1 py-1.5 px-2 text-xs font-medium rounded-full"
                        animate={{
                          color:
                            tabGroupStates.group1 === index
                              ? "#FFFFFF"
                              : "#6B7280",
                        }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() =>
                          setTabGroupStates((prev) => ({
                            ...prev,
                            group1: index,
                          }))
                        }
                      >
                        {label}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Second Tab Group */}
                <div className="relative">
                  <div className="flex bg-gray-100 dark:bg-gray-700 rounded-full p-0.5">
                    <motion.div
                      className="absolute top-0.5 bottom-0.5 bg-primary-400 rounded-full shadow-sm"
                      animate={{
                        left: `${tabGroupStates.group2 * 33.333}%`,
                        width: "33.333%",
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                        delay: 0.1,
                      }}
                    />
                    {["Daily", "Monthly", "Yearly"].map((label, index) => (
                      <motion.button
                        key={index}
                        className="relative z-10 flex-1 py-1.5 px-2 text-xs font-medium rounded-full"
                        animate={{
                          color:
                            tabGroupStates.group2 === index
                              ? "#FFFFFF"
                              : "#6B7280",
                        }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() =>
                          setTabGroupStates((prev) => ({
                            ...prev,
                            group2: index,
                          }))
                        }
                      >
                        {label}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <p className="text-xs text-gray-500 text-center">
                  Independent group cycling
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* INTERACTIVE ELEMENTS Section */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
            Interactive Elements
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Counter Animation */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700 h-64 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3 }}
              whileHover={{
                y: -3,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.2)",
              }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Counter Animation
              </h3>
              <div className="text-center flex-1 flex flex-col justify-center">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 mb-4 border border-gray-100 dark:border-gray-600">
                  <motion.div
                    className="text-4xl font-black text-primary-400 mb-1"
                    key={counter}
                    animate={{
                      scale: [1, 1.2, 1],
                      y: [0, -5, 0],
                    }}
                    transition={{
                      duration: 0.5,
                      ease: [0.68, -0.55, 0.265, 1.55],
                    }}
                  >
                    {counter}
                  </motion.div>
                  <div className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                    Current Value
                  </div>
                </div>

                {/* Counter Controls */}
                <div className="flex items-center justify-center space-x-2">
                  <motion.button
                    className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300 flex items-center justify-center font-bold text-lg"
                    whileHover={{
                      scale: 1.1,
                      backgroundColor: "#EF4444",
                      color: "#FFFFFF",
                    }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setCounter((prev) => Math.max(0, prev - 1))}
                    transition={{ duration: 0.2 }}
                  >
                    -
                  </motion.button>

                  <motion.button
                    className="px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300 text-xs font-bold"
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: "#6B7280",
                      color: "#FFFFFF",
                    }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCounter(0)}
                    transition={{ duration: 0.2 }}
                  >
                    Reset
                  </motion.button>

                  <motion.button
                    className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300 flex items-center justify-center font-bold text-lg"
                    whileHover={{
                      scale: 1.1,
                      backgroundColor: "#10B981",
                      color: "#FFFFFF",
                    }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setCounter((prev) => prev + 1)}
                    transition={{ duration: 0.2 }}
                  >
                    +
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Expandable Card */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-56 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Expandable Card
              </h3>
              <div className="text-center flex-1 flex flex-col">
                <motion.button
                  className="px-6 py-3 bg-primary-400 text-white rounded-full font-bold text-sm shadow-sm flex items-center space-x-2 mx-auto"
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)",
                  }}
                  whileTap={{
                    scale: 0.98,
                    boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)",
                  }}
                >
                  <span>{isExpanded ? "Collapse" : "Expand"}</span>
                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown size={18} />
                  </motion.div>
                </motion.button>
                <div className="flex-1 flex items-center justify-center mt-4">
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.3 }}
                        className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg max-w-full"
                      >
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          Content revealed with smooth scaling animation!
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            {/* Pulse Animation */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Pulse Effect
              </h3>
              <div className="flex justify-center flex-1 items-center">
                <motion.button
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
                </motion.button>
              </div>
            </motion.div>

            {/* Notification Demo */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-64 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Notification Design
              </h3>
              <div className="flex-1 flex items-center justify-center">
                {/* Static Notification Demo */}
                <motion.div
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden max-w-xs w-full"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  {/* Header with icon and close button */}
                  <div className="flex items-center justify-between p-3 pb-1">
                    <div className="flex items-center space-x-2">
                      <motion.div
                        animate={{
                          scale: [1, 1.15, 1],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M5.37142 3.58668C6.59404 2.35921 8.25168 1.66872 9.98072 1.66666C11.7098 1.66872 13.3674 2.35921 14.59 3.58668C15.8126 4.81416 16.5004 6.47837 16.5025 8.21428C16.5025 13.6232 10.5736 18.0485 10.3212 18.2258C10.2213 18.2958 10.1025 18.3333 9.98072 18.3333C9.85895 18.3333 9.74011 18.2958 9.64028 18.2258C9.38784 18.0485 3.45898 13.8167 3.45898 8.21428C3.46104 6.47837 4.1488 4.81416 5.37142 3.58668Z"
                            fill="#3ABA71"
                          />
                          <rect
                            x="4.16602"
                            y="2.5"
                            width="11.6667"
                            height="11.6667"
                            rx="5.83333"
                            fill="white"
                          />
                          <path
                            d="M8.55921 12.5H7.08398V4.16669H10.0344C12.0164 4.16669 12.8948 5.42795 12.8948 6.93696C12.8948 8.44597 12.0164 9.71849 10.0344 9.71849H8.55921V12.5ZM8.55921 8.29957H10.0344C11.0142 8.29957 11.4308 7.69146 11.4308 6.94822C11.4308 6.20498 11.0142 5.58561 10.0344 5.58561H8.55921V8.29957Z"
                            fill="black"
                          />
                        </svg>
                      </motion.div>
                      <div>
                        <h3 className="text-xs font-semibold text-gray-900 dark:text-white">
                          Parking Alert
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Zone A - Level 2
                        </p>
                      </div>
                    </div>
                    <motion.button
                      className="w-4 h-4 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <X size={8} />
                    </motion.button>
                  </div>

                  {/* Content */}
                  <div className="px-3 pb-3">
                    <p className="text-xs text-gray-700 dark:text-gray-300 mb-2">
                      Please select a parking zone to schedule vehicle parking.
                    </p>

                    {/* Action buttons */}
                    <div className="flex space-x-1">
                      <motion.button
                        className="flex-1 px-2 py-1 bg-primary-400 text-white text-xs font-bold rounded"
                        whileHover={{ scale: 1.02, backgroundColor: "#004A5C" }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Select Zone
                      </motion.button>
                      <motion.button
                        className="px-2 py-1 text-gray-500 dark:text-gray-400 text-xs font-bold rounded border border-gray-200 dark:border-gray-600"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Dismiss
                      </motion.button>
                    </div>
                  </div>

                  {/* Progress indicator */}
                  <motion.div
                    className="h-1 bg-secondary-400"
                    animate={{ width: ["100%", "0%", "100%"] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* Toggle Switch Demo */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Toggle Switch
              </h3>
              <div className="flex-1 flex flex-col justify-center space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Settings size={20} className="text-gray-500" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Auto-Lock Vehicle
                    </span>
                  </div>
                  <motion.button
                    className="relative w-14 h-7 rounded-full focus:outline-none shadow-sm"
                    animate={{
                      backgroundColor: toggleState ? "#005060" : "#E5E7EB",
                    }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    onClick={() => setToggleState(!toggleState)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <motion.div
                      className="absolute top-0.5 w-6 h-6 bg-white rounded-full shadow-lg flex items-center justify-center"
                      animate={{
                        x: toggleState ? 28 : 2,
                        backgroundColor: toggleState ? "#FFFFFF" : "#FFFFFF",
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 25,
                        duration: 0.4,
                      }}
                    >
                      <AnimatePresence>
                        {toggleState && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0 }}
                            transition={{ duration: 0.2, delay: 0.1 }}
                          >
                            <Check
                              size={14}
                              className="text-primary-400"
                              strokeWidth={3}
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>

                    {/* Background glow effect when active */}
                    <motion.div
                      className="absolute inset-0 rounded-full"
                      animate={{
                        boxShadow: toggleState
                          ? "0 0 0 3px rgba(0, 80, 96, 0.2)"
                          : "0 0 0 0px rgba(0, 80, 96, 0)",
                      }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>
                </div>
                <p className="text-xs text-gray-500 text-center">
                  Status: {toggleState ? "Enabled" : "Enabled"}
                </p>
              </div>
            </motion.div>

            {/* Progress Slider Demo */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Progress Slider
              </h3>
              <div className="flex-1 flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Parking Duration
                    </span>
                    <span className="text-sm font-bold text-primary-400">
                      {sliderValue}%
                    </span>
                  </div>
                  <div className="relative w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-primary-400 rounded-full"
                      initial={{ width: "0%" }}
                      animate={{ width: `${sliderValue}%` }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                    <motion.div
                      className="absolute top-0 w-6 h-2 bg-secondary-400/50 rounded-full"
                      animate={{
                        x: `${(sliderValue / 100) * 90}%`,
                        opacity: sliderValue > 0 ? [0.5, 1, 0.5] : 0,
                      }}
                      transition={{
                        x: { duration: 0.3 },
                        opacity: { duration: 1, repeat: Infinity },
                      }}
                    />
                  </div>
                </div>
                <p className="text-xs text-gray-500 text-center">
                  Auto-sweeping every 7 seconds
                </p>
              </div>
            </motion.div>

            {/* Floating Action Button Demo */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.7 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Floating Action
              </h3>
              <div className="flex-1 flex justify-center items-center">
                <motion.button
                  className="w-16 h-16 bg-secondary-400 text-white rounded-full shadow-lg relative"
                  animate={{
                    y: isFloating ? [-5, 5, -5] : [0, -3, 0],
                    scale: isFloating ? [1, 1.05, 1] : [1, 1.02, 1],
                  }}
                  transition={{
                    y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                    scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                  }}
                  whileHover={{
                    scale: 1.1,
                    boxShadow: "0 15px 35px rgba(0, 218, 178, 0.4)",
                  }}
                  whileTap={{ scale: 0.9 }}
                >
                  <motion.div
                    animate={{
                      rotate: isFloating ? [0, 180, 360] : [0, 90, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Zap size={28} className="mx-auto" />
                  </motion.div>
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-secondary-300"
                    animate={{
                      scale: [1, 1.4, 1],
                      opacity: [1, 0, 1],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.button>
              </div>
            </motion.div>

            {/* Parking Duration Slider */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 1.0 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Duration
              </h3>
              <div className="flex-1 flex flex-col justify-center items-center space-y-4">
                <div className="w-full px-2">
                  <input
                    type="range"
                    min="0.5"
                    max="8"
                    step="0.5"
                    value={parkingDuration}
                    onChange={(e) =>
                      setParkingDuration(parseFloat(e.target.value))
                    }
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #005060 0%, #005060 ${((parkingDuration - 0.5) / 7.5) * 100}%, #E5E7EB ${((parkingDuration - 0.5) / 7.5) * 100}%, #E5E7EB 100%)`,
                    }}
                  />
                </div>
                <motion.div
                  key={parkingDuration}
                  className="text-center"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-2xl font-bold text-primary-400">
                    {parkingDuration}h
                  </div>
                  <div className="text-xs text-gray-500">
                    AED {(parkingDuration * 5).toFixed(1)}
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Theme Toggle Switch */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 1.1 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Theme Toggle
              </h3>
              <div className="flex-1 flex flex-col justify-center items-center space-y-4">
                <motion.div
                  className="relative w-20 h-20 rounded-full overflow-hidden border-2"
                  animate={{
                    backgroundColor:
                      themeMode === "light"
                        ? "#FEF3C7"
                        : themeMode === "auto"
                          ? "#E0E7FF"
                          : "#1F2937",
                    borderColor:
                      themeMode === "light"
                        ? "#F59E0B"
                        : themeMode === "auto"
                          ? "#6366F1"
                          : "#374151",
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <AnimatePresence mode="wait">
                    {themeMode === "light" && (
                      <motion.div
                        key="light"
                        initial={{ opacity: 0, scale: 0.8, rotate: -90 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.8, rotate: 90 }}
                        className="absolute inset-0 flex items-center justify-center"
                        transition={{ duration: 0.5 }}
                      >
                        <motion.div
                          className="text-yellow-500 text-3xl"
                          animate={{
                            rotate: [0, 360],
                            scale: [1, 1.1, 1],
                          }}
                          transition={{
                            rotate: {
                              duration: 8,
                              repeat: Infinity,
                              ease: "linear",
                            },
                            scale: { duration: 2, repeat: Infinity },
                          }}
                        >
                          ☀️
                        </motion.div>
                        {/* Sun rays */}
                        {[...Array(8)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute w-1 h-3 bg-yellow-400 rounded-full"
                            style={{
                              transformOrigin: "center 40px",
                              transform: `rotate(${i * 45}deg)`,
                            }}
                            animate={{
                              scale: [1, 1.2, 1],
                              opacity: [0.6, 1, 0.6],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: i * 0.1,
                            }}
                          />
                        ))}
                      </motion.div>
                    )}
                    {themeMode === "auto" && (
                      <motion.div
                        key="auto"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute inset-0 flex items-center justify-center"
                        transition={{ duration: 0.5 }}
                      >
                        <motion.div
                          className="relative"
                          animate={{
                            rotate: [0, 5, -5, 0],
                          }}
                          transition={{ duration: 3, repeat: Infinity }}
                        >
                          <div className="text-2xl">⚙️</div>
                          <motion.div
                            className="absolute -top-1 -right-1 w-3 h-3 bg-indigo-500 rounded-full"
                            animate={{
                              scale: [1, 1.3, 1],
                              opacity: [1, 0.7, 1],
                            }}
                            transition={{
                              duration: 1.5,
                              repeat: Infinity,
                            }}
                          />
                        </motion.div>
                      </motion.div>
                    )}
                    {themeMode === "dark" && (
                      <motion.div
                        key="dark"
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: -20 }}
                        className="absolute inset-0 flex items-center justify-center"
                        transition={{ duration: 0.5 }}
                      >
                        <motion.div
                          className="text-blue-300 text-3xl relative"
                          animate={{
                            rotate: [0, -2, 2, 0],
                          }}
                          transition={{ duration: 4, repeat: Infinity }}
                        >
                          🌙
                        </motion.div>
                        {/* Stars */}
                        {[...Array(5)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute text-yellow-300 text-xs"
                            style={{
                              left: `${20 + i * 15}%`,
                              top: `${15 + (i % 2) * 20}%`,
                            }}
                            animate={{
                              opacity: [0.3, 1, 0.3],
                              scale: [0.8, 1.2, 0.8],
                            }}
                            transition={{
                              duration: 2 + i * 0.5,
                              repeat: Infinity,
                              delay: i * 0.3,
                            }}
                          >
                            ✦
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                <div className="text-center">
                  <motion.div
                    key={themeMode}
                    className="text-sm font-bold capitalize"
                    animate={{
                      color:
                        themeMode === "light"
                          ? "#D97706"
                          : themeMode === "auto"
                            ? "#6366F1"
                            : "#60A5FA",
                      scale: [1, 1.1, 1],
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {themeMode === "light"
                      ? "Light Mode"
                      : themeMode === "auto"
                        ? "Auto Mode"
                        : "Dark Mode"}
                  </motion.div>
                  <motion.p
                    className="text-xs text-gray-500"
                    key={`theme-${themeMode}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                  >
                    {themeMode === "light"
                      ? "Always bright"
                      : themeMode === "auto"
                        ? "System preference"
                        : "Easy on eyes"}
                  </motion.p>
                </div>
              </div>
            </motion.div>

            {/* Toast Notification Demo */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 1.2 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Toast Notifications
              </h3>
              <div className="flex-1 flex flex-col justify-center items-center">
                <motion.div
                  key={toastType}
                  className={`w-full max-w-xs rounded-lg shadow-lg border overflow-hidden ${
                    toastType === "success"
                      ? "bg-green-50 border-green-200"
                      : toastType === "warning"
                        ? "bg-yellow-50 border-yellow-200"
                        : "bg-red-50 border-red-200"
                  }`}
                  initial={{ opacity: 0, scale: 0.8, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 25,
                    duration: 0.5,
                  }}
                >
                  {/* Mini toast header */}
                  <div className="flex items-center justify-between p-3">
                    <div className="flex items-center space-x-2">
                      <motion.div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-white font-bold text-xs ${
                          toastType === "success"
                            ? "bg-green-500"
                            : toastType === "warning"
                              ? "bg-yellow-500"
                              : "bg-red-500"
                        }`}
                        animate={{
                          scale: [1, 1.1, 1],
                          rotate:
                            toastType === "error" ? [0, -3, 3, 0] : [0, 0, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        {toastType === "success"
                          ? "✓"
                          : toastType === "warning"
                            ? "⚠"
                            : "✕"}
                      </motion.div>
                      <div>
                        <motion.div
                          className={`text-xs font-bold ${
                            toastType === "success"
                              ? "text-green-800"
                              : toastType === "warning"
                                ? "text-yellow-800"
                                : "text-red-800"
                          }`}
                          key={`mini-title-${toastType}`}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3, delay: 0.1 }}
                        >
                          {toastType === "success"
                            ? "Parking Confirmed"
                            : toastType === "warning"
                              ? "Time Expiring"
                              : "Payment Failed"}
                        </motion.div>
                        <motion.div
                          className={`text-xs ${
                            toastType === "success"
                              ? "text-green-600"
                              : toastType === "warning"
                                ? "text-yellow-600"
                                : "text-red-600"
                          }`}
                          key={`mini-subtitle-${toastType}`}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3, delay: 0.2 }}
                        >
                          {toastType === "success"
                            ? "Zone A-2"
                            : toastType === "warning"
                              ? "5 min left"
                              : "Try again"}
                        </motion.div>
                      </div>
                    </div>
                    <motion.div
                      className={`w-4 h-4 rounded-full flex items-center justify-center text-xs ${
                        toastType === "success"
                          ? "bg-green-100 text-green-600"
                          : toastType === "warning"
                            ? "bg-yellow-100 text-yellow-600"
                            : "bg-red-100 text-red-600"
                      }`}
                      whileHover={{ scale: 1.1 }}
                    >
                      ✕
                    </motion.div>
                  </div>

                  {/* Mini progress bar */}
                  <motion.div
                    className={`h-1 ${
                      toastType === "success"
                        ? "bg-green-400"
                        : toastType === "warning"
                          ? "bg-yellow-400"
                          : "bg-red-400"
                    }`}
                    initial={{ width: "100%" }}
                    animate={{ width: "30%" }}
                    transition={{ duration: 3, ease: "linear" }}
                  />
                </motion.div>

                <p className="text-xs text-gray-500 text-center mt-3">
                  Auto-cycles every 6 seconds
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* SWIPE BUTTONS Section */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
            Interactive Swipe Buttons
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Confirm Parking Swipe Button */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700 h-64 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3 }}
              whileHover={{
                y: -3,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.2)",
              }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Confirm Parking
              </h3>
              <div className="flex-1 flex flex-col justify-center">
                <div className="relative w-full h-12 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  {/* Background Track */}
                  <motion.div
                    className="absolute inset-0 bg-primary-400 rounded-full"
                    initial={{ opacity: 0 }}
                    animate={{
                      opacity: swipeStates.confirm.isActive ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Slider Handle */}
                  <motion.div
                    className="absolute top-1 left-1 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center"
                    animate={{
                      left: swipeStates.confirm.isActive
                        ? `calc(${swipeStates.confirm.progress}% - 0.25rem)`
                        : "0.25rem",
                      backgroundColor:
                        swipeStates.confirm.status === "success"
                          ? "#10B981"
                          : "#FFFFFF",
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      damping: 20,
                      mass: 0.8,
                    }}
                  >
                    <AnimatePresence mode="wait">
                      {swipeStates.confirm.status === "loading" && (
                        <motion.div
                          key="loading"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                        >
                          <Loader2
                            size={16}
                            className="text-primary-400 animate-spin"
                          />
                        </motion.div>
                      )}
                      {swipeStates.confirm.status === "success" && (
                        <motion.div
                          key="success"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                        >
                          <Check size={16} className="text-white" />
                        </motion.div>
                      )}
                      {swipeStates.confirm.status === "idle" && (
                        <motion.div
                          key="idle"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="flex"
                        >
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 12 12"
                            fill="none"
                            className="text-primary-400"
                          >
                            <path
                              d="M4 2L8 6L4 10"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Text */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center text-sm font-medium"
                    animate={{
                      color:
                        swipeStates.confirm.isActive &&
                        swipeStates.confirm.progress > 30
                          ? "#FFFFFF"
                          : "#6B7280",
                    }}
                  >
                    {swipeStates.confirm.status === "success"
                      ? "Parking Confirmed!"
                      : swipeStates.confirm.status === "loading"
                        ? "Processing..."
                        : "Swipe to confirm"}
                  </motion.div>
                </div>

                <p className="text-xs text-gray-500 text-center mt-4">
                  Auto-cycles every 10 seconds
                </p>
              </div>
            </motion.div>

            {/* Cancel Booking Swipe Button */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700 h-64 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.1 }}
              whileHover={{
                y: -3,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.2)",
              }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Cancel Booking
              </h3>
              <div className="flex-1 flex flex-col justify-center">
                <div className="relative w-full h-12 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  {/* Background Track */}
                  <motion.div
                    className="absolute inset-0 bg-red-500 rounded-full"
                    initial={{ opacity: 0 }}
                    animate={{
                      opacity: swipeStates.cancel.isActive ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Slider Handle */}
                  <motion.div
                    className="absolute top-1 left-1 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center"
                    animate={{
                      left: swipeStates.cancel.isActive
                        ? `calc(${swipeStates.cancel.progress}% - 0.25rem)`
                        : "0.25rem",
                      backgroundColor:
                        swipeStates.cancel.status === "success"
                          ? "#EF4444"
                          : "#FFFFFF",
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      damping: 20,
                      mass: 0.8,
                    }}
                  >
                    <AnimatePresence mode="wait">
                      {swipeStates.cancel.status === "loading" && (
                        <motion.div
                          key="loading"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                        >
                          <Loader2
                            size={16}
                            className="text-red-400 animate-spin"
                          />
                        </motion.div>
                      )}
                      {swipeStates.cancel.status === "success" && (
                        <motion.div
                          key="success"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                        >
                          <X size={16} className="text-white" />
                        </motion.div>
                      )}
                      {swipeStates.cancel.status === "idle" && (
                        <motion.div
                          key="idle"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="flex"
                        >
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 12 12"
                            fill="none"
                            className="text-red-400"
                          >
                            <path
                              d="M4 2L8 6L4 10"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Text */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center text-sm font-medium"
                    animate={{
                      color:
                        swipeStates.cancel.isActive &&
                        swipeStates.cancel.progress > 30
                          ? "#FFFFFF"
                          : "#6B7280",
                    }}
                  >
                    {swipeStates.cancel.status === "success"
                      ? "Booking Cancelled!"
                      : swipeStates.cancel.status === "loading"
                        ? "Cancelling..."
                        : "Swipe to cancel"}
                  </motion.div>
                </div>

                <p className="text-xs text-gray-500 text-center mt-4">
                  Red theme for destructive actions
                </p>
              </div>
            </motion.div>

            {/* Extend Time Swipe Button */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700 h-64 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.2 }}
              whileHover={{
                y: -3,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.2)",
              }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Extend Time
              </h3>
              <div className="flex-1 flex flex-col justify-center">
                <div className="relative w-full h-12 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  {/* Background Track */}
                  <motion.div
                    className="absolute inset-0 bg-secondary-400 rounded-full"
                    initial={{ opacity: 0 }}
                    animate={{
                      opacity: swipeStates.extend.isActive ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Slider Handle */}
                  <motion.div
                    className="absolute top-1 left-1 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center"
                    animate={{
                      left: swipeStates.extend.isActive
                        ? `calc(${swipeStates.extend.progress}% - 0.25rem)`
                        : "0.25rem",
                      backgroundColor:
                        swipeStates.extend.status === "success"
                          ? "#00DAB2"
                          : "#FFFFFF",
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      damping: 20,
                      mass: 0.8,
                    }}
                  >
                    <AnimatePresence mode="wait">
                      {swipeStates.extend.status === "loading" && (
                        <motion.div
                          key="loading"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                        >
                          <Loader2
                            size={16}
                            className="text-secondary-400 animate-spin"
                          />
                        </motion.div>
                      )}
                      {swipeStates.extend.status === "success" && (
                        <motion.div
                          key="success"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                        >
                          <Timer size={16} className="text-white" />
                        </motion.div>
                      )}
                      {swipeStates.extend.status === "idle" && (
                        <motion.div
                          key="idle"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="flex"
                        >
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 12 12"
                            fill="none"
                            className="text-secondary-400"
                          >
                            <path
                              d="M4 2L8 6L4 10"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Text */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center text-sm font-medium"
                    animate={{
                      color:
                        swipeStates.extend.isActive &&
                        swipeStates.extend.progress > 30
                          ? "#FFFFFF"
                          : "#6B7280",
                    }}
                  >
                    {swipeStates.extend.status === "success"
                      ? "Time Extended!"
                      : swipeStates.extend.status === "loading"
                        ? "Extending..."
                        : "Swipe to extend"}
                  </motion.div>
                </div>

                <p className="text-xs text-gray-500 text-center mt-4">
                  Secondary brand color theme
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* PARKING FINES Section */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
            Parking Fine Animations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Fine Notice Animation */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700 h-64 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3 }}
              whileHover={{
                y: -3,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.2)",
              }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Fine Notice
              </h3>
              <div className="flex-1 flex flex-col justify-center items-center space-y-4">
                {/* Fine Amount Display */}
                <motion.div
                  className="text-center"
                  key={`fine-${fineStates.fineAmount}-${fineStates.violationType}`}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, type: "spring" }}
                >
                  <motion.div
                    className={`text-3xl font-bold mb-2 ${
                      fineStates.fineStatus === "paid"
                        ? "text-green-500"
                        : fineStates.fineStatus === "overdue"
                          ? "text-red-500"
                          : fineStates.fineStatus === "disputed"
                            ? "text-yellow-500"
                            : "text-orange-500"
                    }`}
                    animate={{
                      scale:
                        fineStates.fineStatus === "overdue" ? [1, 1.1, 1] : 1,
                      color:
                        fineStates.fineStatus === "paid"
                          ? "#10B981"
                          : fineStates.fineStatus === "overdue"
                            ? "#EF4444"
                            : fineStates.fineStatus === "disputed"
                              ? "#F59E0B"
                              : "#F97316",
                    }}
                    transition={{
                      scale: { duration: 2, repeat: Infinity },
                      color: { duration: 0.3 },
                    }}
                  >
                    AED {fineStates.fineAmount}
                  </motion.div>

                  <motion.div
                    className="text-xs text-gray-600 dark:text-gray-400"
                    key={fineStates.violationType}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    {fineStates.violationType === "overtime"
                      ? "Overtime Parking"
                      : fineStates.violationType === "noPayment"
                        ? "No Payment"
                        : fineStates.violationType === "wrongZone"
                          ? "Wrong Zone"
                          : "Disabled Space Violation"}
                  </motion.div>
                </motion.div>

                {/* Status Badge */}
                <motion.div
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    fineStates.fineStatus === "paid"
                      ? "bg-green-100 text-green-700"
                      : fineStates.fineStatus === "overdue"
                        ? "bg-red-100 text-red-700"
                        : fineStates.fineStatus === "disputed"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-orange-100 text-orange-700"
                  }`}
                  key={fineStates.fineStatus}
                  initial={{ scale: 0, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 15,
                    delay: 0.3,
                  }}
                >
                  <div className="flex items-center space-x-1">
                    {fineStates.fineStatus === "paid" && <Check size={12} />}
                    {fineStates.fineStatus === "overdue" && (
                      <AlertTriangle size={12} />
                    )}
                    {fineStates.fineStatus === "disputed" && (
                      <Scale size={12} />
                    )}
                    {fineStates.fineStatus === "pending" && <Clock size={12} />}
                    <span>
                      {fineStates.fineStatus === "paid"
                        ? "PAID"
                        : fineStates.fineStatus === "overdue"
                          ? "OVERDUE"
                          : fineStates.fineStatus === "disputed"
                            ? "DISPUTED"
                            : "PENDING"}
                    </span>
                  </div>
                </motion.div>

                <p className="text-xs text-gray-500 text-center">
                  Auto-cycles violation types
                </p>
              </div>
            </motion.div>

            {/* Payment Progress Animation */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700 h-64 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.1 }}
              whileHover={{
                y: -3,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.2)",
              }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Payment Progress
              </h3>
              <div className="flex-1 flex flex-col justify-center space-y-4">
                {/* Payment Amount */}
                <div className="text-center">
                  <motion.div
                    className="text-2xl font-bold text-primary-400 mb-2"
                    animate={{
                      scale: fineStates.paymentProgress > 0 ? [1, 1.05, 1] : 1,
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    AED {fineStates.fineAmount}
                  </motion.div>
                  <div className="text-xs text-gray-500">Fine Payment</div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">Processing...</span>
                    <motion.span
                      className="font-bold text-primary-400"
                      animate={{
                        opacity:
                          fineStates.paymentProgress > 0 ? [0.5, 1, 0.5] : 1,
                      }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      {fineStates.paymentProgress}%
                    </motion.span>
                  </div>
                  <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-primary-400 rounded-full relative"
                      animate={{ width: `${fineStates.paymentProgress}%` }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                      {/* Progress pulse effect */}
                      <motion.div
                        className="absolute inset-0 bg-white opacity-20 rounded-full"
                        animate={{
                          scale:
                            fineStates.paymentProgress > 0 &&
                            fineStates.paymentProgress < 100
                              ? [1, 1.1, 1]
                              : 1,
                          opacity:
                            fineStates.paymentProgress > 0 &&
                            fineStates.paymentProgress < 100
                              ? [0.2, 0.4, 0.2]
                              : 0.2,
                        }}
                        transition={{
                          duration: 1,
                          repeat:
                            fineStates.paymentProgress > 0 &&
                            fineStates.paymentProgress < 100
                              ? Infinity
                              : 0,
                          ease: "easeInOut",
                        }}
                      />
                    </motion.div>
                  </div>
                </div>

                {/* Payment Status */}
                <motion.div
                  className="text-center"
                  animate={{
                    color:
                      fineStates.fineStatus === "paid" ? "#10B981" : "#6B7280",
                  }}
                >
                  <AnimatePresence mode="wait">
                    {fineStates.fineStatus === "paid" && (
                      <motion.div
                        key="paid"
                        initial={{ opacity: 0, scale: 0.8, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: -10 }}
                        className="flex items-center justify-center space-x-2"
                      >
                        <motion.div
                          animate={{ scale: [1, 1.2, 1], rotate: [0, 360] }}
                          transition={{ duration: 0.5 }}
                        >
                          <Check size={16} />
                        </motion.div>
                        <span className="text-sm font-bold">
                          Payment Complete
                        </span>
                      </motion.div>
                    )}
                    {fineStates.fineStatus !== "paid" && (
                      <motion.div
                        key="pending"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-xs text-gray-500"
                      >
                        Simulated payment processing
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            </motion.div>

            {/* Dispute Process Animation */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700 h-64 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.2 }}
              whileHover={{
                y: -3,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.2)",
              }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Dispute Process
              </h3>
              <div className="flex-1 flex flex-col justify-center space-y-4">
                {/* Dispute Steps */}
                <div className="space-y-3">
                  {[
                    { step: 1, label: "Submit Evidence" },
                    { step: 2, label: "Under Review" },
                    { step: 3, label: "Decision Pending" },
                  ].map((item, index) => (
                    <motion.div
                      key={item.step}
                      className="flex items-center space-x-3"
                      animate={{
                        opacity:
                          fineStates.isDisputing &&
                          fineStates.disputeStage >= item.step
                            ? 1
                            : 0.3,
                        scale:
                          fineStates.isDisputing &&
                          fineStates.disputeStage === item.step
                            ? [1, 1.05, 1]
                            : 1,
                      }}
                      transition={{
                        opacity: { duration: 0.3 },
                        scale: {
                          duration: 0.5,
                          repeat:
                            fineStates.disputeStage === item.step
                              ? Infinity
                              : 0,
                        },
                      }}
                    >
                      <motion.div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${
                          fineStates.isDisputing &&
                          fineStates.disputeStage >= item.step
                            ? "bg-yellow-400 text-white"
                            : "bg-gray-200 text-gray-500"
                        }`}
                        animate={{
                          backgroundColor:
                            fineStates.isDisputing &&
                            fineStates.disputeStage >= item.step
                              ? "#FBBF24"
                              : "#E5E7EB",
                          rotate:
                            fineStates.disputeStage === item.step
                              ? [0, 5, -5, 0]
                              : 0,
                        }}
                        transition={{
                          backgroundColor: { duration: 0.3 },
                          rotate: { duration: 2, repeat: Infinity },
                        }}
                      >
                        {item.step}
                      </motion.div>
                      <div className="flex-1">
                        <motion.div
                          className={`text-sm font-medium ${
                            fineStates.isDisputing &&
                            fineStates.disputeStage >= item.step
                              ? "text-yellow-600"
                              : "text-gray-500"
                          }`}
                          animate={{
                            color:
                              fineStates.isDisputing &&
                              fineStates.disputeStage >= item.step
                                ? "#D97706"
                                : "#6B7280",
                          }}
                        >
                          {item.label}
                        </motion.div>
                      </div>
                      <motion.div
                        className="text-gray-600"
                        animate={{
                          scale:
                            fineStates.disputeStage === item.step
                              ? [1, 1.2, 1]
                              : 1,
                          rotate:
                            fineStates.disputeStage === item.step
                              ? [0, 5, -5, 0]
                              : 0,
                        }}
                        transition={{
                          duration: 1,
                          repeat:
                            fineStates.disputeStage === item.step
                              ? Infinity
                              : 0,
                        }}
                      >
                        {item.step === 1 && <FileText size={18} />}
                        {item.step === 2 && <Search size={18} />}
                        {item.step === 3 && <Scale size={18} />}
                      </motion.div>
                    </motion.div>
                  ))}
                </div>

                <p className="text-xs text-gray-500 text-center">
                  Multi-stage dispute animation
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Dynamic Toast Notifications */}
        <AnimatePresence>
          {showNotification && (
            <motion.div
              key={toastType}
              className={`fixed top-4 right-4 rounded-2xl shadow-xl border overflow-hidden max-w-sm z-50 ${
                toastType === "success"
                  ? "bg-green-50 border-green-200"
                  : toastType === "warning"
                    ? "bg-yellow-50 border-yellow-200"
                    : "bg-red-50 border-red-200"
              }`}
              initial={{ opacity: 0, y: -50, x: 50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
              exit={{ opacity: 0, y: -50, x: 50, scale: 0.8 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 25,
                duration: 0.5,
              }}
            >
              {/* Header with dynamic icon and close button */}
              <div className="flex items-center justify-between p-4 pb-2">
                <div className="flex items-center space-x-3">
                  <motion.div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg ${
                      toastType === "success"
                        ? "bg-green-500"
                        : toastType === "warning"
                          ? "bg-yellow-500"
                          : "bg-red-500"
                    }`}
                    animate={{
                      scale: [1, 1.15, 1],
                      rotate: toastType === "error" ? [0, -5, 5, 0] : [0, 0, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    {toastType === "success"
                      ? "✓"
                      : toastType === "warning"
                        ? "⚠"
                        : "✕"}
                  </motion.div>
                  <div>
                    <motion.h3
                      className={`text-sm font-bold ${
                        toastType === "success"
                          ? "text-green-800"
                          : toastType === "warning"
                            ? "text-yellow-800"
                            : "text-red-800"
                      }`}
                      key={`title-${toastType}`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                    >
                      {toastType === "success"
                        ? "Parking Confirmed!"
                        : toastType === "warning"
                          ? "Time Expiring Soon"
                          : "Parking Session Failed"}
                    </motion.h3>
                    <motion.p
                      className={`text-xs ${
                        toastType === "success"
                          ? "text-green-600"
                          : toastType === "warning"
                            ? "text-yellow-600"
                            : "text-red-600"
                      }`}
                      key={`subtitle-${toastType}`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.2 }}
                    >
                      {toastType === "success"
                        ? "Zone A - Level 2"
                        : toastType === "warning"
                          ? "5 minutes remaining"
                          : "Payment declined"}
                    </motion.p>
                  </div>
                </div>
                <motion.button
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    toastType === "success"
                      ? "bg-green-100 text-green-600"
                      : toastType === "warning"
                        ? "bg-yellow-100 text-yellow-600"
                        : "bg-red-100 text-red-600"
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowNotification(false)}
                >
                  ✕
                </motion.button>
              </div>

              {/* Content */}
              <motion.div
                className="px-4 pb-4"
                key={`content-${toastType}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.3 }}
              >
                <p
                  className={`text-sm mb-3 ${
                    toastType === "success"
                      ? "text-green-700"
                      : toastType === "warning"
                        ? "text-yellow-700"
                        : "text-red-700"
                  }`}
                >
                  {toastType === "success"
                    ? "Your parking spot has been successfully reserved. Enjoy your visit!"
                    : toastType === "warning"
                      ? "Your parking session expires in 5 minutes. Extend now to avoid penalties."
                      : "Payment could not be processed. Please check your payment method and try again."}
                </p>

                {/* Action buttons */}
                <div className="flex space-x-2">
                  <motion.button
                    className={`flex-1 px-3 py-2 text-white text-xs font-bold rounded-lg ${
                      toastType === "success"
                        ? "bg-green-600 hover:bg-green-700"
                        : toastType === "warning"
                          ? "bg-yellow-600 hover:bg-yellow-700"
                          : "bg-red-600 hover:bg-red-700"
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {toastType === "success"
                      ? "View Details"
                      : toastType === "warning"
                        ? "Extend Time"
                        : "Retry Payment"}
                  </motion.button>
                  <motion.button
                    className={`px-3 py-2 text-xs font-bold rounded-lg border ${
                      toastType === "success"
                        ? "text-green-600 border-green-200 hover:bg-green-50"
                        : toastType === "warning"
                          ? "text-yellow-600 border-yellow-200 hover:bg-yellow-50"
                          : "text-red-600 border-red-200 hover:bg-red-50"
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Dismiss
                  </motion.button>
                </div>
              </motion.div>

              {/* Animated progress indicator */}
              <motion.div
                className={`h-1 ${
                  toastType === "success"
                    ? "bg-green-400"
                    : toastType === "warning"
                      ? "bg-yellow-400"
                      : "bg-red-400"
                }`}
                initial={{ width: "100%" }}
                animate={{ width: "0%" }}
                transition={{ duration: 4, ease: "linear" }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Parkin Autopay Demo */}
        <motion.div
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <motion.h2
            className="text-3xl font-bold text-[#005060] mb-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Parkin Autopay Experience
          </motion.h2>

          <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-4 md:p-8 mb-8 overflow-hidden shadow-2xl max-w-xl mx-auto border border-gray-700/50">
            {/* Enhanced Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#005060]/20 via-transparent to-[#00DAB2]/20 rounded-2xl"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent rounded-2xl"></div>

            {/* Subtle Grid Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `linear-gradient(rgba(0, 218, 178, 0.1) 1px, transparent 1px),
                               linear-gradient(90deg, rgba(0, 218, 178, 0.1) 1px, transparent 1px)`,
                  backgroundSize: "20px 20px",
                }}
              ></div>
            </div>

            {/* Premium Road Surface */}
            <div className="absolute bottom-0 left-0 right-0 h-3/4 bg-gradient-to-t from-gray-600 via-gray-500 to-gray-400 rounded-b-2xl">
              {/* Road Texture */}
              <div className="absolute inset-0 bg-gradient-to-r from-gray-600/50 via-gray-500/30 to-gray-600/50"></div>

              {/* Center Road Lines */}
              <motion.div
                className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent transform -translate-y-1/2"
                animate={{
                  opacity: [0.6, 1, 0.6],
                  boxShadow: [
                    "0 0 5px rgba(255, 193, 7, 0.3)",
                    "0 0 15px rgba(255, 193, 7, 0.6)",
                    "0 0 5px rgba(255, 193, 7, 0.3)",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              {/* Side Road Markings */}
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/40 transform -translate-y-1/2"></div>
            </div>

            {/* Car Park Entrance Scene */}
            <div className="relative h-48 md:h-64 flex items-center justify-center w-full z-10">
              {/* Enhanced Premium Vehicle Animation */}
              <motion.div
                className="relative z-10"
                initial={{ x: -250, opacity: 0 }}
                animate={{
                  x: [-250, -60, 40, 120, -250],
                  opacity: [0, 1, 1, 1, 0],
                }}
                transition={{
                  duration: 12,
                  ease: [0.25, 0.1, 0.25, 1],
                  repeat: Infinity,
                  repeatDelay: 3,
                }}
              >
                {/* Premium SVG Vehicle Container */}
                <motion.div
                  className="relative w-24 h-14 md:w-32 md:h-16"
                  animate={{
                    filter: [
                      "drop-shadow(0 6px 25px rgba(0, 80, 96, 0.4))",
                      "drop-shadow(0 10px 40px rgba(0, 80, 96, 0.6))",
                      "drop-shadow(0 6px 25px rgba(0, 80, 96, 0.4))",
                    ],
                    scale: [1, 1.02, 1],
                    rotateY: [0, 1, 0],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  {/* SVG Vehicle */}
                  <svg viewBox="0 0 1598.52 573.98" className="w-full h-full">
                    <defs>
                      <style>
                        {`.cls-1{fill:#005060;}.cls-2{fill:#00DAB2;}.cls-3{fill:#003a45;}.cls-4{fill:#006b7a;}`}
                      </style>
                    </defs>
                    <g id="Object">
                      <path
                        fill="#003a45"
                        d="M632.12,24.58l334.65,59.13s79.12,22.71,86.08,43.53,7.49,130.98,7.49,130.98c0,0-22.27,18.52-92.7,9.83-70.43-8.69-299.98-51.63-299.98-51.63l-29.86-39.57-5.69-152.26Z"
                      />
                      <path
                        fill="#005060"
                        d="M1573.32,474.07c-3.37-6.07-4.27-14.01.26-24.3.21-.46.41-.94.65-1.4.52-1.11,1.05-2.22,1.55-3.33,1.32-2.98,2.48-5.9,3.54-8.79,10.12-28.09,7.73-51.02,7.73-51.02-12.47-100.96-348.7-166.99-348.7-166.99C776.13-181.92,93.18,90.65,93.18,90.65l-39.48,78.06-10.4,83.94-18.22,17.55c-37.64,13.34-26.89,113.63-6.74,163.6,20.13,49.97,47.86,52.74,47.86,52.74h66.62l49.97-43.01s185.31,2.77,188.79,24.97c3.44,22.22,18.71,28.47,18.71,28.47h700.93c25.66,0,29.14-47.9,29.14-47.9,0,0,218.6-14.56,224.85,13.21,6.25,27.74,38.16,43.02,38.16,43.02h215.16v-13.88s-18.14-4.38-25.2-17.34ZM751.52,205.38l-82.83-9.64-1.63-.21-30.96-152.85c1.55,0,3.12.02,4.71.06,70.85,1.2,134.02,17.51,188.14,40.34,20.26,8.53,39.25,17.98,56.91,27.88,101.49,56.84,158.85,128.53,158.85,128.53l-293.19-34.12Z"
                      />
                      <path
                        fill="#006b7a"
                        d="M603.85,188.19l-175.29-20.41-20.77-2.42-165.65-19.27-26.05-3.04c0-22.93,48.89-50.82,131.92-71.38,36.39-9.02,79.32-16.65,127.6-21.82,33.06-3.56,68.66-5.96,106.34-6.89.47,0,.96-.03,1.43-.03l2.04,14.6,18.43,130.66Z"
                      />
                      {/* Front Wheel */}
                      <motion.g
                        animate={{ rotate: [0, 360] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        style={{ transformOrigin: "255.22px 453.23px" }}
                      >
                        <circle
                          fill="#003a45"
                          cx="255.22"
                          cy="453.23"
                          r="120.75"
                        />
                        <circle
                          fill="#00DAB2"
                          cx="255.22"
                          cy="453.23"
                          r="58.99"
                        />
                      </motion.g>

                      {/* Rear Wheel */}
                      <motion.g
                        animate={{ rotate: [0, 360] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        style={{ transformOrigin: "1235.81px 453.23px" }}
                      >
                        <circle
                          fill="#003a45"
                          cx="1235.81"
                          cy="453.23"
                          r="120.75"
                        />
                        <circle
                          fill="#00DAB2"
                          cx="1235.81"
                          cy="453.23"
                          r="58.99"
                        />
                      </motion.g>
                    </g>
                  </svg>

                  {/* Premium UAE License Plate */}
                  <motion.div
                    className="absolute -bottom-1 md:-bottom-2 left-1/2 transform -translate-x-1/2 w-12 h-3 md:w-16 md:h-4 bg-gradient-to-b from-white to-gray-100 border-2 border-[#005060] rounded text-[8px] md:text-[10px] font-bold text-[#005060] flex items-center justify-center shadow-lg"
                    whileHover={{ scale: 1.2 }}
                    animate={{
                      boxShadow: [
                        "0 2px 10px rgba(0, 80, 96, 0.2)",
                        "0 4px 20px rgba(0, 218, 178, 0.3)",
                        "0 2px 10px rgba(0, 80, 96, 0.2)",
                      ],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    A-12345
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Centered Premium Camera */}
              <motion.div
                className="absolute top-4 left-1/2 transform -translate-x-1/2 w-16 h-12 md:w-20 md:h-14 bg-gradient-to-br from-[#005060] via-[#004855] to-[#003a45] rounded-xl shadow-2xl border border-[#006b7a]/30 z-20"
                animate={{
                  scale: [1, 1.05, 1],
                  rotateY: [0, 2, 0],
                  boxShadow: [
                    "0 4px 20px rgba(0, 80, 96, 0.4)",
                    "0 8px 40px rgba(0, 218, 178, 0.7)",
                    "0 4px 20px rgba(0, 80, 96, 0.4)",
                  ],
                }}
                transition={{
                  duration: 1.5,
                  delay: 1.5,
                  repeat: Infinity,
                  repeatDelay: 10,
                }}
              >
                {/* Premium Camera Lens */}
                <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-7 h-7 md:w-8 md:h-8 bg-gradient-to-br from-[#00DAB2] via-[#00c2a8] to-[#005060] rounded-full shadow-xl">
                  <div className="absolute inset-1 bg-gradient-to-br from-[#005060] to-[#003a45] rounded-full"></div>
                  <div className="absolute inset-2 bg-[#001a1f] rounded-full"></div>
                  <motion.div
                    className="absolute top-1 left-1 w-2 h-2 bg-white rounded-full opacity-80"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                </div>

                {/* Enhanced Status LEDs */}
                <div className="absolute top-1 right-1 flex space-x-1">
                  <motion.div
                    className="w-1.5 h-1.5 rounded-full"
                    animate={{
                      backgroundColor: ["#ef4444", "#00DAB2", "#ef4444"],
                      boxShadow: [
                        "0 0 4px #ef4444",
                        "0 0 8px #00DAB2",
                        "0 0 4px #ef4444",
                      ],
                    }}
                    transition={{
                      duration: 2,
                      delay: 1.5,
                      repeat: Infinity,
                      repeatDelay: 10,
                    }}
                  />
                  <div className="w-1 h-1 bg-blue-400 rounded-full animate-pulse"></div>
                </div>

                {/* Premium Brand Label */}
                <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 text-[8px] text-[#00DAB2] font-bold tracking-wider">
                  PARKIN
                </div>
              </motion.div>
            </div>
          </div>

          {/* Notifications Container */}
          <div className="relative overflow-hidden mx-auto max-w-xl">
            {/* Enhanced Entry Detection Notification - Inside Container */}
            <motion.div
              className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-white to-gray-50 rounded-xl p-3 shadow-2xl border border-[#00DAB2] z-40 backdrop-blur-sm w-[220px] max-w-[calc(100%-2rem)]"
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{
                opacity: [0, 1, 1, 0],
                y: [-20, 0, 0, -20],
                scale: [0.9, 1, 1, 0.9],
              }}
              transition={{
                delay: 1.8,
                duration: 4,
                repeat: Infinity,
                repeatDelay: 8,
              }}
            >
              <div className="flex items-center justify-center space-x-3 mb-2">
                <motion.div
                  className="w-3 h-3 bg-green-500 rounded-full shadow-lg"
                  animate={{
                    boxShadow: [
                      "0 0 5px rgba(34, 197, 94, 0.3)",
                      "0 0 15px rgba(34, 197, 94, 0.7)",
                      "0 0 5px rgba(34, 197, 94, 0.3)",
                    ],
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <span className="text-sm font-bold text-[#005060]">
                  Vehicle Detected
                </span>
              </div>
              <div className="text-center space-y-1 text-xs text-gray-700">
                <div className="font-medium">License: A-12345</div>
                <div>Entry: 10:05 AM</div>
              </div>
            </motion.div>

            {/* Enhanced Exit Detection & Payment Notification - Inside Container */}
            <motion.div
              className="absolute top-20 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-white to-gray-50 rounded-xl p-3 shadow-2xl border border-[#005060] w-[260px] max-w-[calc(100%-2rem)] z-40 backdrop-blur-sm"
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{
                opacity: [0, 1, 1, 0],
                y: [-20, 0, 0, -20],
                scale: [0.9, 1, 1, 0.9],
              }}
              transition={{
                delay: 6,
                duration: 4,
                repeat: Infinity,
                repeatDelay: 8,
              }}
            >
              <div className="flex items-center justify-center space-x-3 mb-3">
                <motion.div
                  className="w-3 h-3 bg-red-500 rounded-full shadow-lg"
                  animate={{
                    boxShadow: [
                      "0 0 5px rgba(239, 68, 68, 0.3)",
                      "0 0 15px rgba(239, 68, 68, 0.7)",
                      "0 0 5px rgba(239, 68, 68, 0.3)",
                    ],
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <span className="text-sm font-bold text-[#005060]">
                  Vehicle Exit
                </span>
              </div>
              <div className="text-center space-y-2 text-xs text-gray-700">
                <div className="font-medium">License: A-12345</div>
                <div>Exit: 10:35 AM • Duration: 30 minutes</div>
                <div className="flex justify-center items-center space-x-2 pt-2 border-t border-gray-200">
                  <span>Amount:</span>
                  <span className="font-bold text-[#005060] text-sm">
                    AED 15.00
                  </span>
                </div>
                <motion.div
                  className="text-green-600 font-bold flex items-center justify-center space-x-1"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span>✓</span>
                  <span>Payment Complete</span>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Feature Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: 1,
                title: "Drive In",
                description: "Simply drive into any Parkin-operated car park",
                icon: Car,
                delay: 0.7,
              },
              {
                step: 2,
                title: "Auto Recognition",
                description:
                  "Our cameras automatically scan your license plate",
                icon: Camera,
                delay: 0.9,
              },
              {
                step: 3,
                title: "Smart Payment",
                description:
                  "Parking fee is automatically deducted when you exit",
                icon: CreditCard,
                delay: 1.1,
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                className="text-center p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-sm border border-gray-100"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: item.delay }}
                whileHover={{
                  y: -5,
                  shadow: "0 10px 25px -5px rgba(0,0,0,0.1)",
                }}
              >
                <motion.div
                  className="w-16 h-16 bg-gradient-to-br from-[#005060] to-[#00DAB2] rounded-xl flex items-center justify-center mb-4 mx-auto shadow-lg"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{
                    duration: 2,
                    delay: item.delay + 0.5,
                    repeat: Infinity,
                  }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <item.icon className="w-8 h-8 text-white" />
                </motion.div>
                <div className="w-8 h-8 bg-[#005060] text-white rounded-full flex items-center justify-center font-bold text-sm mx-auto mb-3">
                  {item.step}
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Parkin Wallet Analytics Section */}
        <motion.div
          className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 mb-8 shadow-lg border border-gray-100"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="flex items-center mb-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <motion.div
              className="w-12 h-12 bg-gradient-to-br from-[#005060] to-[#00DAB2] rounded-xl flex items-center justify-center mr-4 shadow-lg"
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Wallet className="w-6 h-6 text-white" />
            </motion.div>
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-1">
                Wallet Analytics
              </h3>
              <p className="text-sm text-gray-600">
                Real-time parking expense tracking
              </p>
            </div>
          </motion.div>

          {/* Account Info */}
          <motion.div
            className="bg-white rounded-2xl p-6 mb-8 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
            whileHover={{ y: -2 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-600 mb-1">Account number</p>
                <motion.p
                  className="text-lg font-semibold text-gray-800"
                  whileHover={{ scale: 1.02 }}
                >
                  +971555112659
                </motion.p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600 mb-1">Current balance</p>
                <motion.div
                  className="relative inline-block"
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.p
                    className="text-2xl font-bold"
                    animate={{
                      color:
                        chartData.currentBalance < 50 ? "#EF4444" : "#005060",
                      scale: chartData.currentBalance < 50 ? [1, 1.05, 1] : 1,
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    AED {chartData.currentBalance}
                  </motion.p>
                  <motion.div
                    className="absolute -inset-2 rounded-lg"
                    animate={{
                      backgroundColor:
                        chartData.currentBalance < 50
                          ? "rgba(239, 68, 68, 0.1)"
                          : "rgba(0, 80, 96, 0.1)",
                      scale: chartData.currentBalance < 50 ? [1, 1.02, 1] : 1,
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Monthly Usage Chart */}
          <motion.div
            className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="flex items-center justify-between mb-8">
              <motion.h4
                className="text-xl font-bold text-gray-800"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                Monthly Usage Analytics
              </motion.h4>
              <motion.select
                className="text-sm border border-gray-200 rounded-xl px-4 py-2 bg-white hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#005060]/20"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <option>2025</option>
              </motion.select>
            </div>

            {/* Enhanced Legend */}
            <div className="flex items-center space-x-8 mb-8">
              <motion.div
                className="flex items-center space-x-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                <motion.div
                  className="w-4 h-4 bg-gradient-to-r from-red-500 to-red-600 rounded-full shadow-md"
                  whileHover={{ scale: 1.2 }}
                />
                <span className="text-sm font-medium text-gray-700">
                  Spent Amount
                </span>
              </motion.div>
              <motion.div
                className="flex items-center space-x-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
              >
                <motion.div
                  className="w-4 h-4 bg-gradient-to-r from-[#00DAB2] to-[#00b89c] rounded-full shadow-md"
                  whileHover={{ scale: 1.2 }}
                />
                <span className="text-sm font-medium text-gray-700">
                  Topup Amount
                </span>
              </motion.div>
            </div>

            {/* Circular Progress Chart */}
            <div className="relative h-[500px] mb-8 bg-gradient-to-br from-gray-50/50 to-transparent rounded-2xl p-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 h-full">
                {chartData.walletData.map((item, index) => {
                  const maxValue = Math.max(
                    ...chartData.walletData.map((d) =>
                      Math.max(d.spent, d.topup),
                    ),
                  );
                  const spentPercentage = (item.spent / maxValue) * 100;
                  const topupPercentage = (item.topup / maxValue) * 100;
                  const radius = 45;
                  const circumference = 2 * Math.PI * radius;
                  const spentOffset =
                    circumference - (spentPercentage / 100) * circumference;
                  const topupOffset =
                    circumference - (topupPercentage / 100) * circumference;

                  return (
                    <motion.div
                      key={item.month}
                      className="flex flex-col items-center justify-center relative"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.2 + 0.5 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      {/* Circular Chart */}
                      <div className="relative w-32 h-32 mb-4">
                        <svg
                          className="w-full h-full transform -rotate-90"
                          viewBox="0 0 100 100"
                        >
                          {/* Background Circle */}
                          <circle
                            cx="50"
                            cy="50"
                            r={radius}
                            fill="none"
                            stroke="rgb(243 244 246)"
                            strokeWidth="6"
                          />

                          {/* Spent Amount Circle (Outer) */}
                          <motion.circle
                            cx="50"
                            cy="50"
                            r={radius}
                            fill="none"
                            stroke="url(#redGradient)"
                            strokeWidth="6"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={circumference}
                            animate={{ strokeDashoffset: spentOffset }}
                            transition={{
                              duration: 1.5,
                              delay: index * 0.2 + 0.8,
                              ease: "easeOut",
                            }}
                          />

                          {/* Topup Amount Circle (Inner) */}
                          <motion.circle
                            cx="50"
                            cy="50"
                            r={radius - 10}
                            fill="none"
                            stroke="url(#tealGradient)"
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeDasharray={circumference - 10 * 2 * Math.PI}
                            strokeDashoffset={circumference - 10 * 2 * Math.PI}
                            animate={{
                              strokeDashoffset:
                                circumference -
                                10 * 2 * Math.PI -
                                (topupPercentage / 100) *
                                  (circumference - 10 * 2 * Math.PI),
                            }}
                            transition={{
                              duration: 1.5,
                              delay: index * 0.2 + 1.1,
                              ease: "easeOut",
                            }}
                          />

                          {/* Gradients */}
                          <defs>
                            <linearGradient
                              id="redGradient"
                              x1="0%"
                              y1="0%"
                              x2="100%"
                              y2="100%"
                            >
                              <stop offset="0%" stopColor="#ef4444" />
                              <stop offset="100%" stopColor="#dc2626" />
                            </linearGradient>
                            <linearGradient
                              id="tealGradient"
                              x1="0%"
                              y1="0%"
                              x2="100%"
                              y2="100%"
                            >
                              <stop offset="0%" stopColor="#00DAB2" />
                              <stop offset="100%" stopColor="#00b89c" />
                            </linearGradient>
                          </defs>
                        </svg>

                        {/* Center Values */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                          <motion.div
                            className="text-sm font-bold text-gray-800"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: index * 0.2 + 1.5 }}
                          >
                            {item.month}
                          </motion.div>
                          <motion.div
                            className="text-xs font-medium text-gray-500"
                            initial={{ opacity: 0, y: 3 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 + 1.8 }}
                          >
                            Balance
                          </motion.div>
                          <motion.div
                            className={`text-sm font-bold ${item.topup - item.spent >= 0 ? "text-green-600" : "text-red-600"}`}
                            initial={{ opacity: 0, y: 3 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 + 2.1 }}
                          >
                            {item.topup - item.spent >= 0 ? "+" : ""}
                            {item.topup - item.spent}
                          </motion.div>
                        </div>
                      </div>

                      {/* Detailed Info Card */}
                      <motion.div
                        className="bg-white rounded-xl p-4 shadow-lg border border-gray-100 min-w-[120px]"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.2 + 2.4 }}
                        whileHover={{
                          y: -2,
                          shadow: "0 10px 25px -5px rgba(0,0,0,0.1)",
                        }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center">
                            <div className="w-3 h-3 bg-gradient-to-r from-red-500 to-red-600 rounded-full mr-2"></div>
                            <span className="text-xs font-medium text-gray-600">
                              Spent
                            </span>
                          </div>
                          <span className="text-sm font-bold text-red-700">
                            AED {item.spent}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="w-3 h-3 bg-gradient-to-r from-[#00DAB2] to-[#00b89c] rounded-full mr-2"></div>
                            <span className="text-xs font-medium text-gray-600">
                              Topup
                            </span>
                          </div>
                          <span className="text-sm font-bold text-teal-700">
                            AED {item.topup}
                          </span>
                        </div>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Enhanced Bar Chart - Alternative Version */}
            <div className="relative h-96 mb-8 bg-gradient-to-t from-gray-50/50 to-transparent rounded-xl p-6 pt-16">
              <div className="flex items-end justify-center h-full space-x-10">
                {chartData.walletData.map((item, index) => (
                  <motion.div
                    key={`bar-${item.month}`}
                    className="flex flex-col items-center space-y-3 group"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.8 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    {/* Spent Amount Bar */}
                    <div className="relative">
                      {/* Base shadow */}
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-2 bg-red-500/20 rounded-full blur-md"></div>

                      <motion.div
                        className="w-16 bg-gradient-to-t from-red-500 via-red-500 to-red-400 rounded-t-xl shadow-2xl relative overflow-hidden flex flex-col justify-center items-center border-2 border-red-400/30"
                        initial={{ height: 0 }}
                        animate={{ height: `${(item.spent / 80) * 140}px` }}
                        transition={{
                          duration: 1.2,
                          delay: index * 0.15,
                          ease: "easeOut",
                        }}
                        whileHover={{
                          background:
                            "linear-gradient(to top, #ef4444, #f87171, #fca5a5)",
                          scale: 1.05,
                          boxShadow: "0 25px 50px -12px rgba(239, 68, 68, 0.5)",
                        }}
                      >
                        {/* Inner glow */}
                        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/10 to-white/20 rounded-t-xl"></div>

                        {/* Side highlights */}
                        <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-white/40 to-transparent rounded-l-xl"></div>
                        <div className="absolute right-0 top-0 w-1 h-full bg-gradient-to-b from-transparent to-white/20 rounded-r-xl"></div>

                        {/* Shimmer effect */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                          initial={{ x: "-100%" }}
                          animate={{ x: "100%" }}
                          transition={{
                            duration: 2,
                            delay: index * 0.15 + 1,
                            ease: "easeInOut",
                          }}
                        />

                        {/* Amount inside bar */}
                        <motion.div
                          className="text-white font-bold text-sm transform -rotate-90 whitespace-nowrap drop-shadow-lg"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.15 + 1.5 }}
                        >
                          <div className="text-xs opacity-90 font-medium">
                            AED
                          </div>
                          <div className="text-sm font-extrabold">
                            {item.spent}
                          </div>
                        </motion.div>
                      </motion.div>
                    </div>

                    {/* Topup Amount Bar */}
                    <div className="relative">
                      {/* Base shadow */}
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-2 bg-teal-500/20 rounded-full blur-md"></div>

                      <motion.div
                        className="w-16 bg-gradient-to-t from-[#00DAB2] via-[#00DAB2] to-[#00e6c7] rounded-t-xl shadow-2xl relative overflow-hidden flex flex-col justify-center items-center border-2 border-teal-300/30"
                        initial={{ height: 0 }}
                        animate={{ height: `${(item.topup / 100) * 140}px` }}
                        transition={{
                          duration: 1.2,
                          delay: index * 0.15 + 0.3,
                          ease: "easeOut",
                        }}
                        whileHover={{
                          background:
                            "linear-gradient(to top, #00b89c, #00DAB2, #00e6c7)",
                          scale: 1.05,
                          boxShadow: "0 25px 50px -12px rgba(0, 218, 178, 0.5)",
                        }}
                      >
                        {/* Inner glow */}
                        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/10 to-white/20 rounded-t-xl"></div>

                        {/* Side highlights */}
                        <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-white/40 to-transparent rounded-l-xl"></div>
                        <div className="absolute right-0 top-0 w-1 h-full bg-gradient-to-b from-transparent to-white/20 rounded-r-xl"></div>

                        {/* Shimmer effect */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                          initial={{ x: "-100%" }}
                          animate={{ x: "100%" }}
                          transition={{
                            duration: 2,
                            delay: index * 0.15 + 1.3,
                            ease: "easeInOut",
                          }}
                        />

                        {/* Amount inside bar */}
                        <motion.div
                          className="text-white font-bold text-sm transform -rotate-90 whitespace-nowrap drop-shadow-lg"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.15 + 1.8 }}
                        >
                          <div className="text-xs opacity-90 font-medium">
                            AED
                          </div>
                          <div className="text-sm font-extrabold">
                            {item.topup}
                          </div>
                        </motion.div>
                      </motion.div>
                    </div>

                    {/* Month Label */}
                    <motion.span
                      className="text-sm font-semibold text-gray-700 mt-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.15 + 1.7 }}
                      whileHover={{ scale: 1.1, color: "#005060" }}
                    >
                      {item.month}
                    </motion.span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Enhanced Action Buttons */}
            <div className="flex space-x-4 mt-8">
              <motion.button
                className="flex-1 bg-gradient-to-r from-[#005060] to-[#003d4a] hover:from-[#006b7a] hover:to-[#004a5a] text-white font-semibold py-4 px-6 rounded-2xl flex items-center justify-center space-x-3 transition-all duration-300 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2.5 }}
              >
                <CreditCardIcon className="w-5 h-5" />
                <span>Topup your wallet</span>
              </motion.button>

              <motion.button
                className="flex-1 bg-gradient-to-r from-[#00DAB2] to-[#00b89c] hover:from-[#00e6c7] hover:to-[#00c9a8] text-white font-semibold py-4 px-6 rounded-2xl flex items-center justify-center space-x-3 transition-all duration-300 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2.7 }}
              >
                <Users className="w-5 h-5" />
                <span>Topup for someone else</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Enhanced Live Balance Indicator */}
          <motion.div
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mt-6 hover:shadow-xl transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 3 }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <motion.div
                  className="w-4 h-4 rounded-full relative"
                  animate={{
                    backgroundColor:
                      chartData.currentBalance < 50 ? "#EF4444" : "#00DAB2",
                    scale: [1, 1.2, 1],
                    boxShadow:
                      chartData.currentBalance < 50
                        ? [
                            "0 0 0 0 rgba(239, 68, 68, 0.7)",
                            "0 0 0 10px rgba(239, 68, 68, 0)",
                            "0 0 0 0 rgba(239, 68, 68, 0.7)",
                          ]
                        : [
                            "0 0 0 0 rgba(0, 218, 178, 0.7)",
                            "0 0 0 10px rgba(0, 218, 178, 0)",
                            "0 0 0 0 rgba(0, 218, 178, 0.7)",
                          ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-sm font-medium text-gray-700">
                  Live balance updates
                </span>
              </div>
              <motion.div className="relative" whileHover={{ scale: 1.05 }}>
                <motion.div
                  className="text-2xl font-bold"
                  animate={{
                    color:
                      chartData.currentBalance < 50 ? "#EF4444" : "#005060",
                    scale: chartData.currentBalance < 50 ? [1, 1.05, 1] : 1,
                  }}
                  transition={{ duration: 0.5 }}
                >
                  AED {chartData.currentBalance}
                </motion.div>
                <motion.div
                  className="absolute -inset-3 rounded-xl opacity-20"
                  animate={{
                    backgroundColor:
                      chartData.currentBalance < 50 ? "#EF4444" : "#005060",
                    scale: chartData.currentBalance < 50 ? [1, 1.02, 1] : 1,
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
            </div>

            <AnimatePresence>
              {chartData.currentBalance < 50 && (
                <motion.div
                  className="mt-4 p-4 bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-2xl"
                  initial={{ opacity: 0, height: 0, scale: 0.9 }}
                  animate={{ opacity: 1, height: "auto", scale: 1 }}
                  exit={{ opacity: 0, height: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center space-x-3">
                    <motion.div
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{
                        duration: 0.5,
                        repeat: Infinity,
                        repeatDelay: 2,
                      }}
                    >
                      <AlertTriangle className="w-5 h-5 text-red-600" />
                    </motion.div>
                    <span className="text-sm font-semibold text-red-700">
                      Low Balance Alert
                    </span>
                  </div>
                  <p className="text-xs text-red-600 mt-2 ml-8">
                    Your wallet balance is running low. Consider topping up to
                    avoid interruption of parking services.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Enhanced Description */}
          <motion.div
            className="text-center mt-6 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl border border-gray-200"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.5 }}
          >
            <motion.div
              className="inline-flex items-center space-x-2 text-sm font-medium text-gray-600"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <motion.div
                className="w-2 h-2 bg-[#00DAB2] rounded-full"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span>
                Wallet data auto-cycles every 6 seconds showing different
                balance amounts
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
