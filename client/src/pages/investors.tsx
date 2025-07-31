import { motion } from "framer-motion";
import Header from "@/components/Header";
import { Building, TrendingUp, Users, DollarSign, Target, BarChart3, PieChart, Calculator, Banknote, FileText, Award } from "lucide-react";
import investorBackground from "@assets/Subscribe to a Parking_0_1753435150996.png";

export default function Investors() {
  const stats = [
    { value: "206.4k", label: "Total of parking transactions", icon: <Building className="w-8 h-8" /> },
    { value: "132.2m", label: "Total of parking occupancy", icon: <BarChart3 className="w-8 h-8" /> },
    { value: "26.6%", label: "Public parking improvement rate", icon: <TrendingUp className="w-8 h-8" /> },
    { value: "AED 925.2m", label: "Total revenue", icon: <DollarSign className="w-8 h-8" /> },
    { value: "AED 577.3m", label: "Net profit", icon: <PieChart className="w-8 h-8" /> },
    { value: "AED 423.5m", label: "Net cash", icon: <Banknote className="w-8 h-8" /> },
    { value: "AED 479.6m", label: "Free cash flow to equity", icon: <Calculator className="w-8 h-8" /> },
    { value: "AED 0.14", label: "Earnings per share", icon: <Target className="w-8 h-8" /> },
    { value: "AED 0.16", label: "Dividends per share", icon: <Award className="w-8 h-8" /> }
  ];

  const highlights = [
    {
      title: "Parkin has delivered strong performance with the shareholders right to become the largest and leading smart parking solution provider in Dubai.",
      description: "Our expertise and track record of successful projects."
    },
    {
      title: "Parkin transfers from and monetized core differentiated assets and created substantial digital capabilities that smart creates value for the public and private sectors in the region.",
      description: "Digital transformation driving value creation."
    },
    {
      title: "Parkin transfers from e-commerce regulatory framework which assist driving business Agreement with new UAE.",
      description: "Regulatory compliance and business expansion."
    },
    {
      title: "Parkin has regulatory streamlining analytics and a smart high business model that drives new high-tech innovation.",
      description: "Innovation through analytics and technology."
    },
    {
      title: "Parkin's commitment to supporting Dubai's e-mobility ecosystem and infrastructure plans and by providing a compliant growing solution.",
      description: "Supporting Dubai's sustainable mobility vision."
    },
    {
      title: "Parkin has a highly skilled framework and focus on ESG, aligned to the UAE and smart sustainability predictions.",
      description: "ESG-focused sustainable business practices."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header showLoginButton={true} />

      {/* Hero Section - Following home page design system */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src={investorBackground} 
            alt="Business Investment Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--parkin-primary-blue)]/95 via-[var(--parkin-primary-blue)]/90 to-[var(--parkin-secondary-teal)]/95"></div>
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <motion.h1 
              className="text-3xl md:text-5xl lg:text-7xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Unlock Growth Potential:<br />
              <span className="text-[var(--parkin-secondary-teal)]">Invest in Parkin's Future</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Discover leading Smart and intelligent parking solutions that drive growth and create value for stakeholders.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.button
                className="px-8 py-3 bg-[var(--parkin-secondary-teal)] text-[var(--parkin-primary-blue)] rounded-full font-bold text-sm transition-all duration-300"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 12px 30px rgba(0, 218, 178, 0.3)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                Download App
              </motion.button>
              <motion.button
                className="px-8 py-3 bg-transparent text-white rounded-full font-bold text-sm border-2 border-white backdrop-blur-sm transition-all duration-300"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 12px 30px rgba(255, 255, 255, 0.2)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                Learn More
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Business Person Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative h-96 lg:h-[500px] bg-gradient-to-br from-white/10 to-white/5 rounded-2xl backdrop-blur-sm border border-white/20 flex items-center justify-center">
              <Users className="w-32 h-32 text-white/30" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--parkin-primary-blue)]/20 to-transparent rounded-2xl"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--parkin-dark-gray)] mb-6">
              Who we are and what we do...
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-gray-700 space-y-6 text-lg leading-relaxed"
          >
            <p>
              With a unique blend of operational excellence, technological know-how and operational capability spanning almost three decades, Parkin Company PJSC is the 
              subsidiary arms of established parking facilities and operates the Dubai Municipality's Department of approximately 46% park parking spaces in the emirate.
            </p>
            
            <p>
              Since a 5 year Construction Management and Parking Project and Programs Activities (PMA) Parkin has the exclusive right to construct a portfolio of assets used 
              in the City of Dubai was built and a public utility that creates of the infrastructure as well, infrastructure control over existing control infrastructure.
            </p>
            
            <p>
              By introducing state of the art intelligent solutions and intelligent parking management systems that utilize artificial intelligence and big data analysis, 
              Parkin enhance customer experience and optimize demand forecasting in 2020.
            </p>
            
            <p>
              Launched as a public limited company in UAE in 2019, and listed on the Dubai Financial Market in May 2, 2020 to Dubai Financial Market Index as 
              Parkin was established through the establishment of Abu Dhabi SCOT, successfully considering to that only offering 38% to the Dubai Financial Market in May.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Let the Numbers Speak Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--parkin-dark-gray)] mb-6">
              Let the Numbers Speak
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover how Parkin and Digital integrated services, advanced infrastructure and smart parking capacity. The data points 
              below and evidence of our sustainable growth and profitability.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-2xl p-8 text-center hover:bg-white transition-all duration-300 border border-gray-100"
              >
                <div className="flex justify-center mb-4 text-[var(--parkin-primary-blue)]">
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-bold text-[var(--parkin-primary-blue)] mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Highlights Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--parkin-dark-gray)] mb-6">
              Investment Highlights
            </h2>
          </motion.div>

          <div className="space-y-8">
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 border-l-4 border-[var(--parkin-secondary-teal)]"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-[var(--parkin-secondary-teal)] rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--parkin-dark-gray)] mb-2">
                      {highlight.title}
                    </h3>
                    <p className="text-gray-600">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer - Following home page design system */}
      <footer className="bg-[var(--parkin-primary-blue)] text-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-[var(--parkin-secondary-teal)] rounded-lg flex items-center justify-center">
                  <span className="text-[var(--parkin-primary-blue)] font-bold text-sm">P</span>
                </div>
                <span className="text-xl font-bold">parkin</span>
              </div>
              <p className="text-white/80 mb-6">
                Smart Parking Solutions Dubai
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">
                  <FileText className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-6">Individuals</h4>
              <ul className="space-y-3 text-white/80">
                <li><a href="#" className="hover:text-white transition-colors">Subscribe</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pay for Parking</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pay Fines</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-6">Investors</h4>
              <ul className="space-y-3 text-white/80">
                <li><a href="#" className="hover:text-white transition-colors">Company Overview</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Financial Reports</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Investor Relations</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-6">More</h4>
              <ul className="space-y-3 text-white/80">
                <li><a href="#" className="hover:text-white transition-colors">About Parkin</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">News & Events</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 mt-12 pt-8 text-center text-white/60">
            <p>&copy; 2025 Parkin. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}