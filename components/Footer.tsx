import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
               <div className="w-8 h-8 rounded-lg bg-nepal-secondary flex items-center justify-center">
                 <span className="text-white font-bold text-lg">N</span>
               </div>
               <span className="font-sans font-bold text-xl tracking-tight text-white">
                 Nepal<span className="text-nepal-secondary">Connect</span>
               </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Connecting Nepal's vibrant communities worldwide. Join the largest digital network for Nepali culture, business, and events.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-nepal-secondary transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-nepal-secondary transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-nepal-secondary transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-nepal-secondary transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6">Platform</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-nepal-secondary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-nepal-secondary transition-colors">Communities</a></li>
              <li><a href="#" className="hover:text-nepal-secondary transition-colors">Events Calendar</a></li>
              <li><a href="#" className="hover:text-nepal-secondary transition-colors">Business Directory</a></li>
              <li><a href="#" className="hover:text-nepal-secondary transition-colors">Latest News</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-bold text-lg mb-6">Support</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-nepal-secondary transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-nepal-secondary transition-colors">Safety Guidelines</a></li>
              <li><a href="#" className="hover:text-nepal-secondary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-nepal-secondary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-nepal-secondary transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold text-lg mb-6">Stay Updated</h3>
            <p className="text-gray-400 text-sm mb-4">Subscribe to our newsletter for the latest Nepali events and community updates.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Enter email address" 
                className="bg-gray-800 text-white px-4 py-2 rounded-l-lg outline-none focus:ring-1 focus:ring-nepal-secondary w-full text-sm"
              />
              <button className="bg-nepal-secondary px-4 py-2 rounded-r-lg hover:bg-orange-600 transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© 2024 Nepal Connect Platform. All rights reserved.</p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Made with ❤️ in Kathmandu</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
