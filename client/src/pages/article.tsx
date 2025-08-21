import React from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  ArrowLeft, 
  Share2, 
  Facebook, 
  Twitter, 
  Linkedin,
  User,
  Tag,
  Eye,
  MessageCircle
} from 'lucide-react';
import { useLocation } from 'wouter';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Article() {
  const [location, setLocation] = useLocation();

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

  // Related articles
  const relatedArticles = [
    {
      id: 1,
      title: "Dubai's Smart City Initiative: How Parkin is Leading the Way",
      excerpt: "Exploring the role of intelligent parking systems in Dubai's transformation into a smart city.",
      date: "August 15, 2025",
      readTime: "4 min read",
      category: "Technology",
      image: "/attached_assets/image_1753428420575.png"
    },
    {
      id: 2,
      title: "The Economics of Smart Parking: Cost Savings and Revenue Growth",
      excerpt: "Analyzing the financial benefits of implementing smart parking solutions in urban environments.",
      date: "August 10, 2025",
      readTime: "6 min read",
      category: "Business",
      image: "/attached_assets/image_1753432549934.png"
    },
    {
      id: 3,
      title: "Future of Urban Mobility: Trends and Predictions for 2025",
      excerpt: "Looking ahead at the innovations and changes shaping the future of transportation in cities.",
      date: "August 8, 2025",
      readTime: "5 min read",
      category: "Innovation",
      image: "/attached_assets/image_1753949894163.png"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          {/* Breadcrumb */}
          <motion.div {...fadeInUp} className="mb-8">
            <motion.button
              onClick={() => setLocation('/blog')}
              className="inline-flex items-center text-[var(--parkin-primary-blue)] hover:text-[var(--parkin-dark-gray)] transition-colors"
              whileHover={{ x: -5 }}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </motion.button>
          </motion.div>

          {/* Article Header */}
          <motion.div {...fadeInUp} className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <span className="px-3 py-1 bg-[var(--parkin-bg-green)] text-[var(--parkin-primary-blue)] rounded-full text-sm font-medium">
                Technology
              </span>
              <div className="flex items-center text-gray-500 text-sm">
                <Calendar className="w-4 h-4 mr-1" />
                August 20, 2025
              </div>
              <div className="flex items-center text-gray-500 text-sm">
                <Clock className="w-4 h-4 mr-1" />
                8 min read
              </div>
              <div className="flex items-center text-gray-500 text-sm">
                <Eye className="w-4 h-4 mr-1" />
                2.4k views
              </div>
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-[var(--parkin-dark-gray)] mb-6 leading-tight">
              The Future of Smart Parking: AI-Powered Solutions Transforming Urban Mobility
            </h1>
            
            <p className="text-xl text-[var(--text-light)] mb-8 leading-relaxed">
              Discover how artificial intelligence and IoT technologies are revolutionizing parking systems, 
              reducing traffic congestion, and creating more sustainable urban environments in Dubai and beyond.
            </p>

            {/* Author and Social Share */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[var(--parkin-bg-green)] rounded-full flex items-center justify-center mr-4">
                  <User className="w-6 h-6 text-[var(--parkin-primary-blue)]" />
                </div>
                <div>
                  <p className="font-medium text-[var(--parkin-dark-gray)]">Sarah Al-Mansoori</p>
                  <p className="text-sm text-gray-500">Technology Writer & Urban Planning Expert</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-500">Share:</span>
                <div className="flex gap-2">
                  <motion.button
                    className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Facebook className="w-4 h-4" />
                  </motion.button>
                  <motion.button
                    className="w-10 h-10 bg-sky-500 text-white rounded-full flex items-center justify-center hover:bg-sky-600 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Twitter className="w-4 h-4" />
                  </motion.button>
                  <motion.button
                    className="w-10 h-10 bg-blue-700 text-white rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Linkedin className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div {...stagger} className="prose prose-lg max-w-none">
            {/* Featured Image */}
            <motion.div {...fadeInUp} className="mb-12">
              <img 
                src="/attached_assets/newfeature_1755762945812.jpg" 
                alt="Smart Parking Technology"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
              <p className="text-sm text-gray-500 text-center mt-2">
                AI-powered parking sensors and smart city infrastructure in Dubai's downtown district
              </p>
            </motion.div>

            {/* Article Body */}
            <motion.div {...fadeInUp} className="space-y-8 text-[var(--text-light)] leading-relaxed">
              <p className="text-xl">
                The rapid urbanization of cities worldwide has brought unprecedented challenges to urban mobility, 
                with parking being one of the most pressing issues. In Dubai, where innovation meets tradition, 
                Parkin has emerged as a pioneer in developing AI-powered smart parking solutions that are transforming 
                how we think about urban transportation.
              </p>

              <h2 className="text-2xl font-bold text-[var(--parkin-dark-gray)] mt-12 mb-6">
                The Current Parking Challenge
              </h2>

              <p>
                Studies show that drivers in major cities spend an average of 17 minutes searching for parking, 
                contributing to 30% of urban traffic congestion. This not only wastes valuable time but also 
                increases fuel consumption and carbon emissions, directly impacting environmental sustainability goals.
              </p>

              <p>
                Dubai's commitment to becoming the world's smartest city by 2025 has accelerated the adoption 
                of innovative technologies across all sectors, with transportation infrastructure being a key focus area.
              </p>

              <h2 className="text-2xl font-bold text-[var(--parkin-dark-gray)] mt-12 mb-6">
                AI-Powered Parking Intelligence
              </h2>

              <p>
                Parkin's latest AI systems utilize computer vision, machine learning algorithms, and IoT sensors 
                to create a comprehensive parking ecosystem. These technologies work together to:
              </p>

              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Detect available parking spaces in real-time</li>
                <li>Predict parking demand patterns based on historical data</li>
                <li>Optimize pricing dynamically to balance supply and demand</li>
                <li>Guide drivers to available spaces through mobile applications</li>
                <li>Enable contactless payments and automated billing</li>
              </ul>

              <blockquote className="border-l-4 border-[var(--parkin-primary-blue)] pl-6 py-4 bg-[var(--parkin-bg-green)] rounded-r-lg my-8">
                <p className="text-lg italic">
                  "Our AI-powered parking solutions have reduced average search time by 65% and 
                  increased parking space utilization by 40% across Dubai's central business district."
                </p>
                <cite className="text-sm text-gray-600 not-italic">
                  - Dr. Ahmed Al-Rashid, Chief Technology Officer, Parkin
                </cite>
              </blockquote>

              <h2 className="text-2xl font-bold text-[var(--parkin-dark-gray)] mt-12 mb-6">
                Environmental Impact and Sustainability
              </h2>

              <p>
                The environmental benefits of smart parking extend beyond reduced emissions from vehicles 
                searching for spaces. By optimizing parking utilization, cities can reduce the need for 
                new parking infrastructure, preserving valuable urban space for green areas and community facilities.
              </p>

              <p>
                Parkin's data shows that their smart parking network has contributed to a 25% reduction 
                in parking-related carbon emissions across implemented areas, supporting Dubai's carbon 
                neutrality goals for 2050.
              </p>

              <h2 className="text-2xl font-bold text-[var(--parkin-dark-gray)] mt-12 mb-6">
                Looking Ahead: The Future of Urban Mobility
              </h2>

              <p>
                As we look toward the future, the integration of autonomous vehicles, electric charging 
                infrastructure, and multi-modal transportation systems will further transform the parking landscape. 
                Parkin is already developing solutions that anticipate these changes, ensuring Dubai remains 
                at the forefront of urban mobility innovation.
              </p>

              <p>
                The success of smart parking in Dubai serves as a model for cities worldwide, demonstrating 
                how technology can solve complex urban challenges while improving quality of life for residents 
                and visitors alike.
              </p>
            </motion.div>

            {/* Tags */}
            <motion.div {...fadeInUp} className="border-t border-gray-200 pt-8 mt-12">
              <div className="flex items-center gap-2 mb-4">
                <Tag className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-500">Tags:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Smart Parking', 'AI Technology', 'Urban Mobility', 'Dubai Smart City', 'Sustainability', 'IoT'].map((tag) => (
                  <span 
                    key={tag}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-[var(--parkin-bg-green)] hover:text-[var(--parkin-primary-blue)] transition-colors cursor-pointer"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[var(--parkin-dark-gray)] mb-4">
              Related Articles
            </h2>
            <p className="text-[var(--text-light)] max-w-2xl mx-auto">
              Explore more insights on smart parking, urban mobility, and technology innovations.
            </p>
          </motion.div>

          <motion.div 
            {...stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {relatedArticles.map((article, index) => (
              <motion.div
                key={article.id}
                {...stagger}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                whileHover={{ y: -5 }}
              >
                <div className="aspect-video bg-gray-200 overflow-hidden">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-[var(--parkin-bg-green)] text-[var(--parkin-primary-blue)] rounded-full text-xs font-medium">
                      {article.category}
                    </span>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <div className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {article.date}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {article.readTime}
                      </div>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-[var(--parkin-dark-gray)] mb-3 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-[var(--text-light)] text-sm line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}