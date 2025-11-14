"use client";

import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-purple-950 py-10">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="text-4xl mb-4">🎂</div>

        <h3 className="text-2xl font-bold text-white mb-2">
          Happy Birthday Harsh Mehta!
        </h3>

        <p className="text-white/70 mb-6">Made with ❤️ by Sanyam Mehta</p>

        <div className="flex justify-center gap-4 text-yellow-400 text-3xl">
          <motion.div whileHover={{ scale: 1.3, rotate: 360 }}>🎈</motion.div>
          <motion.div whileHover={{ scale: 1.3, rotate: 360 }}>🎉</motion.div>
          <motion.div whileHover={{ scale: 1.3, rotate: 360 }}>🎊</motion.div>
        </div>

        <p className="text-white/50 mt-6 text-sm">© 2025 All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
