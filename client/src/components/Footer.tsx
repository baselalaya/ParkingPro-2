import parkinLogo from '@assets/parkin-logo.svg';
import appStoreIcon from '@assets/appstore.svg';
import googlePlayIcon from '@assets/google-play.svg';

export default function Footer() {
  return (
    <footer className="bg-[var(--parkin-primary-blue)] text-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Logo and Tagline Section */}
          <div className="md:col-span-1">
            <img
              src={parkinLogo}
              alt="Parkin Logo"
              className="h-12 w-auto mb-4 filter brightness-0 invert"
            />
            <p className="text-white text-sm mb-8 font-medium">
              Easy Parking Effortless Living
            </p>

            {/* Get the App Section */}
            <div className="mb-6">
              <h4 className="text-white font-bold text-sm mb-4">
                Get the App
              </h4>
              <div className="flex flex-col space-y-3">
                <a href="#" className="inline-block">
                  <img
                    src={appStoreIcon}
                    alt="Download on the App Store"
                    className="h-12 w-auto hover:opacity-80 transition-opacity filter brightness-0 invert"
                  />
                </a>
                <a href="#" className="inline-block">
                  <img
                    src={googlePlayIcon}
                    alt="Get it on Google Play"
                    className="h-12 w-auto hover:opacity-80 transition-opacity filter brightness-0 invert"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Individuals Section */}
          <div>
            <h3 className="text-white font-bold text-base mb-6">
              Individuals
            </h3>
            <ul className="space-y-3 text-white text-sm">
              <li>
                <a href="#" className="hover:text-gray-200 transition-colors">
                  Subscribe
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-200 transition-colors">
                  Pay For Parking
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-200 transition-colors">
                  Pay Fines
                </a>
              </li>
            </ul>
          </div>

          {/* Investors Section */}
          <div>
            <h3 className="text-white font-bold text-base mb-6">Investors</h3>
            <ul className="space-y-3 text-white text-sm">
              <li>
                <a href="#" className="hover:text-gray-200 transition-colors">
                  Company Overview
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-200 transition-colors">
                  Share price information
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-200 transition-colors">
                  Dubai Financial Market (DFM) Announcements
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-200 transition-colors">
                  Results, Reports, and Presentations
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-200 transition-colors">
                  Corporate Governance
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-200 transition-colors">
                  Sustainability
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-200 transition-colors">
                  Initial Public Offering (IPO)
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-200 transition-colors">
                  Investor Relations (IR) / Media Enquiries
                </a>
              </li>
            </ul>
          </div>

          {/* More Section */}
          <div>
            <h3 className="text-white font-bold text-base mb-6">More</h3>
            <ul className="space-y-3 text-white text-sm">
              <li>
                <a href="#" className="hover:text-gray-200 transition-colors">
                  About Parkin
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-200 transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-200 transition-colors">
                  Parkin FAQs
                </a>
              </li>
              <li>
                <a href="/blog" className="hover:text-gray-200 transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="/app"
                  className="hover:text-gray-200 transition-colors"
                >
                  Mobile App
                </a>
              </li>
              <li>
                <a
                  href="/hero-demo"
                  className="hover:text-gray-200 transition-colors"
                >
                  Hero Demo
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-200 transition-colors">
                  Partners
                </a>
              </li>
              <li>
                <a href="/news-room" className="hover:text-gray-200 transition-colors">
                  News Room
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-200 transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-200 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-200 transition-colors">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section with Copyright and Social */}
        <div className="border-t border-white/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white text-sm mb-4 md:mb-0">
            © 2025 Parkin All rights reserved.
          </p>

          {/* Social Media Icons */}
          <div className="flex space-x-4">
            <a
              href="#"
              className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <span className="text-white text-sm font-bold">X</span>
            </a>
            <a
              href="#"
              className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <span className="text-white text-sm font-bold">IG</span>
            </a>
            <a
              href="#"
              className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <span className="text-white text-sm font-bold">FB</span>
            </a>
            <a
              href="#"
              className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <span className="text-white text-sm font-bold">IN</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}