'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaHome, FaUser, FaFolderOpen, FaEnvelope } from 'react-icons/fa';

const iconVariants = {
  initial: { x: 0, scale: 1 },
  hover: {
    x: -5,
    scale: 1,
    transition: { type: 'spring', stiffness: 200, damping: 15 },
  },
};

export default function Navbar() {
  const handleScroll = (e: React.MouseEvent<HTMLDivElement, MouseEvent>, targetId: string) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      variants={iconVariants}
      initial="initial"
      whileHover={{
        x: -10,
        scale: 1.1,
        transition: { type: 'spring', stiffness: 300, damping: 15 },
      }}
      className="fixed right-0 top-1/2 transform -translate-y-1/2 flex flex-col gap-6 bg-[#f9f9f9] p-4 shadow-md z-50 rounded-l-lg"
    >
      <div className="flex flex-col gap-6">

        {/* Home */}
        <Link href="#home" scroll={false}>
          <motion.div
            variants={iconVariants}
            initial="initial"
            whileHover="hover"
            onClick={(e) => handleScroll(e, '#home')}
            className="group relative flex items-center justify-center cursor-pointer"
          >
            <FaHome className="text-3xl text-[#3f20f8] group-hover:text-[#30208c] transition-colors duration-300" />
            <span className="absolute right-full mr-5 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap transition-opacity duration-300">
              Home
            </span>
          </motion.div>
        </Link>

        {/* About */}
        <Link href="#about" scroll={false}>
          <motion.div
            variants={iconVariants}
            initial="initial"
            whileHover="hover"
            onClick={(e) => handleScroll(e, '#about')}
            className="group relative flex items-center justify-center cursor-pointer"
          >
            <FaUser className="text-3xl text-[#3f20f8] group-hover:text-[#30208c] transition-colors duration-300" />
            <span className="absolute right-full mr-5 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap transition-opacity duration-300">
              About
            </span>
          </motion.div>
        </Link>

        {/* Portfolio */}
        <Link href="#portfolio" scroll={false}>
          <motion.div
            variants={iconVariants}
            initial="initial"
            whileHover="hover"
            onClick={(e) => handleScroll(e, '#portfolio')}
            className="group relative flex items-center justify-center cursor-pointer"
          >
            <FaFolderOpen className="text-3xl text-[#3f20f8] group-hover:text-[#30208c] transition-colors duration-300" />
            <span className="absolute right-full mr-5 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap transition-opacity duration-300">
              Portfolio
            </span>
          </motion.div>
        </Link>

        {/* Contact */}
        <Link href="#contact" scroll={false}>
          <motion.div
            variants={iconVariants}
            initial="initial"
            whileHover="hover"
            onClick={(e) => handleScroll(e, '#contact')}
            className="group relative flex items-center justify-center cursor-pointer"
          >
            <FaEnvelope className="text-3xl text-[#3f20f8] group-hover:text-[#30208c] transition-colors duration-300" />
            <span className="absolute right-full mr-5 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap transition-opacity duration-300">
              Contact
            </span>
          </motion.div>
        </Link>

      </div>
    </motion.nav>
  );
}
