// components/StylishFooter.jsx

import Link from 'next/link';
import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';

const StylishFooter = () => {
  return (
    <footer className="bg-gray-900 text-white border-t border-gray-800">
      <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          
          {/* Column 1: Brand & Copyright */}
          <div>
            <Link href="/" className="text-2xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500 hover:from-teal-300 hover:to-blue-400 transition duration-300">
                Yshop
            </Link>
            <p className="mt-2 text-sm text-gray-400">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-3 text-teal-400">
              Quick Links
            </h3>
            <nav className="space-y-2">
              <Link href="/about" className="text-gray-400 hover:text-white transition duration-200 block text-sm">
                About Us
              </Link>
              <Link href="/services" className="text-gray-400 hover:text-white transition duration-200 block text-sm">
                Services
              </Link>
              <Link href="/contact" className="text-gray-400 hover:text-white transition duration-200 block text-sm">
                Contact
              </Link>
            </nav>
          </div>

          {/* Column 3: Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-3 text-teal-400">
              Connect
            </h3>
            <div className="flex justify-center md:justify-start space-x-4">
              <a href="#" aria-label="GitHub" className="text-gray-400 hover:text-blue-500 transition duration-200">
                <FaGithub size={24} />
              </a>
              <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-blue-400 transition duration-200">
                <FaTwitter size={24} />
              </a>
              <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-blue-600 transition duration-200">
                <FaLinkedin size={24} />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Subtle Bottom Bar with Gradient Separator */}
      <div className="w-full h-1 bg-gradient-to-r from-teal-400 to-blue-500"></div>

    </footer>
  );
};

export default StylishFooter;