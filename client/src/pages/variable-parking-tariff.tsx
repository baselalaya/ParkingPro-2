import React from "react";
import { motion } from "framer-motion";
import { Clock, MapPin, Calendar, AlertCircle, Info, ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Import images (using placeholder paths - you may need to adjust these)
import variableTariffImage from "@assets/image_1753428154625.png";

export default function VariableParkingTariff() {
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

  const faqItems = [
    {
      question: "Why is the parking tariff changing?",
      answer: "Dubai Roads and Transport Authority (RTA) has announced the implementation of flexible parking tariff policies, including event-specific parking fees, as part of a comprehensive strategy to improve traffic flow in the city."
    },
    {
      question: "When will the new parking tariff take effect?",
      answer: "The Grand events parking tariff came into effect on February 17, 2025. The implementation of premium parking and peak hours tariffs will begin on April 4, 2025."
    },
    {
      question: "What counts as a grand event? Is there a list?",
      answer: "Grand events include, but are not limited to, major gatherings like conferences, exhibitions, festivals, and concerts that bring higher traffic. During these events, special parking zones with adjusted rates and event hours will be activated and clearly marked to manage higher demand."
    },
    {
      question: "What are considered high-demand, densely populated areas where premium parking applies?",
      answer: "Premium parking refers to spaces in busy areas with high demand, including those near public transport hubs like metro and bus stations, central business districts, and major shopping areas. These locations are selected based on proximity to public transport (within 500m of a metro station), high parking occupancy during peak hours, and high density and congestion."
    }
  ];

  return (
    <div className="min-h-screen bg-white font-['PT_Sans',sans-serif]">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-[var(--parkin-primary-blue)]">
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center text-white"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              Variable Parking Tariff
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed">
              Starting April 4, 2025 - A new variable tariff system based on peak and off-peak hours for improved parking availability and fairer access
            </p>
          </motion.div>
        </div>
      </section>

      {/* Implementation Alert */}
      <section className="py-12 bg-[var(--parkin-bg-green)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            {...fadeInUp}
            className="flex items-center justify-center gap-4 text-[var(--parkin-primary-blue)]"
          >
            <AlertCircle className="w-8 h-8" />
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-2">Effective April 4, 2025</h3>
              <p className="text-lg">Full implementation of premium parking and peak hours pricing</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Introduction */}
          <motion.div
            {...fadeInUp}
            className="mb-16"
          >
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Text Content */}
              <div>
                <p className="text-xl text-[var(--text-light)] leading-relaxed">
                  Dubai parking rates will be adjusted to a new variable tariff system based on <strong>peak</strong> and <strong>off-peak</strong> hours. 
                  The goal is to improve availability, ease congestion, and ensure fairer and more accessible parking, especially in busy, high-demand areas.
                </p>
              </div>
              
              {/* Image */}
              <div className="flex justify-center">
                <img
                  src="https://cms.parkin.ae/sites/default/files/2025-04/Variable-Parking-Tariff2_2.png"
                  alt="Variable Parking Tariff Information"
                  className="w-full max-w-md rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </motion.div>

          {/* Implementation Timeline */}
          <motion.div
            {...fadeInUp}
            className="mb-20"
          >
            <h2 className="text-4xl font-bold text-[var(--parkin-dark-gray)] mb-12 text-center">
              Implementation Timeline
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                {...stagger}
                transition={{ delay: 0.1 }}
                className="bg-gray-50 rounded-2xl p-8 text-center"
              >
                <Calendar className="w-12 h-12 text-[var(--parkin-primary-blue)] mx-auto mb-4" />
                <h3 className="text-xl font-bold text-[var(--parkin-dark-gray)] mb-3">
                  February 17, 2025
                </h3>
                <p className="text-[var(--text-light)]">
                  Event-specific tariffs took effect
                </p>
              </motion.div>
              <motion.div
                {...stagger}
                transition={{ delay: 0.2 }}
                className="bg-[var(--parkin-bg-green)] rounded-2xl p-8 text-center"
              >
                <Clock className="w-12 h-12 text-[var(--parkin-primary-blue)] mx-auto mb-4" />
                <h3 className="text-xl font-bold text-[var(--parkin-dark-gray)] mb-3">
                  April 4, 2025
                </h3>
                <p className="text-[var(--text-light)]">
                  Full implementation of premium parking and peak hours pricing
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Why the Change */}
          <motion.div
            {...fadeInUp}
            className="mb-20"
          >
            <h2 className="text-4xl font-bold text-[var(--parkin-dark-gray)] mb-12 text-center">
              Why the Change?
            </h2>
            <div className="bg-gray-50 rounded-2xl p-8 mb-8">
              <p className="text-xl text-[var(--text-light)] mb-8 text-center">
                As Dubai grows, parking solutions must evolve. The Variable Parking Tariff Policy addresses parking challenges by:
              </p>
              <div className="grid md:grid-cols-3 gap-8">
                <motion.div
                  {...stagger}
                  transition={{ delay: 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-[var(--parkin-primary-blue)] rounded-2xl flex items-center justify-center mb-4 mx-auto">
                    <MapPin className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--parkin-dark-gray)] mb-3">
                    Refining Classifications
                  </h3>
                  <p className="text-[var(--text-light)]">
                    Introducing tailored guidelines to meet the needs of Dubai's expanding population and rising number of vehicles
                  </p>
                </motion.div>
                <motion.div
                  {...stagger}
                  transition={{ delay: 0.2 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-[var(--parkin-primary-blue)] rounded-2xl flex items-center justify-center mb-4 mx-auto">
                    <Clock className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--parkin-dark-gray)] mb-3">
                    Optimising Management
                  </h3>
                  <p className="text-[var(--text-light)]">
                    Preventing overstays and ensuring availability in high-demand and high-density areas
                  </p>
                </motion.div>
                <motion.div
                  {...stagger}
                  transition={{ delay: 0.3 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-[var(--parkin-primary-blue)] rounded-2xl flex items-center justify-center mb-4 mx-auto">
                    <ChevronRight className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--parkin-dark-gray)] mb-3">
                    Improving Traffic Flow
                  </h3>
                  <p className="text-[var(--text-light)]">
                    Helping you navigate the city more easily, especially during peak hours and major events
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* What This Means */}
          <motion.div
            {...fadeInUp}
            className="mb-20"
          >
            <h2 className="text-4xl font-bold text-[var(--parkin-dark-gray)] mb-12 text-center">
              What Does This Mean for You?
            </h2>
            
            {/* Premium Parking */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-[var(--parkin-primary-blue)] mb-6">
                Premium Parking
              </h3>
              <p className="text-[var(--text-light)] mb-6">
                If you often park in areas like Downtown Dubai, Business Bay, Deira, Jumeirah, or other high-demand and densely populated areas, 
                you'll notice premium parking spaces, designed for easier access to busy zones near public transport, shopping destinations, and business districts.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                  <h4 className="font-bold text-red-800 mb-2">Peak Hours</h4>
                  <p className="text-sm text-red-700 mb-2">8am - 10am & 4pm - 8pm</p>
                  <p className="text-red-800 font-bold">AED 6 for the first hour</p>
                </div>
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
                  <h4 className="font-bold text-yellow-800 mb-2">Off-Peak Hours</h4>
                  <p className="text-sm text-yellow-700 mb-2">10am - 4pm & 8pm - 10pm</p>
                  <p className="text-yellow-800 font-bold">Rates remain unchanged</p>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                  <h4 className="font-bold text-green-800 mb-2">Free Parking</h4>
                  <p className="text-sm text-green-700 mb-2">10pm - 8am & Sundays/holidays</p>
                  <p className="text-green-800 font-bold">Completely free</p>
                </div>
              </div>
            </div>

            {/* Grand Events Parking */}
            <div className="bg-[var(--parkin-bg-green)] rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[var(--parkin-primary-blue)] mb-6">
                Grand Events Parking
              </h3>
              <p className="text-[var(--text-light)] mb-6">
                Attending a big event? During festivals, exhibitions, or conferences, event hours will be implemented in surrounding areas 
                to manage temporary increase in parking demand.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-6 h-6 text-[var(--parkin-primary-blue)] mt-1" />
                  <div>
                    <h4 className="font-bold text-[var(--parkin-dark-gray)] mb-2">Special Zones</h4>
                    <p className="text-[var(--text-light)]">Adjusted rates will apply to handle higher vehicle volume</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Info className="w-6 h-6 text-[var(--parkin-primary-blue)] mt-1" />
                  <div>
                    <h4 className="font-bold text-[var(--parkin-dark-gray)] mb-2">Clear Signage</h4>
                    <p className="text-[var(--text-light)]">Zones will be marked with updated tariffs during the event</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-6 h-6 text-[var(--parkin-primary-blue)] mt-1" />
                  <div>
                    <h4 className="font-bold text-[var(--parkin-dark-gray)] mb-2">Easy Updates</h4>
                    <p className="text-[var(--text-light)]">Check details via our website, Parkin app, and social media</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* FAQ Section */}
          <motion.div
            {...fadeInUp}
            className="mb-20"
          >
            <h2 className="text-4xl font-bold text-[var(--parkin-dark-gray)] mb-12 text-center">
              Variable Parking Tariff FAQs
            </h2>
            <p className="text-xl text-[var(--text-light)] text-center mb-12 max-w-3xl mx-auto">
              Questions about Variable Parking Tariff? Check our tailored answers for a smoother experience. 
              If you can't find what you're looking for, our dedicated support team is just a message away!
            </p>
            <div className="space-y-6">
              {faqItems.map((faq, index) => (
                <motion.div
                  key={index}
                  {...stagger}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-50 rounded-2xl p-8"
                >
                  <h3 className="text-xl font-bold text-[var(--parkin-primary-blue)] mb-4">
                    {faq.question}
                  </h3>
                  <p className="text-[var(--text-light)] leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <motion.button
                className="px-8 py-3 bg-[var(--parkin-primary-blue)] text-white rounded-full font-bold text-sm"
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(0, 80, 96, 0.25)",
                }}
                whileTap={{ scale: 0.98 }}
              >
                Browse All FAQs
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}