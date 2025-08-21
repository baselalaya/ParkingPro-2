import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function NewsRoom() {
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

  // News articles data
  const newsArticles = [
    {
      id: 1,
      title: "Variable Parking Tariff Policy Now Live Across Dubai",
      excerpt: "Dubai's new variable parking tariff system is officially implemented, introducing peak and off-peak pricing to optimize parking availability and traffic flow.",
      category: "Policy Updates",
      date: "April 4, 2025",
      readTime: "5 min read",
      image: "https://cms.parkin.ae/sites/default/files/2025-04/Variable-Parking-Tariff2_2.png",
      featured: true
    },
    {
      id: 2,
      title: "Parkin Launches Smart Parking Analytics Dashboard",
      excerpt: "New data-driven insights help drivers find parking faster while providing city planners with valuable traffic pattern analytics.",
      category: "Technology",
      date: "March 28, 2025",
      readTime: "4 min read",
      image: "https://cms.parkin.ae/sites/default/files/2025-04/Variable-Parking-Tariff2_2.png",
      featured: false
    },
    {
      id: 3,
      title: "Partnership with Dubai Municipality Expands Parking Network",
      excerpt: "Strategic collaboration adds 5,000 new smart parking spaces across key commercial and residential areas in Dubai.",
      category: "Business",
      date: "March 22, 2025",
      readTime: "3 min read",
      image: "https://cms.parkin.ae/sites/default/files/2025-04/Variable-Parking-Tariff2_2.png",
      featured: false
    },
    {
      id: 4,
      title: "Sustainable Parking Solutions: Going Green",
      excerpt: "Parkin introduces eco-friendly initiatives including EV charging stations and carbon-neutral parking options across Dubai.",
      category: "Sustainability",
      date: "March 15, 2025",
      readTime: "6 min read",
      image: "https://cms.parkin.ae/sites/default/files/2025-04/Variable-Parking-Tariff2_2.png",
      featured: false
    },
    {
      id: 5,
      title: "Q1 2025 Financial Results: Record Breaking Performance",
      excerpt: "Parkin reports exceptional first quarter results with 206.4k transactions and AED 925.2M in revenue, exceeding market expectations.",
      category: "Financial",
      date: "March 8, 2025",
      readTime: "7 min read",
      image: "https://cms.parkin.ae/sites/default/files/2025-04/Variable-Parking-Tariff2_2.png",
      featured: false
    },
    {
      id: 6,
      title: "Mobile App Update: Enhanced User Experience",
      excerpt: "Latest app version features improved navigation, faster payment processing, and new accessibility options for all users.",
      category: "Product Updates",
      date: "February 28, 2025",
      readTime: "4 min read",
      image: "https://cms.parkin.ae/sites/default/files/2025-04/Variable-Parking-Tariff2_2.png",
      featured: false
    }
  ];

  const categories = ["All", "Policy Updates", "Technology", "Business", "Sustainability", "Financial", "Product Updates"];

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
              News Room
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Stay updated with the latest news, announcements, and insights from Parkin. 
              Discover how we're transforming urban mobility and parking solutions across Dubai.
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
          {newsArticles.filter(article => article.featured).map((article) => (
            <motion.div
              key={article.id}
              {...fadeInUp}
              className="mb-16"
            >
              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="relative h-64 lg:h-auto">
                    <img
                      src={article.image}
                      alt={article.title}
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
                        <Tag className="w-3 h-3 inline mr-1" />
                        {article.category}
                      </span>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Calendar className="w-4 h-4 mr-1" />
                        {article.date}
                      </div>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Clock className="w-4 h-4 mr-1" />
                        {article.readTime}
                      </div>
                    </div>
                    <h2 className="text-3xl font-bold text-[var(--parkin-dark-gray)] mb-4">
                      {article.title}
                    </h2>
                    <p className="text-[var(--text-light)] mb-6 leading-relaxed">
                      {article.excerpt}
                    </p>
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

          {/* Articles Grid */}
          <motion.div
            {...fadeInUp}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {newsArticles.filter(article => !article.featured).map((article, index) => (
              <motion.div
                key={article.id}
                {...stagger}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <div className="relative h-48">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[var(--parkin-bg-green)] text-[var(--parkin-primary-blue)] text-sm font-medium rounded-full">
                      <Tag className="w-3 h-3 inline mr-1" />
                      {article.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center text-gray-500 text-sm">
                      <Calendar className="w-4 h-4 mr-1" />
                      {article.date}
                    </div>
                    <div className="flex items-center text-gray-500 text-sm">
                      <Clock className="w-4 h-4 mr-1" />
                      {article.readTime}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--parkin-dark-gray)] mb-3 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-[var(--text-light)] mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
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

          {/* Load More Button */}
          <motion.div
            {...fadeInUp}
            className="text-center mt-12"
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