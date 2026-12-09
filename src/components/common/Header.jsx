import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaChevronDown, FaEnvelope, FaPhone, FaLinkedin, FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
import Navbar from './Navbar';
import MobileMenu from './MobileMenu';
import Button from './Button';
import logo from '../../images/logo.png';

const Header = () => {
  const [branchDropdownOpen, setBranchDropdownOpen] = useState(false);

  return (
    <motion.header 
      className="bg-white shadow-md sticky top-0 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
    >
      {/* Top Info Bar - Hidden on mobile */}
      <div className="hidden lg:block text-white py-2 text-sm" style={{ backgroundColor: '#0C4A56' }}>
        <div className="container-custom">
          <div className="flex items-center justify-between gap-3">
            {/* Left Side - Address */}
            <div className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-base" style={{ color: '#3FAFBF' }} />
              <span>Rama Complex, 163, Zone-1, S-I, 3rd Floor, M.P. Nagar, Bhopal (M.P.) 462011</span>
            </div>

            {/* Right Side - Info Items */}
            <div className="flex items-center gap-4 lg:gap-6">
              {/* Social Media Icons */}
              <div className="flex items-center gap-3">
                <a href="https://www.linkedin.com/company/a-v-m-s-associates/" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
                  <FaLinkedin size={18} style={{ color: '#3FAFBF' }} />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
                  <FaFacebookF size={18} style={{ color: '#3FAFBF' }} />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
                  <FaInstagram size={18} style={{ color: '#3FAFBF' }} />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
                  <FaTwitter size={18} style={{ color: '#3FAFBF' }} />
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center gap-2">
                <FaEnvelope className="text-base" style={{ color: '#3FAFBF' }} />
                <a href="mailto:contact@caavms.com" className="text-white hover:text-gray-200 transition-colors">
                  contact@caavms.com
                </a>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-2">
                <FaPhone className="text-base" style={{ color: '#3FAFBF' }} />
                <a href="tel:07552555642" className="text-white hover:text-gray-200 transition-colors">
                  0755-2555642
                </a>
              </div>

              {/* Branches Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setBranchDropdownOpen(!branchDropdownOpen)}
                  onMouseEnter={() => setBranchDropdownOpen(true)}
                  onMouseLeave={() => setBranchDropdownOpen(false)}
                  className="flex items-center gap-2 hover:text-gray-200 transition-colors"
                >
                  <span>Branches</span>
                  <FaChevronDown className="text-xs" />
                </button>
                
                {branchDropdownOpen && (
  <div
    onMouseEnter={() => setBranchDropdownOpen(true)}
    onMouseLeave={() => setBranchDropdownOpen(false)}
    className="absolute left-0 mt-2 w-40 bg-white text-gray-800 rounded-md shadow-lg py-1 z-50"
  >
    {["Indore", "Mumbai", "New Delhi", "Rajkot (Gujrat)"].map((branch) => (
      <div
        key={branch}
        className="px-4 py-2 hover:bg-gray-100 cursor-pointer transition-colors"
        style={{ color: '#3FAFBF' }}
      >
        {branch}
      </div>
    ))}
  </div>
)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container-custom">
        <div className="flex items-center justify-between py-4">
          {/* Logo/Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src={logo} 
              alt="A V M S & Associates Chartered Accountants Logo" 
              className="h-16 w-18 object-contain transition-transform duration-300 self-center"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-[18px] lg:text-[20px] font-bold whitespace-nowrap group-hover:opacity-90 transition-all duration-300" style={{ fontFamily: '"Playfair Display", serif', letterSpacing: '0.08em', color: '#1B6575' }}>
                A V M S & ASSOCIATES
              </span>
              <span className="text-[12px] lg:text-[14px] font-semibold tracking-[0.10em] whitespace-nowrap" style={{ fontFamily: '"Playfair Display", serif', color: '#1B6575' }}>
                CHARTERED ACCOUNTANTS
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center">
            <Navbar />
          </div>

          {/* Mobile Menu */}
          <MobileMenu />
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
