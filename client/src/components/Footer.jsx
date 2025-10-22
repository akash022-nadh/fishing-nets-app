import { Fish, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Fish className="h-8 w-8 text-primary-400" />
              <span className="text-xl font-bold text-white">FishNet Shop</span>
            </div>
            <p className="text-sm">
              Your trusted source for high-quality fishing nets and accessories.
              Serving fishermen since 2020.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/products" className="hover:text-primary-400 transition">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-primary-400 transition">
                  Orders
                </Link>
              </li>
              <li>
                <Link to="/stock-requests" className="hover:text-primary-400 transition">
                  Stock Requests
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/products?category=fishing-net" className="hover:text-primary-400 transition">
                  Fishing Nets
                </Link>
              </li>
              <li>
                <Link to="/products?category=accessories" className="hover:text-primary-400 transition">
                  Accessories
                </Link>
              </li>
              <li>
                <Link to="/products?category=ropes" className="hover:text-primary-400 transition">
                  Ropes
                </Link>
              </li>
              <li>
                <Link to="/products?category=repair-kits" className="hover:text-primary-400 transition">
                  Repair Kits
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-primary-400 flex-shrink-0 mt-0.5" />
                <span>123 Harbor Street, Coastal City, CA 12345</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-primary-400" />
                <span>+1 (234) 567-890</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-primary-400" />
                <span>info@fishnetshop.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} FishNet Shop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
