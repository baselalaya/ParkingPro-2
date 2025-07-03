import { motion } from "framer-motion";
import { useState } from "react";
import { Search, MapPin, Clock, CreditCard, Shield, Bell, Smartphone, Car, Phone, MessageCircle, Users } from "lucide-react";
import Preloader from "../components/preloader";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedZone, setSelectedZone] = useState("");
  const [selectedDuration, setSelectedDuration] = useState("");

  const handleComplete = () => {
    setIsLoading(false);
  };

  if (isLoading) {
    return <Preloader onComplete={handleComplete} />;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="text-2xl font-bold text-primary-400">parkin</div>
              </div>
              <nav className="hidden md:ml-6 md:flex md:space-x-8">
                <a href="#" className="text-gray-900 hover:text-primary-400 px-3 py-2 text-sm font-medium">Home</a>
                <a href="#" className="text-gray-500 hover:text-primary-400 px-3 py-2 text-sm font-medium">Services</a>
                <a href="#" className="text-gray-500 hover:text-primary-400 px-3 py-2 text-sm font-medium">About</a>
                <a href="#" className="text-gray-500 hover:text-primary-400 px-3 py-2 text-sm font-medium">Help</a>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-gray-500 hover:text-primary-400">Login</button>
              <button className="bg-secondary-400 text-white px-4 py-2 rounded-lg font-medium hover:bg-secondary-500">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Variable parking tariff
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Smart parking solutions that adapt to your needs. Find, book, and pay for parking seamlessly across Dubai.
              </p>

              {/* Parking Search Form */}
              <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <select 
                      value={selectedZone}
                      onChange={(e) => setSelectedZone(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-transparent"
                    >
                      <option value="">Choose Location</option>
                      <option value="dubai-mall">Dubai Mall</option>
                      <option value="burj-khalifa">Burj Khalifa</option>
                      <option value="marina">Dubai Marina</option>
                      <option value="downtown">Downtown</option>
                    </select>
                  </div>
                  <div className="relative">
                    <Clock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <select 
                      value={selectedDuration}
                      onChange={(e) => setSelectedDuration(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-transparent"
                    >
                      <option value="">Duration</option>
                      <option value="1h">1 Hour</option>
                      <option value="2h">2 Hours</option>
                      <option value="4h">4 Hours</option>
                      <option value="8h">8 Hours</option>
                    </select>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-primary-400 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-500 flex items-center justify-center"
                  >
                    <Search className="h-5 w-5 mr-2" />
                    Search
                  </motion.button>
                </div>
                <div className="text-sm text-gray-500">
                  From <span className="font-bold text-gray-900">AED 5.0</span> per hour
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Professional woman using parking app"
                  className="rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute top-4 right-4 bg-secondary-400 text-white px-4 py-2 rounded-full text-sm font-medium">
                Pay Now
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-secondary-400/20 rounded-full"></div>
              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-primary-400/20 rounded-full"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How to Pay for Parking */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How to Pay for Parking</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Download the App",
                description: "Get the Parkin app from App Store or Google Play",
                image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                color: "bg-blue-500"
              },
              {
                title: "Parking Spot Locator",
                description: "Find available parking spots near your destination",
                image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                color: "bg-red-500"
              },
              {
                title: "Smart Purchases",
                description: "Pay securely through the app with digital payment methods",
                image: "https://images.unsplash.com/photo-1560472355-536de3962603?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                color: "bg-primary-400"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-48">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  <div className={`absolute top-4 left-4 w-8 h-8 ${item.color} rounded-full flex items-center justify-center text-white font-bold text-sm`}>
                    {index + 1}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                  <button className="mt-4 text-primary-400 font-medium hover:text-primary-500">
                    Learn More
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Discover the Key to Stress-Free Parking */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Discover the Key to Stress-Free Parking!</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Seamless Experience",
                description: "Effortless parking from search to payment with our intuitive platform."
              },
              {
                icon: Bell,
                title: "Effortless Transactions",
                description: "Quick and secure payments with multiple payment options available."
              },
              {
                icon: Users,
                title: "24/7 Customer Support",
                description: "Round-the-clock assistance to help you with any parking needs."
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary-100 rounded-full mb-6">
                  <feature.icon className="h-8 w-8 text-secondary-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* New Featured */}
      <section className="py-16 bg-gradient-to-r from-primary-400 to-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-white"
            >
              <h2 className="text-3xl font-bold mb-4">New Featured</h2>
              <p className="text-lg mb-6 text-blue-100">
                Discover our latest innovative parking solutions designed to make your experience even better.
              </p>
              <button className="bg-white text-primary-400 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                Explore Now
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-secondary-400 rounded-lg h-20"></div>
                  <div className="bg-white/20 rounded-lg h-20"></div>
                  <div className="bg-white/20 rounded-lg h-20"></div>
                  <div className="bg-secondary-400 rounded-lg h-20"></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Explore Our Most Popular Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Explore Our Most Popular Services</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Pay Parking Fines",
                description: "Quickly pay your parking fines online",
                image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "Pay for Parking",
                description: "Convenient digital parking payments",
                image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "Subscribe to Parking",
                description: "Monthly parking subscriptions available",
                image: "https://images.unsplash.com/photo-1556742393-d75f468bfcb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
              },
              {
                title: "Visitor Parking",
                description: "Guest parking solutions for visitors",
                image: "https://images.unsplash.com/photo-1486312338219-ce68e2c4b8bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="h-48">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                  <button className="text-primary-400 font-medium hover:text-primary-500">
                    Learn More
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Personalized Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Personalized Features for the Ultimate Parking Convenience</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Personalized Notifications",
                description: "Get customized alerts about your parking sessions and available spots",
                image: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                icon: Smartphone
              },
              {
                title: "Multi-Vehicle Management",
                description: "Manage multiple vehicles and their parking needs from one account",
                image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                icon: Car
              },
              {
                title: "Contactless Payments",
                description: "Secure and convenient payment options for a seamless experience",
                image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                icon: CreditCard
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                <div className="relative h-64 rounded-2xl overflow-hidden">
                  <img src={feature.image} alt={feature.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <feature.icon className="h-8 w-8 mb-3" />
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-200">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Need Help */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Need Help?</h2>
            <p className="text-lg text-gray-600 mb-8">
              Our support team is here to assist you 24/7 with any parking-related questions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center bg-primary-400 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-500 transition-colors">
                <Phone className="h-5 w-5 mr-2" />
                Call Support
              </button>
              <button className="inline-flex items-center bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                <MessageCircle className="h-5 w-5 mr-2" />
                Live Chat
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary-400 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold mb-4">parkin</div>
              <p className="text-blue-100 mb-4">Smart parking solutions for modern cities</p>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-white/20 rounded"></div>
                <div className="w-8 h-8 bg-white/20 rounded"></div>
                <div className="w-8 h-8 bg-white/20 rounded"></div>
              </div>
            </div>
            <div>
              <h3 className="font-bold mb-4">Services</h3>
              <ul className="space-y-2 text-blue-100">
                <li><a href="#" className="hover:text-white">Pay for Parking</a></li>
                <li><a href="#" className="hover:text-white">Find Parking</a></li>
                <li><a href="#" className="hover:text-white">Parking Fines</a></li>
                <li><a href="#" className="hover:text-white">Subscriptions</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Company</h3>
              <ul className="space-y-2 text-blue-100">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Press</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Support</h3>
              <ul className="space-y-2 text-blue-100">
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Download App</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-blue-300/20 mt-8 pt-8 text-center text-blue-100">
            <p>&copy; 2025 Parkin.ae. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}