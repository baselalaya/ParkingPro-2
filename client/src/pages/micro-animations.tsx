import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, Heart, Star, Zap, Sparkles, Loader2, Play, ShoppingCart, Bell, Check, X, ArrowRight, RotateCcw, Download, Share2, CreditCard, Lock, Shield, Wallet, Mouse, Move3D, Volume2, Wifi, Fingerprint, Sparkle, Car, MapPin, AlertCircle, Clock, Smartphone, QrCode, Timer, ParkingCircle, MapPinCheck, Search, Link2, BookmarkPlus, FileDown, Palette } from 'lucide-react';
import parkinLogo from "@assets/parkin-logo.svg";
import logoPdot from "@assets/logoPdot.svg";
import Preloader from '@/components/preloader';
import lottie from 'lottie-web';
import html2canvas from 'html2canvas';

export default function MicroAnimations() {
  const [isLiked, setIsLiked] = useState(false);
  const [isStarred, setIsStarred] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [counter, setCounter] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showPreloader, setShowPreloader] = useState(false);
  const [cartItems, setCartItems] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [isToggled, setIsToggled] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMorphed, setIsMorphed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isPaymentProcessing, setIsPaymentProcessing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragPosition, setDragPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [slideValue, setSlideValue] = useState(0);
  const [ripples, setRipples] = useState<Array<{id: number, x: number, y: number}>>([]);
  const [magnetPosition, setMagnetPosition] = useState({ x: 0, y: 0 });
  const [isParking, setIsParking] = useState(false);
  const [isPaymentFailed, setIsPaymentFailed] = useState(false);
  const [isPaymentSuccess, setIsPaymentSuccess] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [parkingTimer, setParkingTimer] = useState(0);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [initialTime, setInitialTime] = useState(0);
  const [timerWarning, setTimerWarning] = useState(false);
  const [isSpotReserved, setIsSpotReserved] = useState(false);
  const [isFindingParking, setIsFindingParking] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [isConnectingToSpot, setIsConnectingToSpot] = useState(false);
  const [isReservingSpot, setIsReservingSpot] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [selectedAnimation, setSelectedAnimation] = useState('');
  const [showExportModal, setShowExportModal] = useState(false);
  const animationRefs = useRef<{[key: string]: HTMLDivElement | null}>({});

  const handleLoadingDemo = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    }, 3000);
  };

  const handlePreloaderDemo = () => {
    setShowPreloader(true);
  };

  const handlePreloaderComplete = () => {
    setShowPreloader(false);
  };

  const handleAddToCart = () => {
    setCartItems(prev => prev + 1);
  };

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => setIsDownloading(false), 2000);
  };

  const handleNotification = () => {
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleMorphButton = () => {
    setIsMorphed(!isMorphed);
    // Reset after 2 seconds
    if (!isMorphed) {
      setTimeout(() => setIsMorphed(false), 2000);
    }
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    }, 3000);
  };

  const handleUpload = () => {
    setIsUploading(true);
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsUploading(false);
            setUploadProgress(0);
          }, 500);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleConnect = () => {
    setIsConnecting(true);
    setTimeout(() => setIsConnecting(false), 2500);
  };

  const handlePayment = () => {
    setIsPaymentProcessing(true);
    setTimeout(() => {
      setIsPaymentProcessing(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    }, 4000);
  };

  const handleRippleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const newRipple = { id: Date.now(), x, y };
    setRipples(prev => [...prev, newRipple]);
    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
    }, 1000);
  };

  const handleMagnetMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * 0.3;
    const deltaY = (e.clientY - centerY) * 0.3;
    setMagnetPosition({ x: deltaX, y: deltaY });
  };

  const handleMagnetLeave = () => {
    setMagnetPosition({ x: 0, y: 0 });
  };

  const handleParkingDemo = () => {
    setIsParking(true);
    setTimeout(() => setIsParking(false), 3500);
  };

  const handleTimerStart = () => {
    if (!isTimerActive) {
      const time = 300; // 5 minutes demo
      setParkingTimer(time);
      setInitialTime(time);
      setIsTimerActive(true);
      setTimerWarning(false);
    } else {
      setIsTimerActive(false);
      setParkingTimer(0);
      setTimerWarning(false);
    }
  };

  // Timer countdown effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerActive && parkingTimer > 0) {
      interval = setInterval(() => {
        setParkingTimer((prev) => {
          const newTime = prev - 1;
          // Warning when 1 minute left
          if (newTime === 60 && !timerWarning) {
            setTimerWarning(true);
          }
          // Auto stop when time runs out
          if (newTime <= 0) {
            setIsTimerActive(false);
            setTimerWarning(false);
            return 0;
          }
          return newTime;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, parkingTimer, timerWarning]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${minutes}:${String(secs).padStart(2, '0')}`;
  };

  const getTimerProgress = () => {
    if (initialTime === 0) return 0;
    return ((initialTime - parkingTimer) / initialTime) * 100;
  };

  // Parking-specific loading handlers
  const handleFindingParking = () => {
    setIsFindingParking(true);
    setTimeout(() => setIsFindingParking(false), 4000);
  };

  const handlePaymentProcessing = () => {
    setIsProcessingPayment(true);
    setTimeout(() => setIsProcessingPayment(false), 3500);
  };

  const handleConnectingToSpot = () => {
    setIsConnectingToSpot(true);
    setTimeout(() => setIsConnectingToSpot(false), 3000);
  };

  const handleReservingSpot = () => {
    setIsReservingSpot(true);
    setTimeout(() => setIsReservingSpot(false), 4000);
  };

  // Generate specific Lottie animations based on the selected animation type
  const generateLottieAnimation = (animationName: string) => {
    const baseAnimation = {
      v: "5.7.4",
      fr: 60,
      ip: 0,
      op: 120,
      w: 200,
      h: 200,
      nm: `Parkin ${animationName}`,
      ddd: 0,
      assets: []
    };

    switch (animationName) {
      case 'Like Button':
        return {
          ...baseAnimation,
          layers: [
            {
              ddd: 0,
              ind: 1,
              ty: 4,
              nm: "Heart",
              sr: 1,
              ks: {
                o: { a: 0, k: 100, ix: 11 },
                r: { a: 0, k: 0, ix: 10 },
                p: { a: 0, k: [100, 100, 0], ix: 2 },
                a: { a: 0, k: [0, 0, 0], ix: 1 },
                s: { 
                  a: 1, 
                  k: [
                    { i: { x: [0.833], y: [0.833] }, o: { x: [0.167], y: [0.167] }, t: 0, s: [80, 80, 100] },
                    { i: { x: [0.833], y: [0.833] }, o: { x: [0.167], y: [0.167] }, t: 15, s: [120, 120, 100] },
                    { t: 30, s: [100, 100, 100] }
                  ], 
                  ix: 6 
                }
              },
              ao: 0,
              shapes: [
                {
                  ty: "gr",
                  it: [
                    {
                      ind: 0,
                      ty: "sh",
                      ks: {
                        a: 0,
                        k: {
                          i: [[0,0],[-5.5,-5.5],[0,-7.5],[5.5,-5.5],[0,0],[5.5,-5.5],[0,-7.5],[-5.5,-5.5]],
                          o: [[5.5,-5.5],[0,-7.5],[-5.5,-5.5],[0,0],[-5.5,-5.5],[0,-7.5],[5.5,-5.5],[0,0]],
                          v: [[0,15],[10,5],[10,-10],[0,-20],[-10,-10],[-10,5],[0,15],[0,15]],
                          c: true
                        },
                        ix: 2
                      },
                      nm: "Heart Path"
                    },
                    {
                      ty: "fl",
                      c: { 
                        a: 1,
                        k: [
                          { t: 0, s: [0.8, 0.8, 0.8, 1] },
                          { t: 15, s: [0.9, 0.2, 0.3, 1] },
                          { t: 30, s: [0.9, 0.2, 0.3, 1] }
                        ],
                        ix: 4 
                      },
                      o: { a: 0, k: 100, ix: 5 },
                      nm: "Heart Fill"
                    },
                    {
                      ty: "tr",
                      p: { a: 0, k: [0, 0], ix: 2 },
                      a: { a: 0, k: [0, 0], ix: 1 },
                      s: { a: 0, k: [100, 100], ix: 3 },
                      r: { a: 0, k: 0, ix: 6 },
                      o: { a: 0, k: 100, ix: 7 }
                    }
                  ],
                  nm: "Heart Group"
                }
              ],
              ip: 0,
              op: 120,
              st: 0,
              bm: 0
            }
          ]
        };

      case 'Loading Button':
        return {
          ...baseAnimation,
          layers: [
            {
              ddd: 0,
              ind: 1,
              ty: 4,
              nm: "Spinner",
              sr: 1,
              ks: {
                o: { a: 0, k: 100, ix: 11 },
                r: { 
                  a: 1,
                  k: [
                    { t: 0, s: [0] },
                    { t: 120, s: [360] }
                  ],
                  ix: 10 
                },
                p: { a: 0, k: [100, 100, 0], ix: 2 },
                a: { a: 0, k: [0, 0, 0], ix: 1 },
                s: { a: 0, k: [100, 100, 100], ix: 6 }
              },
              ao: 0,
              shapes: [
                {
                  ty: "gr",
                  it: [
                    {
                      ty: "el",
                      d: 1,
                      s: { a: 0, k: [40, 40], ix: 2 },
                      p: { a: 0, k: [0, 0], ix: 3 },
                      nm: "Circle"
                    },
                    {
                      ty: "st",
                      c: { a: 0, k: [0, 0.314, 0.376, 1], ix: 3 },
                      o: { a: 0, k: 100, ix: 4 },
                      w: { a: 0, k: 4, ix: 5 },
                      lc: 2,
                      lj: 1,
                      ml: 4,
                      d: [{ n: "d", nm: "dash", v: { a: 0, k: 10, ix: 1 } }, { n: "g", nm: "gap", v: { a: 0, k: 10, ix: 2 } }],
                      nm: "Stroke"
                    },
                    {
                      ty: "tr",
                      p: { a: 0, k: [0, 0], ix: 2 },
                      a: { a: 0, k: [0, 0], ix: 1 },
                      s: { a: 0, k: [100, 100], ix: 3 },
                      r: { a: 0, k: 0, ix: 6 },
                      o: { a: 0, k: 100, ix: 7 }
                    }
                  ],
                  nm: "Spinner Group"
                }
              ],
              ip: 0,
              op: 120,
              st: 0,
              bm: 0
            }
          ]
        };

      case 'Star Rating':
        return {
          ...baseAnimation,
          layers: [
            {
              ddd: 0,
              ind: 1,
              ty: 4,
              nm: "Star",
              sr: 1,
              ks: {
                o: { a: 0, k: 100, ix: 11 },
                r: { 
                  a: 1,
                  k: [
                    { t: 0, s: [0] },
                    { t: 30, s: [15] },
                    { t: 60, s: [0] }
                  ],
                  ix: 10 
                },
                p: { a: 0, k: [100, 100, 0], ix: 2 },
                a: { a: 0, k: [0, 0, 0], ix: 1 },
                s: { 
                  a: 1,
                  k: [
                    { t: 0, s: [80, 80, 100] },
                    { t: 20, s: [120, 120, 100] },
                    { t: 40, s: [100, 100, 100] }
                  ],
                  ix: 6 
                }
              },
              ao: 0,
              shapes: [
                {
                  ty: "gr",
                  it: [
                    {
                      ty: "sr",
                      sy: 1,
                      d: 1,
                      pt: { a: 0, k: 5, ix: 3 },
                      p: { a: 0, k: [0, 0], ix: 4 },
                      r: { a: 0, k: 0, ix: 5 },
                      ir: { a: 0, k: 10, ix: 6 },
                      or: { a: 0, k: 20, ix: 7 },
                      nm: "Star"
                    },
                    {
                      ty: "fl",
                      c: { a: 0, k: [1, 0.84, 0, 1], ix: 4 },
                      o: { a: 0, k: 100, ix: 5 },
                      nm: "Star Fill"
                    },
                    {
                      ty: "tr",
                      p: { a: 0, k: [0, 0], ix: 2 },
                      a: { a: 0, k: [0, 0], ix: 1 },
                      s: { a: 0, k: [100, 100], ix: 3 },
                      r: { a: 0, k: 0, ix: 6 },
                      o: { a: 0, k: 100, ix: 7 }
                    }
                  ],
                  nm: "Star Group"
                }
              ],
              ip: 0,
              op: 120,
              st: 0,
              bm: 0
            }
          ]
        };

      case 'Toggle Switch':
        return {
          ...baseAnimation,
          w: 120,
          h: 60,
          layers: [
            {
              ddd: 0,
              ind: 1,
              ty: 4,
              nm: "Toggle Background",
              sr: 1,
              ks: {
                o: { a: 0, k: 100, ix: 11 },
                r: { a: 0, k: 0, ix: 10 },
                p: { a: 0, k: [60, 30, 0], ix: 2 },
                a: { a: 0, k: [0, 0, 0], ix: 1 },
                s: { a: 0, k: [100, 100, 100], ix: 6 }
              },
              ao: 0,
              shapes: [
                {
                  ty: "gr",
                  it: [
                    {
                      ty: "rc",
                      d: 1,
                      s: { a: 0, k: [80, 40], ix: 2 },
                      p: { a: 0, k: [0, 0], ix: 3 },
                      r: { a: 0, k: 20, ix: 4 },
                      nm: "Background"
                    },
                    {
                      ty: "fl",
                      c: { 
                        a: 1,
                        k: [
                          { t: 0, s: [0.8, 0.8, 0.8, 1] },
                          { t: 60, s: [0, 0.314, 0.376, 1] }
                        ],
                        ix: 4 
                      },
                      o: { a: 0, k: 100, ix: 5 },
                      nm: "Background Fill"
                    },
                    {
                      ty: "tr",
                      p: { a: 0, k: [0, 0], ix: 2 },
                      a: { a: 0, k: [0, 0], ix: 1 },
                      s: { a: 0, k: [100, 100], ix: 3 },
                      r: { a: 0, k: 0, ix: 6 },
                      o: { a: 0, k: 100, ix: 7 }
                    }
                  ],
                  nm: "Background Group"
                }
              ],
              ip: 0,
              op: 120,
              st: 0,
              bm: 0
            },
            {
              ddd: 0,
              ind: 2,
              ty: 4,
              nm: "Toggle Handle",
              sr: 1,
              ks: {
                o: { a: 0, k: 100, ix: 11 },
                r: { a: 0, k: 0, ix: 10 },
                p: { 
                  a: 1,
                  k: [
                    { t: 0, s: [40, 30, 0] },
                    { t: 60, s: [80, 30, 0] }
                  ],
                  ix: 2 
                },
                a: { a: 0, k: [0, 0, 0], ix: 1 },
                s: { a: 0, k: [100, 100, 100], ix: 6 }
              },
              ao: 0,
              shapes: [
                {
                  ty: "gr",
                  it: [
                    {
                      ty: "el",
                      d: 1,
                      s: { a: 0, k: [30, 30], ix: 2 },
                      p: { a: 0, k: [0, 0], ix: 3 },
                      nm: "Handle Circle"
                    },
                    {
                      ty: "fl",
                      c: { a: 0, k: [1, 1, 1, 1], ix: 4 },
                      o: { a: 0, k: 100, ix: 5 },
                      nm: "Handle Fill"
                    },
                    {
                      ty: "tr",
                      p: { a: 0, k: [0, 0], ix: 2 },
                      a: { a: 0, k: [0, 0], ix: 1 },
                      s: { a: 0, k: [100, 100], ix: 3 },
                      r: { a: 0, k: 0, ix: 6 },
                      o: { a: 0, k: 100, ix: 7 }
                    }
                  ],
                  nm: "Handle Group"
                }
              ],
              ip: 0,
              op: 120,
              st: 0,
              bm: 0
            }
          ]
        };

      case 'Shopping Cart':
        return {
          ...baseAnimation,
          layers: [
            {
              ddd: 0,
              ind: 1,
              ty: 4,
              nm: "Cart Bounce",
              sr: 1,
              ks: {
                o: { a: 0, k: 100, ix: 11 },
                r: { a: 0, k: 0, ix: 10 },
                p: { 
                  a: 1,
                  k: [
                    { t: 0, s: [100, 100, 0] },
                    { t: 15, s: [100, 85, 0] },
                    { t: 30, s: [100, 100, 0] }
                  ],
                  ix: 2 
                },
                a: { a: 0, k: [0, 0, 0], ix: 1 },
                s: { 
                  a: 1,
                  k: [
                    { t: 0, s: [100, 100, 100] },
                    { t: 15, s: [110, 90, 100] },
                    { t: 30, s: [100, 100, 100] }
                  ],
                  ix: 6 
                }
              },
              ao: 0,
              shapes: [
                {
                  ty: "gr",
                  it: [
                    {
                      ty: "rc",
                      d: 1,
                      s: { a: 0, k: [50, 40], ix: 2 },
                      p: { a: 0, k: [0, 0], ix: 3 },
                      r: { a: 0, k: 5, ix: 4 },
                      nm: "Cart Body"
                    },
                    {
                      ty: "fl",
                      c: { a: 0, k: [0, 0.314, 0.376, 1], ix: 4 },
                      o: { a: 0, k: 100, ix: 5 },
                      nm: "Cart Fill"
                    },
                    {
                      ty: "tr",
                      p: { a: 0, k: [0, 0], ix: 2 },
                      a: { a: 0, k: [0, 0], ix: 1 },
                      s: { a: 0, k: [100, 100], ix: 3 },
                      r: { a: 0, k: 0, ix: 6 },
                      o: { a: 0, k: 100, ix: 7 }
                    }
                  ],
                  nm: "Cart Group"
                }
              ],
              ip: 0,
              op: 120,
              st: 0,
              bm: 0
            }
          ]
        };

      case 'Download Progress':
        return {
          ...baseAnimation,
          layers: [
            {
              ddd: 0,
              ind: 1,
              ty: 4,
              nm: "Progress Bar",
              sr: 1,
              ks: {
                o: { a: 0, k: 100, ix: 11 },
                r: { a: 0, k: 0, ix: 10 },
                p: { a: 0, k: [100, 100, 0], ix: 2 },
                a: { a: 0, k: [0, 0, 0], ix: 1 },
                s: { a: 0, k: [100, 100, 100], ix: 6 }
              },
              ao: 0,
              shapes: [
                {
                  ty: "gr",
                  it: [
                    {
                      ty: "rc",
                      d: 1,
                      s: { 
                        a: 1,
                        k: [
                          { t: 0, s: [10, 20] },
                          { t: 120, s: [80, 20] }
                        ],
                        ix: 2 
                      },
                      p: { a: 0, k: [0, 0], ix: 3 },
                      r: { a: 0, k: 10, ix: 4 },
                      nm: "Progress Fill"
                    },
                    {
                      ty: "fl",
                      c: { a: 0, k: [0, 0.855, 0.698, 1], ix: 4 },
                      o: { a: 0, k: 100, ix: 5 },
                      nm: "Progress Color"
                    },
                    {
                      ty: "tr",
                      p: { a: 0, k: [0, 0], ix: 2 },
                      a: { a: 0, k: [0, 0], ix: 1 },
                      s: { a: 0, k: [100, 100], ix: 3 },
                      r: { a: 0, k: 0, ix: 6 },
                      o: { a: 0, k: 100, ix: 7 }
                    }
                  ],
                  nm: "Progress Group"
                }
              ],
              ip: 0,
              op: 120,
              st: 0,
              bm: 0
            }
          ]
        };

      case 'Counter':
        return {
          ...baseAnimation,
          layers: [
            {
              ddd: 0,
              ind: 1,
              ty: 4,
              nm: "Counter Pulse",
              sr: 1,
              ks: {
                o: { a: 0, k: 100, ix: 11 },
                r: { a: 0, k: 0, ix: 10 },
                p: { a: 0, k: [100, 100, 0], ix: 2 },
                a: { a: 0, k: [0, 0, 0], ix: 1 },
                s: { 
                  a: 1,
                  k: [
                    { t: 0, s: [100, 100, 100] },
                    { t: 20, s: [120, 120, 100] },
                    { t: 40, s: [100, 100, 100] },
                    { t: 60, s: [120, 120, 100] },
                    { t: 80, s: [100, 100, 100] }
                  ],
                  ix: 6 
                }
              },
              ao: 0,
              shapes: [
                {
                  ty: "gr",
                  it: [
                    {
                      ty: "el",
                      d: 1,
                      s: { a: 0, k: [60, 60], ix: 2 },
                      p: { a: 0, k: [0, 0], ix: 3 },
                      nm: "Counter Circle"
                    },
                    {
                      ty: "fl",
                      c: { 
                        a: 1,
                        k: [
                          { t: 0, s: [0, 0.314, 0.376, 1] },
                          { t: 40, s: [0, 0.855, 0.698, 1] },
                          { t: 80, s: [0, 0.314, 0.376, 1] }
                        ],
                        ix: 4 
                      },
                      o: { a: 0, k: 100, ix: 5 },
                      nm: "Counter Fill"
                    },
                    {
                      ty: "tr",
                      p: { a: 0, k: [0, 0], ix: 2 },
                      a: { a: 0, k: [0, 0], ix: 1 },
                      s: { a: 0, k: [100, 100], ix: 3 },
                      r: { a: 0, k: 0, ix: 6 },
                      o: { a: 0, k: 100, ix: 7 }
                    }
                  ],
                  nm: "Counter Group"
                }
              ],
              ip: 0,
              op: 120,
              st: 0,
              bm: 0
            }
          ]
        };

      default:
        return {
          ...baseAnimation,
          layers: [
            {
              ddd: 0,
              ind: 1,
              ty: 4,
              nm: "Generic Animation",
              sr: 1,
              ks: {
                o: { a: 0, k: 100, ix: 11 },
                r: { a: 0, k: 0, ix: 10 },
                p: { a: 0, k: [100, 100, 0], ix: 2 },
                a: { a: 0, k: [0, 0, 0], ix: 1 },
                s: { 
                  a: 1,
                  k: [
                    { t: 0, s: [80, 80, 100] },
                    { t: 60, s: [120, 120, 100] },
                    { t: 120, s: [80, 80, 100] }
                  ],
                  ix: 6 
                }
              },
              ao: 0,
              shapes: [
                {
                  ty: "gr",
                  it: [
                    {
                      ty: "rc",
                      d: 1,
                      s: { a: 0, k: [60, 60], ix: 2 },
                      p: { a: 0, k: [0, 0], ix: 3 },
                      r: { a: 0, k: 15, ix: 4 },
                      nm: "Rectangle"
                    },
                    {
                      ty: "fl",
                      c: { a: 0, k: [0, 0.314, 0.376, 1], ix: 4 },
                      o: { a: 0, k: 100, ix: 5 },
                      nm: "Fill"
                    },
                    {
                      ty: "tr",
                      p: { a: 0, k: [0, 0], ix: 2 },
                      a: { a: 0, k: [0, 0], ix: 1 },
                      s: { a: 0, k: [100, 100], ix: 3 },
                      r: { a: 0, k: 0, ix: 6 },
                      o: { a: 0, k: 100, ix: 7 }
                    }
                  ],
                  nm: "Rectangle Group"
                }
              ],
              ip: 0,
              op: 120,
              st: 0,
              bm: 0
            }
          ]
        };
    }
  };

  // Export animation as Lottie JSON
  const exportAnimationAsLottie = async (animationName: string) => {
    setIsExporting(true);
    setExportProgress(0);
    
    try {
      // Simulate export progress
      const progressInterval = setInterval(() => {
        setExportProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return prev;
          }
          return prev + 10;
        });
      }, 200);

      // Generate the specific Lottie animation
      const lottieData = generateLottieAnimation(animationName);

      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setExportProgress(100);
      
      // Create download
      const blob = new Blob([JSON.stringify(lottieData, null, 2)], { 
        type: 'application/json' 
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `parkin-${animationName.toLowerCase().replace(/\s+/g, '-')}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      setTimeout(() => {
        setIsExporting(false);
        setExportProgress(0);
        setShowExportModal(false);
      }, 1000);
      
    } catch (error) {
      console.error('Export failed:', error);
      setIsExporting(false);
      setExportProgress(0);
    }
  };

  // Export animation as PNG (using html2canvas)
  const exportAnimationAsPng = async (animationName: string) => {
    setIsExporting(true);
    setExportProgress(0);
    
    try {
      const element = animationRefs.current[animationName];
      if (!element) return;
      
      setExportProgress(50);
      
      // Capture the animation element
      const canvas = await html2canvas(element, {
        backgroundColor: null,
        scale: 2,
        useCORS: true
      });
      
      setExportProgress(100);
      
      // Convert to blob and download
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `parkin-${animationName.toLowerCase().replace(/\s+/g, '-')}.png`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
        }
      });
      
      setTimeout(() => {
        setIsExporting(false);
        setExportProgress(0);
        setShowExportModal(false);
      }, 1000);
      
    } catch (error) {
      console.error('Export failed:', error);
      setIsExporting(false);
      setExportProgress(0);
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const buttonVariants = {
    hover: { scale: 1.02 },
    tap: { scale: 0.98 }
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
              Micro-Animations Demo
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
            Interactive Micro-Animations
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl">
            Explore various micro-animations that enhance user experience through delightful interactions.
          </p>
        </motion.div>

        {/* Animation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Heart Like Animation */}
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
              <motion.button
                className="group relative p-4 transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: isLiked ? 0 : 3 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsLiked(!isLiked)}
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
                      isLiked ? 'text-red-500 fill-red-500 drop-shadow-lg' : 'text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300'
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
              </motion.button>
            </div>
            <div className="text-center mt-4">
              <motion.p 
                className="text-sm font-bold"
                animate={{ 
                  color: isLiked ? "#EF4444" : "#6B7280"
                }}
              >
                {isLiked ? "❤️ Liked!" : "Click to like"}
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
              <motion.button
                className="group relative p-4 transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: isStarred ? 0 : -3 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsStarred(!isStarred)}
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
                      isStarred ? 'text-yellow-500 fill-yellow-500 drop-shadow-lg filter brightness-110' : 'text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300'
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
              </motion.button>
            </div>
            <div className="text-center mt-4">
              <motion.p 
                className="text-sm font-bold"
                animate={{ 
                  color: isStarred ? "#EAB308" : "#6B7280"
                }}
              >
                {isStarred ? "⭐ Starred!" : "Click to rate"}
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
              <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-8 mb-6 border-2 border-gray-100 dark:border-gray-600 shadow-inner">
                <motion.div
                  className="text-6xl font-black text-primary-400 mb-3"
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
                  Current Value
                </div>
              </div>
              <div className="flex justify-center items-center space-x-6">
                <motion.button
                  className="group relative w-14 h-14 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-2xl shadow-lg border-2 border-gray-200 dark:border-gray-600 hover:border-red-300 dark:hover:border-red-500 transition-all duration-300"
                  whileHover={{ 
                    scale: 1.1,
                    backgroundColor: "#FEF2F2",
                    borderColor: "#FCA5A5",
                    boxShadow: "0 10px 30px rgba(239, 68, 68, 0.2)"
                  }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCounter(Math.max(0, counter - 1))}
                >
                  <span className="text-2xl font-bold group-hover:text-red-500 transition-colors">−</span>
                </motion.button>
                
                <div className="px-6 py-3 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600">
                  <div className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Controls
                  </div>
                </div>
                
                <motion.button
                  className="group relative w-14 h-14 bg-primary-400 text-white rounded-2xl shadow-lg border-2 border-primary-500 hover:border-secondary-400 transition-all duration-300"
                  whileHover={{ 
                    scale: 1.1,
                    backgroundColor: "#00C4A7", 
                    borderColor: "#00DAB2",
                    boxShadow: "0 10px 30px rgba(0, 218, 178, 0.3)"
                  }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCounter(counter + 1)}
                >
                  <span className="text-2xl font-bold">+</span>
                  <motion.div
                    className="absolute inset-0 rounded-2xl border-2 border-white/30"
                    animate={{
                      opacity: [0, 1, 0]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Loading Animation */}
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
              <motion.button
                className={`px-8 py-3 rounded-full font-bold text-sm transition-all duration-300 shadow-sm ${
                  isLoading 
                    ? 'bg-gray-200 dark:bg-gray-700 text-gray-500 cursor-not-allowed' 
                    : 'bg-primary-400 text-white'
                }`}
                whileHover={!isLoading ? { 
                  scale: 1.02,
                  backgroundColor: "#004A5C"
                } : {}}
                whileTap={!isLoading ? { 
                  scale: 0.98
                } : {}}
                onClick={handleLoadingDemo}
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
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Loader2 size={16} />
                    </motion.div>
                  )}
                  <span>{isLoading ? 'Loading...' : 'Start Loading'}</span>
                </motion.div>
              </motion.button>
              <p className="text-xs text-gray-500 mt-2">
                Shows loading states with spinner animation
              </p>
            </div>
          </motion.div>

          

          {/* Pulse Animation */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 0.5 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Pulse Effect
            </h3>
            <div className="flex justify-center">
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

          {/* Primary Button Demo */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 0.6 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Primary Button
            </h3>
            <div className="text-center">
              <motion.button
                className="px-8 py-3 bg-primary-400 text-white rounded-full font-bold text-sm transition-all duration-300 shadow-sm"
                whileHover={{ 
                  scale: 1.02,
                  backgroundColor: "#004A5C",
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.15)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 80, 96, 0.1)"
                }}
                onClick={handlePreloaderDemo}
              >
                <motion.div 
                  className="flex items-center justify-center"
                  whileHover={{ x: 2 }}
                  transition={{ duration: 0.2 }}
                >
                  <span>Primary button</span>
                </motion.div>
              </motion.button>
              <p className="text-xs text-gray-500 mt-2">
                Brand primary button with hover effects
              </p>
            </div>
          </motion.div>

          {/* Secondary Button Demo */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 0.7 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Secondary Button
            </h3>
            <div className="text-center">
              <motion.button
                className="px-8 py-3 text-primary-400 rounded-full font-bold text-sm transition-all duration-300 shadow-sm bg-[#E8F9F4]"
                whileHover={{ 
                  scale: 1.02,
                  backgroundColor: "#E6FFFA",
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.15)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 80, 96, 0.1)"
                }}
              >
                <motion.div 
                  className="flex items-center justify-center space-x-2"
                  whileHover={{ x: 2 }}
                  transition={{ duration: 0.2 }}
                >
                  <span>Secondary button</span>
                </motion.div>
              </motion.button>
              <p className="text-xs text-gray-500 mt-2">
                Brand secondary button with subtle effects
              </p>
            </div>
          </motion.div>

          {/* Outline Button Demo */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 0.75 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Outline Button
            </h3>
            <div className="text-center">
              <motion.button
                className="px-8 py-3 bg-transparent text-primary-400 rounded-full font-bold text-sm transition-all duration-300 border-2 border-primary-400"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.15)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 80, 96, 0.1)"
                }}
              >
                <motion.div 
                  className="flex items-center justify-center space-x-2"
                  whileHover={{ x: 2 }}
                  transition={{ duration: 0.2 }}
                >
                  <span>Outline button</span>
                </motion.div>
              </motion.button>
              <p className="text-xs text-gray-500 mt-2">
                Brand outline button with shadow and scale effects
              </p>
            </div>
          </motion.div>

          {/* Shopping Cart Animation */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 0.8 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Shopping Cart
            </h3>
            <div className="text-center">
              <motion.button
                className="relative px-6 py-3 bg-primary-400 text-white rounded-full font-bold text-sm shadow-sm"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                }}
                onClick={handleAddToCart}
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
              </motion.button>
              <p className="text-xs text-gray-500 mt-2">Items: {cartItems}</p>
            </div>
          </motion.div>

          {/* Download Progress */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 0.9 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Download Progress
            </h3>
            <div className="text-center">
              <motion.button
                className="px-6 py-3 bg-primary-400 text-white rounded-full font-bold text-sm shadow-sm flex items-center space-x-2 mx-auto"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                }}
                onClick={handleDownload}
                disabled={isDownloading}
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
              </motion.button>
            </div>
          </motion.div>

          {/* Finding Parking Loading */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 1.0 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Finding Parking
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              GPS-based loading with radar sweep animation
            </p>
            <div className="text-center space-y-4">
              <motion.button
                className="px-8 py-3 bg-primary-400 text-white rounded-full font-bold text-sm shadow-sm flex items-center space-x-2 mx-auto"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                }}
                onClick={handleFindingParking}
                disabled={isFindingParking}
              >
                <motion.div
                  animate={isFindingParking ? {
                    rotate: [0, 360]
                  } : {}}
                  transition={{
                    duration: 2,
                    repeat: isFindingParking ? Infinity : 0,
                    ease: "linear"
                  }}
                >
                  <Search size={16} />
                </motion.div>
                <span>{isFindingParking ? "Searching..." : "Find Parking"}</span>
                {isFindingParking && (
                  <motion.div
                    className="flex space-x-1"
                    animate={{
                      opacity: [1, 0.3, 1]
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity
                    }}
                  >
                    {[1, 2, 3].map((i) => (
                      <motion.div
                        key={i}
                        className="w-1.5 h-1.5 bg-white rounded-full"
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.4, 1, 0.4]
                        }}
                        transition={{
                          duration: 1.2,
                          repeat: Infinity,
                          delay: i * 0.3
                        }}
                      />
                    ))}
                  </motion.div>
                )}
              </motion.button>
              
              {/* Map Visualization with Magnifier */}
              {isFindingParking && (
                <motion.div
                  className="relative w-40 h-40 mx-auto bg-gray-100 rounded-full overflow-hidden"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  {/* Map Grid Pattern */}
                  <div className="absolute inset-0">
                    {/* Horizontal lines */}
                    {[0, 1, 2, 3].map((i) => (
                      <div
                        key={`h-${i}`}
                        className="absolute w-full h-px bg-gray-300"
                        style={{ top: `${25 * i}%` }}
                      />
                    ))}
                    {/* Vertical lines */}
                    {[0, 1, 2, 3, 4].map((i) => (
                      <div
                        key={`v-${i}`}
                        className="absolute h-full w-px bg-gray-300"
                        style={{ left: `${25 * i}%` }}
                      />
                    ))}
                  </div>
                  
                  {/* Parking Spots */}
                  {[
                    { x: 25, y: 25, available: true },
                    { x: 45, y: 35, available: false },
                    { x: 65, y: 30, available: true },
                    { x: 75, y: 55, available: false },
                    { x: 35, y: 65, available: true },
                    { x: 55, y: 70, available: true },
                    { x: 30, y: 45, available: false }
                  ].map((spot, index) => (
                    <motion.div
                      key={index}
                      className="absolute"
                      style={{ 
                        left: `${spot.x}%`, 
                        top: `${spot.y}%`,
                        transform: 'translate(-50%, -50%)'
                      }}
                      animate={{
                        scale: spot.available ? [1, 1.15, 1] : [1],
                        y: spot.available ? [0, -2, 0] : [0]
                      }}
                      transition={{
                        duration: 2,
                        repeat: spot.available ? Infinity : 0,
                        delay: index * 0.3
                      }}
                    >
                      <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path 
                          d="M5.37142 3.58668C6.59404 2.35921 8.25168 1.66872 9.98072 1.66666C11.7098 1.66872 13.3674 2.35921 14.59 3.58668C15.8126 4.81416 16.5004 6.47837 16.5025 8.21428C16.5025 13.6232 10.5736 18.0485 10.3212 18.2258C10.2213 18.2958 10.1025 18.3333 9.98072 18.3333C9.85895 18.3333 9.74011 18.2958 9.64028 18.2258C9.38784 18.0485 3.45898 13.8167 3.45898 8.21428C3.46104 6.47837 4.1488 4.81416 5.37142 3.58668Z" 
                          fill={spot.available ? "#00DAB2" : "#EF4444"}
                        />
                        <rect x="4.16602" y="2.5" width="11.6667" height="11.6667" rx="5.83333" fill="white"/>
                        <path d="M8.55921 12.5H7.08398V4.16669H10.0344C12.0164 4.16669 12.8948 5.42795 12.8948 6.93696C12.8948 8.44597 12.0164 9.71849 10.0344 9.71849H8.55921V12.5ZM8.55921 8.29957H10.0344C11.0142 8.29957 11.4308 7.69146 11.4308 6.94822C11.4308 6.20498 11.0142 5.58561 10.0344 5.58561H8.55921V8.29957Z" fill="black"/>
                      </svg>
                    </motion.div>
                  ))}
                  
                  {/* Magnifying Glass */}
                  <motion.div
                    className="absolute"
                    animate={{
                      x: [20, 120, 120, 20, 20],
                      y: [16, 16, 100, 100, 16]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    style={{ transformOrigin: 'center' }}
                  >
                    {/* Magnifier lens */}
                    <div className="relative w-8 h-8 border-2 border-primary-400 rounded-full bg-white/90 shadow-lg">
                      {/* Magnified area glow */}
                      <motion.div
                        className="absolute inset-1 rounded-full bg-primary-400/15"
                        animate={{
                          opacity: [0.3, 0.7, 0.3]
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity
                        }}
                      />
                    </div>
                    
                    {/* Magnifier handle */}
                    <div 
                      className="absolute w-4 h-1 bg-primary-400 rounded-full"
                      style={{
                        top: '22px',
                        left: '22px',
                        transform: 'rotate(45deg)',
                        transformOrigin: 'left center'
                      }}
                    />
                  </motion.div>
                  
                  {/* Search ripples */}
                  <motion.div
                    className="absolute inset-0"
                    animate={{
                      opacity: [0.3, 0.1, 0.3]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity
                    }}
                  >
                    {[1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="absolute w-4 h-4 border border-primary-400/40 rounded-full"
                        style={{
                          left: '60%',
                          top: '30%',
                          transform: 'translate(-50%, -50%)'
                        }}
                        animate={{
                          scale: [0.5, 2],
                          opacity: [0.6, 0]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.5
                        }}
                      />
                    ))}
                  </motion.div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Processing Payment Loading */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 1.1 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Processing Payment
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Secure payment processing with card animation
            </p>
            <div className="text-center space-y-4">
              <motion.button
                className="px-8 py-3 bg-secondary-400 text-white rounded-full font-bold text-sm shadow-sm flex items-center space-x-2 mx-auto"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 218, 178, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 218, 178, 0.15)"
                }}
                onClick={handlePaymentProcessing}
                disabled={isProcessingPayment}
              >
                <motion.div
                  animate={isProcessingPayment ? {
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  } : {}}
                  transition={{
                    duration: 0.8,
                    repeat: isProcessingPayment ? Infinity : 0
                  }}
                >
                  <CreditCard size={16} />
                </motion.div>
                <span>{isProcessingPayment ? "Processing..." : "Process Payment"}</span>
                {isProcessingPayment && (
                  <motion.div
                    className="w-2 h-2 bg-white rounded-full"
                    animate={{
                      opacity: [1, 0.3, 1],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity
                    }}
                  />
                )}
              </motion.button>
              
              {/* Payment Progress Bars */}
              {isProcessingPayment && (
                <motion.div
                  className="space-y-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                >
                  {[
                    { label: "Validating", delay: 0 },
                    { label: "Authorizing", delay: 1 },
                    { label: "Confirming", delay: 2 }
                  ].map((step, index) => (
                    <motion.div
                      key={step.label}
                      className="flex items-center space-x-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: step.delay }}
                    >
                      <div className="text-xs text-gray-500 w-20 text-left">{step.label}</div>
                      <div className="flex-1 bg-gray-200 rounded-full h-1.5 overflow-hidden">
                        <motion.div
                          className="h-full bg-secondary-400 rounded-full"
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{
                            duration: 1,
                            delay: step.delay,
                            ease: "easeInOut"
                          }}
                        />
                      </div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: step.delay + 1 }}
                      >
                        <Check size={12} className="text-secondary-400" />
                      </motion.div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Connecting to Spot Loading */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 1.2 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Connecting to Spot
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Establishing connection with smart parking sensor
            </p>
            <div className="text-center space-y-4">
              <motion.button
                className="px-8 py-3 bg-gray-600 text-white rounded-full font-bold text-sm shadow-sm flex items-center space-x-2 mx-auto"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(75, 85, 99, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(75, 85, 99, 0.15)"
                }}
                onClick={handleConnectingToSpot}
                disabled={isConnectingToSpot}
              >
                <motion.div
                  animate={isConnectingToSpot ? {
                    scale: [1, 1.2, 1]
                  } : {}}
                  transition={{
                    duration: 1.5,
                    repeat: isConnectingToSpot ? Infinity : 0
                  }}
                >
                  <Link2 size={16} />
                </motion.div>
                <span>{isConnectingToSpot ? "Connecting..." : "Connect to Spot"}</span>
                {isConnectingToSpot && (
                  <motion.div
                    className="flex items-center space-x-1"
                  >
                    {[1, 2, 3, 4].map((i) => (
                      <motion.div
                        key={i}
                        className="w-1 h-4 bg-white rounded-full"
                        animate={{
                          scaleY: [1, 0.3, 1],
                          opacity: [0.3, 1, 0.3]
                        }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          delay: i * 0.1
                        }}
                      />
                    ))}
                  </motion.div>
                )}
              </motion.button>
              
              {/* WiFi Connection Animation */}
              {isConnectingToSpot && (
                <motion.div
                  className="relative w-20 h-16 mx-auto"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  {/* WiFi Icon Base */}
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2">
                    <Wifi size={20} className="text-gray-400" />
                  </div>
                  
                  {/* Connection Waves */}
                  {[1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      className="absolute bottom-2 left-1/2 transform -translate-x-1/2"
                      style={{
                        width: `${20 + i * 8}px`,
                        height: `${10 + i * 4}px`,
                        border: '2px solid',
                        borderRadius: '50% 50% 0 0',
                        borderBottom: 'none'
                      }}
                      animate={{
                        borderColor: ['rgba(75, 85, 99, 0.2)', 'rgba(75, 85, 99, 0.8)', 'rgba(75, 85, 99, 0.2)']
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: i * 0.3
                      }}
                    />
                  ))}
                  
                  {/* Connection Success Indicator */}
                  <motion.div
                    className="absolute top-0 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-green-500 rounded-full"
                    animate={{
                      scale: [0, 1, 0],
                      opacity: [0, 1, 0]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: 1
                    }}
                  />
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Reserving Spot Loading */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 1.3 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Reserving Spot
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Securing your parking spot with countdown timer
            </p>
            <div className="text-center space-y-4">
              <motion.button
                className="px-8 py-3 bg-yellow-500 text-white rounded-full font-bold text-sm shadow-sm flex items-center space-x-2 mx-auto"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(234, 179, 8, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(234, 179, 8, 0.15)"
                }}
                onClick={handleReservingSpot}
                disabled={isReservingSpot}
              >
                <motion.div
                  animate={isReservingSpot ? {
                    rotate: [0, 10, -10, 0]
                  } : {}}
                  transition={{
                    duration: 0.5,
                    repeat: isReservingSpot ? Infinity : 0
                  }}
                >
                  <BookmarkPlus size={16} />
                </motion.div>
                <span>{isReservingSpot ? "Reserving..." : "Reserve Spot"}</span>
                {isReservingSpot && (
                  <motion.div
                    className="flex items-center space-x-1"
                  >
                    <Clock size={14} className="text-white" />
                    <motion.span
                      className="text-xs"
                      animate={{
                        opacity: [1, 0.5, 1]
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity
                      }}
                    >
                      0:15
                    </motion.span>
                  </motion.div>
                )}
              </motion.button>
              
              {/* Reservation Progress */}
              {isReservingSpot && (
                <motion.div
                  className="space-y-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                >
                  {/* Circular Progress Ring */}
                  <div className="relative w-20 h-20 mx-auto">
                    <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 80 80">
                      {/* Background circle */}
                      <circle
                        cx="40"
                        cy="40"
                        r="35"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                        className="text-gray-200"
                      />
                      {/* Progress circle */}
                      <motion.circle
                        cx="40"
                        cy="40"
                        r="35"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                        className="text-yellow-500"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{
                          duration: 4,
                          ease: "easeInOut"
                        }}
                        style={{
                          strokeDasharray: "220",
                          strokeDashoffset: "220"
                        }}
                      />
                    </svg>
                    {/* Center countdown */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        className="text-center"
                        animate={{
                          scale: [1, 1.05, 1]
                        }}
                        transition={{
                          duration: 1,
                          repeat: Infinity
                        }}
                      >
                        <div className="text-lg font-bold text-yellow-600">15</div>
                        <div className="text-xs text-gray-500">sec</div>
                      </motion.div>
                    </div>
                  </div>
                  
                  {/* Reservation Status */}
                  <motion.div
                    className="bg-yellow-50 rounded-lg p-3 border border-yellow-200"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <div className="flex items-center justify-center space-x-2">
                      <motion.div
                        animate={{
                          scale: [1, 1.2, 1]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity
                        }}
                      >
                        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path 
                            d="M5.37142 3.58668C6.59404 2.35921 8.25168 1.66872 9.98072 1.66666C11.7098 1.66872 13.3674 2.35921 14.59 3.58668C15.8126 4.81416 16.5004 6.47837 16.5025 8.21428C16.5025 13.6232 10.5736 18.0485 10.3212 18.2258C10.2213 18.2958 10.1025 18.3333 9.98072 18.3333C9.85895 18.3333 9.74011 18.2958 9.64028 18.2258C9.38784 18.0485 3.45898 13.8167 3.45898 8.21428C3.46104 6.47837 4.1488 4.81416 5.37142 3.58668Z" 
                            fill="#EAB308"
                          />
                          <rect x="4.16602" y="2.5" width="11.6667" height="11.6667" rx="5.83333" fill="white"/>
                          <path d="M8.55921 12.5H7.08398V4.16669H10.0344C12.0164 4.16669 12.8948 5.42795 12.8948 6.93696C12.8948 8.44597 12.0164 9.71849 10.0344 9.71849H8.55921V12.5ZM8.55921 8.29957H10.0344C11.0142 8.29957 11.4308 7.69146 11.4308 6.94822C11.4308 6.20498 11.0142 5.58561 10.0344 5.58561H8.55921V8.29957Z" fill="black"/>
                        </svg>
                      </motion.div>
                      <div className="text-center">
                        <p className="text-xs font-bold text-yellow-800">Spot A-23 Reserved</p>
                        <p className="text-xs text-yellow-600">Hold expires in 15 seconds</p>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Static Notification Demo */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 1.0 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Notification Design
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Static demo of the enhanced parking notification
            </p>
            
            {/* Static Notification Demo */}
            <div className="relative">
              <motion.div
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden max-w-sm mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                {/* Header with icon and close button */}
                <div className="flex items-center justify-between p-3 pb-1">
                  <div className="flex items-center space-x-2">
                    <motion.div
                      animate={{
                        scale: [1, 1.15, 1]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <svg width="32" height="32" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.37142 3.58668C6.59404 2.35921 8.25168 1.66872 9.98072 1.66666C11.7098 1.66872 13.3674 2.35921 14.59 3.58668C15.8126 4.81416 16.5004 6.47837 16.5025 8.21428C16.5025 13.6232 10.5736 18.0485 10.3212 18.2258C10.2213 18.2958 10.1025 18.3333 9.98072 18.3333C9.85895 18.3333 9.74011 18.2958 9.64028 18.2258C9.38784 18.0485 3.45898 13.8167 3.45898 8.21428C3.46104 6.47837 4.1488 4.81416 5.37142 3.58668Z" fill="#3ABA71"/>
                        <rect x="4.16602" y="2.5" width="11.6667" height="11.6667" rx="5.83333" fill="white"/>
                        <path d="M8.55921 12.5H7.08398V4.16669H10.0344C12.0164 4.16669 12.8948 5.42795 12.8948 6.93696C12.8948 8.44597 12.0164 9.71849 10.0344 9.71849H8.55921V12.5ZM8.55921 8.29957H10.0344C11.0142 8.29957 11.4308 7.69146 11.4308 6.94822C11.4308 6.20498 11.0142 5.58561 10.0344 5.58561H8.55921V8.29957Z" fill="black"/>
                      </svg>
                    </motion.div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                        Parking Alert
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Zone A - Level 2
                      </p>
                    </div>
                  </div>
                  <motion.button
                    className="w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400"
                    whileHover={{ scale: 1.1, backgroundColor: "#F3F4F6" }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X size={12} />
                  </motion.button>
                </div>

                {/* Content */}
                <div className="px-3 pb-3">
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                    Please select a parking zone to schedule vehicle parking.
                  </p>
                  
                  {/* Action buttons */}
                  <div className="flex space-x-2">
                    <motion.button
                      className="flex-1 px-3 py-2 bg-primary-400 text-white rounded-lg text-xs font-bold"
                      whileHover={{ 
                        scale: 1.02,
                        boxShadow: "0 4px 15px rgba(0, 80, 96, 0.25)"
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Select Zone
                    </motion.button>
                    <motion.button
                      className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-xs font-bold"
                      whileHover={{ 
                        scale: 1.02,
                        backgroundColor: "#F9FAFB"
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Dismiss
                    </motion.button>
                  </div>
                </div>

                {/* Progress indicator */}
                <motion.div
                  className="h-1 bg-secondary-400"
                  initial={{ width: "100%" }}
                  animate={{ width: "0%" }}
                  transition={{ duration: 8, ease: "linear", repeat: Infinity }}
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Interactive Notification Demo */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 1.1 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Interactive Notification
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Click to trigger the actual notification animation
            </p>
            <div className="text-center">
              <motion.button
                className="px-8 py-3 bg-primary-400 text-white rounded-full font-bold text-sm shadow-sm flex items-center space-x-2 mx-auto"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                }}
                onClick={handleNotification}
              >
                <motion.div
                  animate={showNotification ? { 
                    rotate: [0, -15, 15, -15, 15, 0],
                    scale: [1, 1.1, 1]
                  } : {}}
                  transition={{ duration: 0.6 }}
                >
                  <Bell size={18} />
                </motion.div>
                <span>Show Parking Alert</span>
              </motion.button>
              <p className="text-xs text-gray-500 mt-3">
                Triggers notification with slide-in animation
              </p>
            </div>
          </motion.div>

          {/* Toggle Switch */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover"
            transition={{ duration: 0.3, delay: 1.1 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Toggle Switch
            </h3>
            <div className="text-center">
              <motion.button
                className={`relative w-16 h-8 rounded-full p-1 transition-colors duration-300 ${
                  isToggled ? 'bg-secondary-400' : 'bg-gray-300'
                }`}
                onClick={() => setIsToggled(!isToggled)}
              >
                <motion.div
                  className="w-6 h-6 bg-white rounded-full shadow-lg"
                  animate={{ x: isToggled ? 32 : 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </motion.button>
              <p className="text-xs text-gray-500 mt-2">
                {isToggled ? 'On' : 'Off'}
              </p>
            </div>
          </motion.div>

          {/* Expandable Card */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 1.2 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Expandable Card
            </h3>
            <div className="text-center">
              <motion.button
                className="px-6 py-3 bg-primary-400 text-white rounded-full font-bold text-sm shadow-sm flex items-center space-x-2 mx-auto"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                }}
                onClick={() => setIsExpanded(!isExpanded)}
              >
                <span>{isExpanded ? 'Collapse' : 'Expand'}</span>
                <motion.div
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ArrowRight size={18} />
                </motion.div>
              </motion.button>
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-4 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg"
                  >
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      This content is revealed with smooth expansion animation!
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Floating Action Button */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover"
            transition={{ duration: 0.3, delay: 1.3 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Floating Action
            </h3>
            <div className="text-center">
              <motion.button
                className="w-14 h-14 bg-secondary-400 text-white rounded-full shadow-lg relative"
                whileHover={{ 
                  scale: 1.1,
                  boxShadow: "0 10px 20px rgba(0, 218, 178, 0.3)"
                }}
                whileTap={{ scale: 0.9 }}
                animate={{ 
                  y: [0, -10, 0],
                }}
                transition={{ 
                  y: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                }}
              >
                <Share2 size={24} className="mx-auto" />
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-secondary-300"
                  animate={{ 
                    scale: [1, 1.5, 1],
                    opacity: [1, 0, 1]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.button>
            </div>
          </motion.div>

          {/* Morphing Button */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 1.4 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Morphing Button
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Click to watch the button transform into a circle with smooth animations
            </p>
            <div className="text-center">
              <motion.button
                className="bg-primary-400 text-white font-bold text-sm shadow-sm overflow-hidden relative border-none outline-none"
                initial={{ 
                  width: "120px",
                  height: "48px",
                  borderRadius: "24px"
                }}
                animate={{ 
                  width: isMorphed ? "48px" : "120px",
                  height: "48px",
                  borderRadius: isMorphed ? "50%" : "24px"
                }}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                }}
                transition={{ 
                  duration: 0.6,
                  ease: [0.4, 0, 0.2, 1]
                }}
                onClick={handleMorphButton}
              >
                <motion.div
                  className="absolute inset-0 bg-secondary-400"
                  initial={{ x: "-100%" }}
                  animate={{ 
                    x: isMorphed ? "0%" : "-100%"
                  }}
                  transition={{ duration: 0.4, delay: isMorphed ? 0.2 : 0 }}
                />
                <motion.span 
                  className="relative z-10 flex items-center justify-center h-full"
                  animate={{ 
                    opacity: isMorphed ? 0 : 1,
                    scale: isMorphed ? 0.5 : 1
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {isMorphed ? "✓" : "Click Me"}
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
            </div>
          </motion.div>

          {/* Form Submission Loading */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 1.5 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Form Submission
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Submit with loading animation and success feedback
            </p>
            <div className="text-center">
              <motion.button
                className="px-6 py-3 bg-primary-400 text-white rounded-full font-bold text-sm shadow-sm flex items-center space-x-2 mx-auto"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                }}
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                <AnimatePresence mode="wait">
                  {isSubmitting ? (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center space-x-2"
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      />
                      <span>Submitting...</span>
                    </motion.div>
                  ) : (
                    <motion.span
                      key="submit"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      Submit Form
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </motion.div>

          {/* File Upload Progress */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 1.6 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              File Upload
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Upload with animated progress bar
            </p>
            <div className="text-center space-y-4">
              <motion.button
                className="px-6 py-3 bg-secondary-400 text-white rounded-full font-bold text-sm shadow-sm"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 218, 178, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 218, 178, 0.15)"
                }}
                onClick={handleUpload}
                disabled={isUploading}
              >
                {isUploading ? `Uploading... ${uploadProgress}%` : 'Upload File'}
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

          {/* Connection Status */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 1.7 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Connection Status
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Animated connection indicator with pulse effects
            </p>
            <div className="text-center">
              <motion.button
                className="px-6 py-3 bg-primary-400 text-white rounded-full font-bold text-sm shadow-sm flex items-center space-x-2 mx-auto"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                }}
                onClick={handleConnect}
              >
                <motion.div
                  className={`w-3 h-3 rounded-full ${isConnecting ? 'bg-yellow-400' : 'bg-green-400'}`}
                  animate={isConnecting ? { 
                    scale: [1, 1.2, 1],
                    opacity: [1, 0.7, 1]
                  } : {}}
                  transition={{ duration: 0.8, repeat: isConnecting ? Infinity : 0 }}
                />
                <span>{isConnecting ? 'Connecting...' : 'Connect'}</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Payment Processing */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 1.8 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Payment Processing
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Secure payment animation with multiple loading stages
            </p>
            <div className="text-center">
              <motion.button
                className="px-6 py-3 bg-secondary-400 text-white rounded-full font-bold text-sm shadow-sm flex items-center space-x-2 mx-auto"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 218, 178, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 218, 178, 0.15)"
                }}
                onClick={handlePayment}
                disabled={isPaymentProcessing}
              >
                <AnimatePresence mode="wait">
                  {isPaymentProcessing ? (
                    <motion.div
                      key="processing"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center space-x-2"
                    >
                      <motion.div className="relative">
                        {/* Background wave effect */}
                        <motion.div
                          className="absolute -inset-2 rounded-full bg-white/20"
                          animate={{
                            scale: [1, 1.5, 1],
                            opacity: [0.3, 0.1, 0.3]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />
                        <motion.div
                          className="absolute -inset-1 rounded-full bg-white/30"
                          animate={{
                            scale: [1, 1.3, 1],
                            opacity: [0.5, 0.2, 0.5]
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 0.3
                          }}
                        />
                        {/* Shield icon */}
                        <motion.div
                          animate={{
                            y: [0, -2, 0],
                            scale: [1, 1.05, 1]
                          }}
                          transition={{
                            duration: 1.8,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        >
                          <Shield size={16} />
                        </motion.div>
                      </motion.div>
                      <span>Processing...</span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="pay"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center space-x-2"
                    >
                      <motion.div
                        whileHover={{ 
                          scale: 1.1,
                          y: [-1, 1, -1]
                        }}
                        transition={{ duration: 0.4 }}
                      >
                        <Wallet size={16} />
                      </motion.div>
                      <span>Pay Now</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </motion.div>

          {/* Payment Failed Animation */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 1.8 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Payment Failed
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Simulated payment failure with error animation
            </p>
            <div className="text-center">
              <motion.button
                className="relative px-8 py-3 bg-red-500 text-white rounded-full font-bold text-sm shadow-sm overflow-hidden"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(239, 68, 68, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(239, 68, 68, 0.15)"
                }}
                onClick={() => setIsPaymentFailed(!isPaymentFailed)}
              >
                <AnimatePresence mode="wait">
                  {isPaymentFailed ? (
                    <motion.div
                      key="failed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center space-x-2"
                    >
                      <motion.div
                        animate={{
                          x: [-2, 2, -2, 2, 0],
                          rotate: [-5, 5, -5, 5, 0]
                        }}
                        transition={{
                          duration: 0.5,
                          repeat: 2,
                          ease: "easeInOut"
                        }}
                      >
                        <AlertCircle size={16} />
                      </motion.div>
                      <span>Payment Failed</span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="retry"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center space-x-2"
                    >
                      <motion.div
                        whileHover={{ 
                          scale: 1.1,
                          rotate: [0, -10, 10, 0]
                        }}
                        transition={{ duration: 0.4 }}
                      >
                        <CreditCard size={16} />
                      </motion.div>
                      <span>Retry Payment</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Error shake effect */}
                <AnimatePresence>
                  {isPaymentFailed && (
                    <motion.div
                      className="absolute inset-0 bg-red-600/20 rounded-full"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ 
                        scale: [0, 1.1, 1],
                        opacity: [0, 0.8, 0]
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ 
                        duration: 0.8,
                        delay: 0.2
                      }}
                    />
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </motion.div>

          {/* Payment Success Animation */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 1.9 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Payment Success
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Successful payment confirmation with celebration animation
            </p>
            <div className="text-center">
              <motion.button
                className="relative px-8 py-3 bg-secondary-400 text-white rounded-full font-bold text-sm shadow-sm overflow-hidden"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 218, 178, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 218, 178, 0.15)"
                }}
                onClick={() => setIsPaymentSuccess(!isPaymentSuccess)}
              >
                <AnimatePresence mode="wait">
                  {isPaymentSuccess ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center space-x-2"
                    >
                      <motion.div
                        animate={{
                          scale: [1, 1.2, 1],
                          rotate: [0, 360]
                        }}
                        transition={{
                          duration: 0.6,
                          ease: "easeInOut"
                        }}
                      >
                        <Check size={16} />
                      </motion.div>
                      <span>Payment Successful</span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="pay"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center space-x-2"
                    >
                      <motion.div
                        whileHover={{ 
                          scale: 1.1,
                          y: [-1, 1, -1]
                        }}
                        transition={{ duration: 0.4 }}
                      >
                        <CreditCard size={16} />
                      </motion.div>
                      <span>Complete Payment</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Success celebration effect */}
                <AnimatePresence>
                  {isPaymentSuccess && (
                    <>
                      <motion.div
                        className="absolute inset-0 bg-secondary-400/30 rounded-full"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ 
                          scale: [0, 1.5],
                          opacity: [0, 0.6, 0]
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ 
                          duration: 0.8,
                          delay: 0.1
                        }}
                      />
                      <motion.div
                        className="absolute inset-0 bg-secondary-400/20 rounded-full"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ 
                          scale: [0, 2],
                          opacity: [0, 0.4, 0]
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ 
                          duration: 1,
                          delay: 0.3
                        }}
                      />
                    </>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </motion.div>

          {/* Ripple Effect Button */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 1.9 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Ripple Effect
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Click anywhere on the button to create ripple animations
            </p>
            <div className="text-center">
              <motion.button
                className="relative px-8 py-4 bg-primary-400 text-white rounded-full font-bold text-sm shadow-sm overflow-hidden"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                }}
                onClick={handleRippleClick}
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <Mouse size={16} />
                  <span>Click Me</span>
                </span>
                {ripples.map((ripple) => (
                  <motion.div
                    key={ripple.id}
                    className="absolute bg-white/30 rounded-full pointer-events-none"
                    style={{
                      left: ripple.x - 25,
                      top: ripple.y - 25,
                      width: 50,
                      height: 50,
                    }}
                    initial={{ scale: 0, opacity: 1 }}
                    animate={{ scale: 4, opacity: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                ))}
              </motion.button>
            </div>
          </motion.div>

          {/* Magnetic Button */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 2.0 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Magnetic Button
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Hover around the button to see magnetic attraction effect
            </p>
            <div className="text-center">
              <motion.div
                className="inline-block p-4"
                onMouseMove={handleMagnetMove}
                onMouseLeave={handleMagnetLeave}
              >
                <motion.button
                  className="px-6 py-3 bg-secondary-400 text-white rounded-full font-bold text-sm shadow-sm flex items-center space-x-2"
                  animate={{ 
                    x: magnetPosition.x, 
                    y: magnetPosition.y 
                  }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 300, 
                    damping: 30 
                  }}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 8px 25px rgba(0, 218, 178, 0.25)"
                  }}
                >
                  <Move3D size={16} />
                  <span>Magnetic</span>
                </motion.button>
              </motion.div>
            </div>
          </motion.div>

          {/* Sound Wave Animation */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 2.1 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Sound Wave
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Animated sound wave bars with dynamic height changes
            </p>
            <div className="text-center">
              <motion.button
                className="px-6 py-3 bg-primary-400 text-white rounded-full font-bold text-sm shadow-sm flex items-center space-x-2 mx-auto"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                }}
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
              >
                <Volume2 size={16} />
                <div className="flex items-end space-x-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <motion.div
                      key={i}
                      className="w-1 bg-white rounded-full"
                      animate={{
                        height: isHovered ? [8, 16, 12, 20, 8] : [8, 8, 8, 8, 8]
                      }}
                      transition={{
                        duration: 0.5,
                        repeat: isHovered ? Infinity : 0,
                        delay: i * 0.1,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                </div>
                <span>Audio</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Slide to Unlock */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 2.2 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Slide to Pay
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Drag the slider to complete payment with smooth progress tracking
            </p>
            <div className="text-center">
              <div className="relative bg-gray-200 rounded-full h-12 w-64 mx-auto overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-secondary-400 rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: `${slideValue}%` }}
                  transition={{ duration: 0.1 }}
                />
                <motion.div
                  className="absolute left-1 top-1 w-10 h-10 bg-white rounded-full shadow-lg cursor-grab active:cursor-grabbing flex items-center justify-center z-10"
                  drag="x"
                  dragConstraints={{ left: 0, right: 212 }}
                  dragElastic={0}
                  animate={{ x: slideValue === 100 ? 212 : slideValue * 2.12 }}
                  onDrag={(_, info) => {
                    const maxDistance = 212;
                    const progress = Math.max(0, Math.min(100, (info.offset.x / maxDistance) * 100));
                    setSlideValue(progress);
                  }}
                  onDragEnd={(_, info) => {
                    const maxDistance = 212;
                    const progress = (info.offset.x / maxDistance) * 100;
                    if (progress < 80) {
                      setSlideValue(0);
                    } else {
                      setSlideValue(100);
                      setTimeout(() => setSlideValue(0), 1500);
                    }
                  }}
                  whileDrag={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  <ArrowRight size={16} className="text-primary-400" />
                </motion.div>
                <div className="absolute inset-0 flex items-center justify-center text-gray-600 text-sm font-bold pointer-events-none">
                  {slideValue > 80 ? "Paid successfully!" : "Slide to pay"}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Fingerprint Scanner */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 2.3 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Biometric Scanner
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Simulated fingerprint scanner with scanning animation
            </p>
            <div className="text-center">
              <motion.button
                className="relative px-6 py-6 bg-primary-400 text-white rounded-full font-bold text-sm shadow-sm"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 80, 96, 0.15)"
                }}
                onClick={() => setIsToggled(!isToggled)}
              >
                <motion.div
                  className="relative"
                  animate={isToggled ? {
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  } : {}}
                  transition={{ 
                    duration: 2, 
                    repeat: isToggled ? Infinity : 0 
                  }}
                >
                  <Fingerprint size={24} />
                  {isToggled && (
                    <motion.div
                      className="absolute inset-0 border-2 border-white rounded-full"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [1, 0, 1]
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  )}
                </motion.div>
                <div className="mt-2 text-xs">
                  {isToggled ? "Scanning..." : "Touch ID"}
                </div>
              </motion.button>
            </div>
          </motion.div>

          {/* WiFi Signal Strength */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 2.4 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Signal Strength
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Animated WiFi signal bars with strength indicator
            </p>
            <div className="text-center">
              <motion.button
                className="px-6 py-3 bg-secondary-400 text-white rounded-full font-bold text-sm shadow-sm flex items-center space-x-2 mx-auto"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 218, 178, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 218, 178, 0.15)"
                }}
              >
                <div className="relative">
                  <Wifi size={16} />
                  <div className="absolute -right-6 top-0 flex items-end space-x-1">
                    {[1, 2, 3, 4].map((i) => (
                      <motion.div
                        key={i}
                        className="w-1 bg-white rounded-full"
                        animate={{
                          height: [2, 4, 6, 8][i - 1],
                          opacity: [0.3, 0.5, 0.8, 1]
                        }}
                        transition={{
                          duration: 0.5,
                          repeat: Infinity,
                          repeatType: "reverse",
                          delay: i * 0.2
                        }}
                      />
                    ))}
                  </div>
                </div>
                <span className="ml-4">Connected</span>
              </motion.button>
            </div>
          </motion.div>

          

          {/* QR Code Scanner */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 2.6 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              QR Code Scanner
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Scanning animation for parking spot verification
            </p>
            <div className="text-center">
              <motion.button
                className="px-8 py-3 bg-secondary-400 text-white rounded-full font-bold text-sm shadow-sm flex items-center space-x-2 mx-auto"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 218, 178, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(0, 218, 178, 0.15)"
                }}
                onClick={() => setIsScanning(!isScanning)}
              >
                <motion.div
                  className="relative"
                  animate={isScanning ? {
                    scale: [1, 1.1, 1]
                  } : {}}
                  transition={{
                    duration: 0.8,
                    repeat: isScanning ? Infinity : 0
                  }}
                >
                  <QrCode size={16} />
                  {isScanning && (
                    <motion.div
                      className="absolute inset-0 border-2 border-white rounded"
                      animate={{
                        scale: [1, 1.3],
                        opacity: [1, 0]
                      }}
                      transition={{
                        duration: 1.2,
                        repeat: Infinity,
                        ease: "easeOut"
                      }}
                    />
                  )}
                </motion.div>
                <span>{isScanning ? "Scanning..." : "Scan QR Code"}</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Enhanced Parking Timer */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 2.7 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Enhanced Parking Timer
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Advanced session timer with progress ring and warnings
            </p>
            
            <div className="text-center space-y-4">
              {/* Circular Progress Timer */}
              <div className="relative inline-block">
                <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 100 100">
                  {/* Background circle */}
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    stroke="currentColor"
                    strokeWidth="6"
                    fill="none"
                    className="text-gray-200 dark:text-gray-700"
                  />
                  {/* Progress circle */}
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="45"
                    stroke="currentColor"
                    strokeWidth="6"
                    fill="none"
                    className={timerWarning ? "text-red-500" : "text-primary-400"}
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ 
                      pathLength: isTimerActive ? getTimerProgress() / 100 : 0 
                    }}
                    transition={{ duration: 0.5 }}
                    style={{
                      pathLength: getTimerProgress() / 100,
                      strokeDasharray: "283", // 2 * π * 45
                      strokeDashoffset: `${283 * (1 - getTimerProgress() / 100)}`
                    }}
                  />
                </svg>
                
                {/* Timer display in center */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <motion.div
                      className={`text-lg font-bold ${timerWarning ? 'text-red-500' : 'text-gray-800 dark:text-white'}`}
                      animate={timerWarning ? {
                        scale: [1, 1.1, 1]
                      } : {}}
                      transition={{
                        duration: 0.5,
                        repeat: timerWarning ? Infinity : 0
                      }}
                    >
                      {isTimerActive ? formatTime(parkingTimer) : "00:00"}
                    </motion.div>
                    <div className="text-xs text-gray-500">
                      {isTimerActive ? (timerWarning ? "Ending Soon" : "Active") : "Ready"}
                    </div>
                  </div>
                </div>
                
                {/* Warning pulse effect */}
                <AnimatePresence>
                  {timerWarning && (
                    <motion.div
                      className="absolute inset-0 border-4 border-red-500 rounded-full"
                      initial={{ scale: 1, opacity: 0.7 }}
                      animate={{ 
                        scale: [1, 1.2, 1],
                        opacity: [0.7, 0, 0.7]
                      }}
                      exit={{ opacity: 0 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity
                      }}
                    />
                  )}
                </AnimatePresence>
              </div>

              {/* Control Button */}
              <motion.button
                className={`px-8 py-3 rounded-full font-bold text-sm shadow-sm flex items-center space-x-2 mx-auto transition-colors duration-300 ${
                  isTimerActive 
                    ? (timerWarning ? 'bg-red-500 text-white' : 'bg-secondary-400 text-white')
                    : 'bg-primary-400 text-white'
                }`}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: isTimerActive 
                    ? (timerWarning ? "0 8px 25px rgba(239, 68, 68, 0.25)" : "0 8px 25px rgba(0, 218, 178, 0.25)")
                    : "0 8px 25px rgba(0, 80, 96, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: isTimerActive 
                    ? (timerWarning ? "0 4px 15px rgba(239, 68, 68, 0.15)" : "0 4px 15px rgba(0, 218, 178, 0.15)")
                    : "0 4px 15px rgba(0, 80, 96, 0.15)"
                }}
                onClick={handleTimerStart}
              >
                <motion.div
                  animate={isTimerActive ? {
                    rotate: timerWarning ? [0, -5, 5, -5, 5, 0] : [0, 360],
                    scale: timerWarning ? [1, 1.1, 1] : [1, 1.05, 1]
                  } : {}}
                  transition={{
                    duration: timerWarning ? 0.5 : 2,
                    repeat: isTimerActive ? Infinity : 0,
                    ease: timerWarning ? "easeInOut" : "linear"
                  }}
                >
                  <Timer size={16} />
                </motion.div>
                <span>
                  {isTimerActive ? "Stop Timer" : "Start 5 Min Session"}
                </span>
                
                {/* Status indicator */}
                <motion.div
                  className={`w-2 h-2 rounded-full ${
                    isTimerActive 
                      ? (timerWarning ? 'bg-white' : 'bg-white/80')
                      : 'bg-white/40'
                  }`}
                  animate={isTimerActive ? {
                    opacity: timerWarning ? [1, 0.3, 1] : [0.8, 1, 0.8],
                    scale: timerWarning ? [1, 1.3, 1] : [1, 1.1, 1]
                  } : {}}
                  transition={{
                    duration: timerWarning ? 0.3 : 1.5,
                    repeat: isTimerActive ? Infinity : 0
                  }}
                />
              </motion.button>

              {/* Session info */}
              <div className="text-xs text-gray-500 space-y-1">
                <div>Progress: {Math.round(getTimerProgress())}%</div>
                {isTimerActive && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={timerWarning ? "text-red-500 font-bold" : ""}
                  >
                    {timerWarning ? "⚠️ Session ending soon!" : "✓ Session active"}
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Spot Reservation */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 2.8 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Spot Reservation
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Reserve parking spot with confirmation animation
            </p>
            <div className="text-center">
              <motion.button
                className={`px-8 py-3 rounded-full font-bold text-sm shadow-sm flex items-center space-x-2 mx-auto transition-colors duration-300 ${
                  isSpotReserved ? 'bg-secondary-400 text-white' : 'bg-primary-400 text-white'
                }`}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: isSpotReserved ? "0 8px 25px rgba(0, 218, 178, 0.25)" : "0 8px 25px rgba(0, 80, 96, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: isSpotReserved ? "0 4px 15px rgba(0, 218, 178, 0.15)" : "0 4px 15px rgba(0, 80, 96, 0.15)"
                }}
                onClick={() => setIsSpotReserved(!isSpotReserved)}
              >
                <AnimatePresence mode="wait">
                  {isSpotReserved ? (
                    <motion.div
                      key="reserved"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="flex items-center space-x-2"
                    >
                      <motion.div
                        animate={{
                          scale: [1, 1.2, 1]
                        }}
                        transition={{
                          duration: 0.5,
                          ease: "easeInOut"
                        }}
                      >
                        <MapPinCheck size={16} />
                      </motion.div>
                      <span>Spot Reserved</span>
                      <motion.div
                        className="w-2 h-2 bg-white rounded-full"
                        animate={{
                          opacity: [1, 0.3, 1]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity
                        }}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="reserve"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="flex items-center space-x-2"
                    >
                      <motion.div
                        whileHover={{
                          y: [-1, 1, -1]
                        }}
                        transition={{ duration: 0.4 }}
                      >
                        <MapPin size={16} />
                      </motion.div>
                      <span>Reserve Spot</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </motion.div>

          {/* Mobile App Integration */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 2.9 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Mobile Notification
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Push notification animation for mobile app
            </p>
            <div className="text-center">
              <motion.button
                className="px-8 py-3 bg-gray-600 text-white rounded-full font-bold text-sm shadow-sm flex items-center space-x-2 mx-auto"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(75, 85, 99, 0.25)"
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: "0 4px 15px rgba(75, 85, 99, 0.15)"
                }}
                onClick={() => setShowNotification(true)}
              >
                <motion.div
                  whileHover={{
                    y: [-2, 0, -2]
                  }}
                  transition={{
                    duration: 0.6,
                    repeat: Infinity
                  }}
                >
                  <Smartphone size={16} />
                </motion.div>
                <span>Send Notification</span>
                <motion.div
                  className="w-2 h-2 bg-red-400 rounded-full"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [1, 0.7, 1]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity
                  }}
                />
              </motion.button>
            </div>
          </motion.div>

          {/* Animation Export Panel */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 col-span-full"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.3, delay: 2.8 }}
          >
            <div className="flex items-center space-x-3 mb-4">
              <motion.div
                className="w-10 h-10 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-lg flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
              >
                <FileDown size={20} className="text-white" />
              </motion.div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                  Export Animations
                </h3>
                <p className="text-xs text-gray-500">
                  Export your favorite animations as Lottie files or images
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Animation Selection */}
              <div className="space-y-3">
                <h4 className="font-medium text-gray-700 dark:text-gray-300">Select Animation</h4>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {[
                    'Like Button', 'Star Rating', 'Loading Button', 'Counter',
                    'Shopping Cart', 'Download Progress', 'Toggle Switch',
                    'Morphing Button', 'Parking Timer', 'QR Scanner'
                  ].map((animation) => (
                    <motion.button
                      key={animation}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        selectedAnimation === animation
                          ? 'bg-primary-400 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedAnimation(animation)}
                    >
                      {animation}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Export Options */}
              <div className="space-y-3">
                <h4 className="font-medium text-gray-700 dark:text-gray-300">Export Format</h4>
                <div className="space-y-2">
                  <motion.button
                    className="w-full flex items-center space-x-3 px-4 py-3 bg-gradient-to-r from-primary-400 to-primary-500 text-white rounded-lg font-medium text-sm"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={!selectedAnimation || isExporting}
                    onClick={() => selectedAnimation && exportAnimationAsLottie(selectedAnimation)}
                  >
                    <Palette size={16} />
                    <span>Export as Lottie JSON</span>
                  </motion.button>
                  
                  <motion.button
                    className="w-full flex items-center space-x-3 px-4 py-3 bg-gradient-to-r from-secondary-400 to-secondary-500 text-white rounded-lg font-medium text-sm"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={!selectedAnimation || isExporting}
                    onClick={() => selectedAnimation && exportAnimationAsPng(selectedAnimation)}
                  >
                    <Download size={16} />
                    <span>Export as PNG</span>
                  </motion.button>
                </div>
              </div>

              {/* Export Status */}
              <div className="space-y-3">
                <h4 className="font-medium text-gray-700 dark:text-gray-300">Export Status</h4>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  {isExporting ? (
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        >
                          <Loader2 size={16} className="text-primary-400" />
                        </motion.div>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          Exporting...
                        </span>
                      </div>
                      
                      <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <motion.div
                          className="bg-gradient-to-r from-primary-400 to-secondary-400 h-2 rounded-full"
                          initial={{ width: "0%" }}
                          animate={{ width: `${exportProgress}%` }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                      
                      <p className="text-xs text-gray-500">
                        {exportProgress}% complete
                      </p>
                    </div>
                  ) : (
                    <div className="text-center">
                      <FileDown size={24} className="text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">
                        Select an animation to export
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* LOADING ANIMATIONS Section */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
            Loading Animations - Parkin.ae Branded
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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

            {/* Extended Loading with Message */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.55 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Extended Loading
              </h3>
              <div className="flex-1 flex flex-col justify-center items-center space-y-4">
                {/* Logo with bouncing balls */}
                <div className="flex items-end space-x-1">
                  <img
                    src={logoPdot}
                    alt="Parkin P Logo"
                    className="h-12 w-auto"
                  />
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
                
                {/* Extended loading message */}
                <motion.div 
                  className="text-center space-y-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    delay: 3,
                    ease: "easeInOut" 
                  }}
                >
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Please wait
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    We are processing your request
                  </p>
                </motion.div>
                
                <p className="text-xs text-gray-500 text-center">
                  Extended loading with user message
                </p>
              </div>
            </motion.div>

            {/* Smart Loading with Progressive Messages */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-48 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.3, delay: 0.6 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                Smart Loading
              </h3>
              <div className="flex-1 flex flex-col justify-center items-center space-y-3">
                {/* Logo with bouncing balls */}
                <div className="flex items-end space-x-1">
                  <img
                    src={logoPdot}
                    alt="Parkin P Logo"
                    className="h-10 w-auto"
                  />
                  {/* Bouncing balls next to logo */}
                  <div className="flex space-x-1">
                    {[0, 1, 2, 3].map((i) => (
                      <motion.div
                        key={i}
                        className="w-2.5 h-2.5 rounded-full"
                        style={{
                          backgroundColor: i % 2 === 0 ? "#005060" : "#00DCB5",
                        }}
                        animate={{
                          y: [0, -12, 0],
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
                
                {/* Progressive messages with slider effect */}
                <div className="text-center min-h-[3rem] flex flex-col justify-center overflow-hidden">
                  <motion.div 
                    className="text-sm font-medium text-gray-700 dark:text-gray-300"
                    animate={{ 
                      x: [0, 0, -200, -200, -200, -200, -400, -400],
                      opacity: [1, 1, 0, 0, 0, 0, 0, 1]
                    }}
                    transition={{ 
                      duration: 9, 
                      times: [0, 0.3, 0.33, 0.6, 0.63, 0.9, 0.93, 1],
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    Processing payment...
                  </motion.div>
                  
                  <motion.div
                    className="space-y-1 absolute"
                    animate={{ 
                      x: [200, 200, 0, 0, -200, -200, -200, 200],
                      opacity: [0, 0, 1, 1, 0, 0, 0, 0]
                    }}
                    transition={{ 
                      duration: 9, 
                      times: [0, 0.3, 0.33, 0.6, 0.63, 0.9, 0.93, 1],
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <p className="text-sm font-medium text-[#005060] dark:text-[#00DCB5]">
                      Almost there...
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Securing your transaction
                    </p>
                  </motion.div>
                  
                  <motion.div
                    className="space-y-1 absolute"
                    animate={{ 
                      x: [200, 200, 200, 200, 0, 0, -200, 200],
                      opacity: [0, 0, 0, 0, 1, 1, 0, 0]
                    }}
                    transition={{ 
                      duration: 9, 
                      times: [0, 0.3, 0.33, 0.6, 0.63, 0.9, 0.93, 1],
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Taking longer than usual?
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Check your connection
                    </p>
                  </motion.div>
                </div>
                
                <p className="text-xs text-gray-500 text-center">
                  Progressive messaging with timing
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
                  onClick={handleLoadingDemo}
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
                  onClick={handleDownload}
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
                  onClick={handleUpload}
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

        {/* Success Notification */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              className="fixed bottom-4 right-4 bg-secondary-400 text-white px-6 py-3 rounded-lg shadow-lg"
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center space-x-2">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 0.5 }}
                >
                  ✓
                </motion.div>
                <span>Loading completed successfully!</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Enhanced Parking Notification */}
        <AnimatePresence>
          {showNotification && (
            <motion.div
              className="fixed top-4 right-4 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden max-w-sm z-[9999]"
              initial={{ opacity: 0, y: -100, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -100, scale: 0.95 }}
              transition={{ duration: 0.4, type: "spring", stiffness: 300, damping: 30 }}
            >
              {/* Header with icon and close button */}
              <div className="flex items-center justify-between p-3 pb-1">
                <div className="flex items-center space-x-2">
                  <motion.div
                    animate={{
                      scale: [1, 1.15, 1]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <svg width="32" height="32" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5.37142 3.58668C6.59404 2.35921 8.25168 1.66872 9.98072 1.66666C11.7098 1.66872 13.3674 2.35921 14.59 3.58668C15.8126 4.81416 16.5004 6.47837 16.5025 8.21428C16.5025 13.6232 10.5736 18.0485 10.3212 18.2258C10.2213 18.2958 10.1025 18.3333 9.98072 18.3333C9.85895 18.3333 9.74011 18.2958 9.64028 18.2258C9.38784 18.0485 3.45898 13.8167 3.45898 8.21428C3.46104 6.47837 4.1488 4.81416 5.37142 3.58668Z" fill="#3ABA71"/>
                      <rect x="4.16602" y="2.5" width="11.6667" height="11.6667" rx="5.83333" fill="white"/>
                      <path d="M8.55921 12.5H7.08398V4.16669H10.0344C12.0164 4.16669 12.8948 5.42795 12.8948 6.93696C12.8948 8.44597 12.0164 9.71849 10.0344 9.71849H8.55921V12.5ZM8.55921 8.29957H10.0344C11.0142 8.29957 11.4308 7.69146 11.4308 6.94822C11.4308 6.20498 11.0142 5.58561 10.0344 5.58561H8.55921V8.29957Z" fill="black"/>
                    </svg>
                  </motion.div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                      Parking Alert
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Zone A - Level 2
                    </p>
                  </div>
                </div>
                <motion.button
                  className="w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400"
                  whileHover={{ scale: 1.1, backgroundColor: "#F3F4F6" }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowNotification(false)}
                >
                  <X size={12} />
                </motion.button>
              </div>

              {/* Content */}
              <div className="px-3 pb-3">
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                  Please select a parking zone to schedule vehicle parking.
                </p>
                
                {/* Action buttons */}
                <div className="flex space-x-2">
                  <motion.button
                    className="flex-1 px-3 py-2 bg-primary-400 text-white rounded-lg text-xs font-bold"
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: "0 4px 15px rgba(0, 80, 96, 0.25)"
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Select Zone
                  </motion.button>
                  <motion.button
                    className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-xs font-bold"
                    whileHover={{ 
                      scale: 1.02,
                      backgroundColor: "#F9FAFB"
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Dismiss
                  </motion.button>
                </div>
              </div>

              {/* Progress indicator */}
              <motion.div
                className="h-1 bg-secondary-400"
                initial={{ width: "100%" }}
                animate={{ width: "0%" }}
                transition={{ duration: 5, ease: "linear" }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Preloader Demo */}
        {showPreloader && (
          <Preloader onComplete={handlePreloaderComplete} />
        )}
      </main>
    </div>
  );
}