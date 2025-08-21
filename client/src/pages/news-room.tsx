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

  // News articles data from official Parkin website
  const newsArticles = [
    {
      id: 1,
      title: "Parkin Wins \"Best IPO in MENA\" at Annual Euromoney Awards",
      excerpt: "Parkin Company PJSC has been awarded Best IPO in the Middle East and North Africa by Euromoney as part of its 2024 Capital Markets Awards. The accolade recognises Parkin's landmark listing on the Dubai Financial Market (DFM), which stands out as one of the region's most successful IPOs in recent years.",
      category: "Awards",
      date: "19 August, 2025",
      readTime: "5 min read",
      image: "https://cms.parkin.ae/sites/default/files/2025-08/Parkin%20IPO%20Award-05886%20%283%29%201%20%281%29.jpg",
      featured: true
    },
    {
      id: 2,
      title: "Parkin Goes Global at UITP Summit in Hamburg, Showcasing Smart Parking Technology",
      excerpt: "Parkin successfully concluded its participation in the 2025 UITP Summit, held in Hamburg, Germany. Marking a strategic milestone for Parkin, the world's largest public transport event represents the Company's first foray onto the international conference stage, reinforcing its position as a global leader in parking and urban mobility transformation.",
      category: "International",
      date: "19 August, 2025",
      readTime: "4 min read",
      image: "https://cms.parkin.ae/sites/default/files/2025-08/parkin-goes-global.jpg",
      featured: false
    },
    {
      id: 3,
      title: "Dubai Municipality and Parkin sign agreement to enhance efficiency of public parking infrastructure",
      excerpt: "Dubai Municipality and Parkin have signed a comprehensive agreement to enhance the efficiency of public parking infrastructure across the emirate, marking a significant step forward in Dubai's smart city initiatives.",
      category: "Partnerships",
      date: "19 August, 2025",
      readTime: "3 min read",
      image: "https://cms.parkin.ae/sites/default/files/2025-08/PHOTO-2025-06-18-17-11-35.jpg",
      featured: false
    },
    {
      id: 4,
      title: "Parkin And ENOC Group Partner to Revolutionise Delivery of Essential Automotive Services",
      excerpt: "Parkin and ENOC Group have formed a strategic partnership to revolutionise the delivery of essential automotive services across Dubai, combining parking solutions with fuel and automotive services.",
      category: "Partnerships",
      date: "19 August, 2025",
      readTime: "6 min read",
      image: "https://cms.parkin.ae/sites/default/files/2025-08/283A7660-1%5B88%5D.jpg",
      featured: false
    },
    {
      id: 5,
      title: "IACAD and Parkin Sign Partnership to Organise Smart Parking Around Mosques",
      excerpt: "IACAD and Parkin have signed a first-of-its-kind partnership to organise smart parking around mosques and enhance worshippers' experience, demonstrating Parkin's commitment to serving all communities in Dubai.",
      category: "Community",
      date: "19 August, 2025",
      readTime: "4 min read",
      image: "https://cms.parkin.ae/sites/default/files/2025-08/Parkin%20MoU%20-%20Islamic%20affairs-.jpg",
      featured: false
    },
    {
      id: 6,
      title: "Variable Parking Tariff Policy to Take Effect on 4 April 2025",
      excerpt: "Parkin announces the implementation of the Variable Parking Tariff Policy, introducing flexible pricing structure to optimise parking availability and traffic flow across Dubai's busiest areas.",
      category: "Policy Updates",
      date: "19 August, 2025",
      readTime: "5 min read",
      image: "https://cms.parkin.ae/sites/default/files/2025-08/Parkin%20Dubai.jpg",
      featured: false
    },
    {
      id: 7,
      title: "Parkin Introduces Public Parking Zones in Mirdif Effective 26 May 2025",
      excerpt: "Parkin expands its parking network by introducing new public parking zones in Mirdif, providing residents and visitors with convenient and organised parking solutions.",
      category: "Expansion",
      date: "19 August, 2025",
      readTime: "3 min read",
      image: "https://cms.parkin.ae/sites/default/files/2025-08/news_0.webp",
      featured: false
    },
    {
      id: 8,
      title: "Parkin and AWQAF Dubai to Develop New Multi-Storey Parking Facility",
      excerpt: "Parkin and AWQAF Dubai announce collaboration to develop a new multi-storey parking facility in Dubai's Al Sabkha District, enhancing parking capacity in the historic area.",
      category: "Development",
      date: "19 August, 2025",
      readTime: "4 min read",
      image: "https://cms.parkin.ae/sites/default/files/2025-08/_DSC7320-1.jpg",
      featured: false
    },
    {
      id: 9,
      title: "Parkin Partners with Majid Al Futtaim to Introduce Barrierless Parking",
      excerpt: "Parkin partners with Majid Al Futtaim to introduce innovative barrierless parking technology at top UAE malls, streamlining the parking experience for shoppers.",
      category: "Technology",
      date: "4 December, 2024",
      readTime: "4 min read",
      image: "https://cms.parkin.ae/sites/default/files/2024-12/_DSC2191%20copy%203.jpg",
      featured: false
    },
    {
      id: 10,
      title: "Parkin and DEWA sign MoU to increase EV Green Charger stations in Dubai",
      excerpt: "Parkin and Dubai Electricity and Water Authority (DEWA) sign a memorandum of understanding to significantly increase the number of EV Green Charger stations across Dubai, supporting the emirate's sustainability goals.",
      category: "Sustainability",
      date: "20 August, 2024",
      readTime: "5 min read",
      image: "https://cms.parkin.ae/sites/default/files/2024-12/parkin%20dewa.png",
      featured: false
    }
  ];

  const categories = ["All", "Awards", "International", "Partnerships", "Community", "Policy Updates", "Expansion", "Development", "Technology", "Sustainability"];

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