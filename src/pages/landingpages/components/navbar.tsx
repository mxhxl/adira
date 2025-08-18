import React, { useState, useEffect } from 'react';
import { FiShield, FiUser } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const logoSrc = '/BigDataRhinologo.png';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Return null to hide the header when scrolled
  if (isScrolled) {
    return null;
  }

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-200 bg-transparent py-2 sm:py-1"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex justify-between items-center">
        <div className="flex-1 sm:block hidden"></div>
        <img
          src={logoSrc}
          className="h-16 sm:h-20 lg:h-24 object-contain transition-all duration-200"
          alt="Adira Enterprises Logo"
        />
        <div className="flex-1 flex justify-end">
          <Link
            to="/landingpage/adminlogin"
            className="group bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 text-white px-2 py-2 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            title="Admin Portal"
          >
            <div className="flex items-center space-x-1 sm:space-x-2">
              <FiShield className="w-3 h-3 sm:w-4 sm:h-4 group-hover:text-violet-300 transition-colors" />
              <span className="text-xs sm:text-sm font-medium hidden sm:inline">Admin</span>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;