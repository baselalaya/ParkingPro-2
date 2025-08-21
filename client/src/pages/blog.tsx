import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, User, Mail } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Blog() {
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

  // Blog posts data from official Parkin website
  const blogPosts = [
    {
      id: 1,
      title: "Inside the technology that powers Parkin smart parking system",
      excerpt: "Explore the smart tech behind Parkin, from real-time data and space tracking to ANPR cameras and app integration, for a better parking experience.",
      category: "Technology",
      date: "28 July, 2025",
      readTime: "6 min read",
      author: "Parkin Team",
      image: "https://cms.parkin.ae/sites/default/files/2025-07/Smart%20Parking%20System%5B4%5D.jpg",
      featured: true
    },
    {
      id: 2,
      title: "Barrierless parking explained: What it means for you",
      excerpt: "Wondering what barrierless parking is? Here's what you need to know and how it helps you navigate parking more efficiently in Dubai.",
      category: "Innovation",
      date: "25 June, 2025",
      readTime: "4 min read",
      author: "Parkin Team",
      image: "https://cms.parkin.ae/sites/default/files/2025-06/Barrierless%20Parking%5B2%5D_1.jpg",
      featured: false
    },
    {
      id: 3,
      title: "A step-by-step guide to using the Parkin app",
      excerpt: "Your fast-track guide to understanding and using Parkin app's main features for seamless parking experiences across Dubai.",
      category: "How-to",
      date: "25 June, 2025",
      readTime: "5 min read",
      author: "Parkin Team",
      image: "https://cms.parkin.ae/sites/default/files/2025-06/Step-by-Step%20Uaer%20Guide%5B4%5D_0.jpg",
      featured: false
    },
    {
      id: 4,
      title: "Enjoy Unlimited Parking Benefits with Parkin Subscription Plans",
      excerpt: "Discover how Parkin subscription plans can save you money and provide unlimited parking benefits across Dubai's premium locations.",
      category: "Services",
      date: "23 October, 2024",
      readTime: "4 min read",
      author: "Parkin Team",
      image: "https://cms.parkin.ae/sites/default/files/2025-08/New%20-%20Parkin%20Subscription%20Plans%5B99%5D%20%281%29.jpg",
      featured: false
    },
    {
      id: 5,
      title: "Parking Is a Smart Move for Your Business",
      excerpt: "Learn how strategic parking solutions can boost your business operations and customer satisfaction in Dubai's competitive market.",
      category: "Business",
      date: "23 October, 2024",
      readTime: "5 min read",
      author: "Parkin Team",
      image: "https://cms.parkin.ae/sites/default/files/2025-08/Parking%20Is%20a%20Smart%20Move%20for%20Your%20Business_1.jpg",
      featured: false
    },
    {
      id: 6,
      title: "Your Guide to Personal Parking Reservations in Dubai",
      excerpt: "Master the art of personal parking reservations in Dubai with our comprehensive guide to securing your perfect parking spot.",
      category: "Guide",
      date: "10 September, 2024",
      readTime: "6 min read",
      author: "Parkin Team",
      image: "https://cms.parkin.ae/sites/default/files/2025-08/Your%20Guide%20to%20Personal%20Parking%20Reservations%20in%20Dubai-old.jpg",
      featured: false
    },
    {
      id: 7,
      title: "Simple Tips for Effortless Parking",
      excerpt: "Discover practical tips and strategies to make your parking experience in Dubai smoother, faster, and more efficient.",
      category: "Tips",
      date: "20 August, 2024",
      readTime: "3 min read",
      author: "Parkin Team",
      image: "https://cms.parkin.ae/sites/default/files/2025-08/Simple%20Tips%20for%20Effortless%20Parking_1.jpg",
      featured: false
    }
  ];

  const categories = ["All", "Technology", "Innovation", "How-to", "Services", "Business", "Guide", "Tips"];

  return (
    <div className="min-h-screen bg-white font-['PT_Sans',sans-serif]">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-[var(--parkin-primary-blue)]">
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
              Explore Our Blog
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Discover insights, tips, and updates on parking and mobility. 
              Stay informed and inspired with expert advice and the latest industry trends.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          {/* Category Filter */}
          <motion.div
            {...fadeInUp}
            className="mb-12"
          >
            <div className="flex flex-wrap gap-4 justify-center">
              {categories.map((category, index) => (
                <motion.button
                  key={category}
                  {...stagger}
                  transition={{ delay: index * 0.1 }}
                  className="px-6 py-3 bg-gray-100 text-[var(--parkin-dark-gray)] rounded-full font-medium hover:bg-[var(--parkin-primary-blue)] hover:text-white transition-all duration-300"
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Featured Article */}
          {blogPosts.filter(post => post.featured).map((post) => (
            <motion.div
              key={post.id}
              {...fadeInUp}
              className="mb-16"
            >
              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="relative h-64 lg:h-auto">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-[var(--parkin-primary-blue)] text-white text-sm font-medium rounded-full">
                        Featured
                      </span>
                    </div>
                  </div>
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="px-3 py-1 bg-[var(--parkin-bg-green)] text-[var(--parkin-primary-blue)] text-sm font-medium rounded-full">
                        {post.category}
                      </span>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Calendar className="w-4 h-4 mr-1" />
                        {post.date}
                      </div>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Clock className="w-4 h-4 mr-1" />
                        {post.readTime}
                      </div>
                    </div>
                    <h2 className="text-3xl font-bold text-[var(--parkin-dark-gray)] mb-4">
                      {post.title}
                    </h2>
                    <p className="text-[var(--text-light)] mb-4 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center text-gray-500 text-sm mb-6">
                      <User className="w-4 h-4 mr-1" />
                      By {post.author}
                    </div>
                    <motion.button
                      className="inline-flex items-center px-6 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-medium hover:shadow-lg transition-all duration-300"
                      whileHover={{
                        scale: 1.02,
                        boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)",
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Read Full Article
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Blog Posts Grid */}
          <motion.div
            {...fadeInUp}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          >
            {blogPosts.filter(post => !post.featured).map((post, index) => (
              <motion.div
                key={post.id}
                {...stagger}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <div className="relative h-48">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[var(--parkin-bg-green)] text-[var(--parkin-primary-blue)] text-sm font-medium rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center text-gray-500 text-sm">
                      <Calendar className="w-4 h-4 mr-1" />
                      {post.date}
                    </div>
                    <div className="flex items-center text-gray-500 text-sm">
                      <Clock className="w-4 h-4 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--parkin-dark-gray)] mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-[var(--text-light)] mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center text-gray-500 text-sm mb-4">
                    <User className="w-4 h-4 mr-1" />
                    By {post.author}
                  </div>
                  <motion.button
                    className="inline-flex items-center text-[var(--parkin-primary-blue)] font-medium hover:text-[var(--parkin-dark-gray)] transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    Read More
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Newsletter Subscription */}
          <motion.div
            {...fadeInUp}
            className="bg-[var(--parkin-bg-green)] rounded-2xl p-8 lg:p-12 text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-[var(--parkin-dark-gray)] mb-4">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-[var(--text-light)] mb-8 max-w-2xl mx-auto">
              Stay up to date with the latest news, announcements, and articles. 
              Get expert insights delivered directly to your inbox.
            </p>
            <div className="max-w-md mx-auto">
              <div className="flex gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full pl-11 pr-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--parkin-primary-blue)] focus:border-transparent"
                    />
                  </div>
                </div>
                <motion.button
                  className="px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm whitespace-nowrap"
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)",
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  Subscribe
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Load More Button */}
          <motion.div
            {...fadeInUp}
            className="text-center"
          >
            <motion.button
              className="px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm"
              whileHover={{
                scale: 1.02,
                boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)",
              }}
              whileTap={{ scale: 0.98 }}
            >
              Load More Articles
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}