"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  MapPin,
  School,
  Phone,
  Mail,
  Gift,
  Cake,
  Star,
  Heart,
  Sparkles,
} from "lucide-react";


/* --------------------------------------------------
 Floating Background Emojis (FIXED)
--------------------------------------------------- */
const FloatingElements = () => {
  const [positions, setPositions] = useState([]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const newPositions = Array.from({ length: 20 }).map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
    }));

    setPositions(newPositions);
  }, []);

  return (
    <div className="absolute inset-0">
      {positions.map((pos, i) => (
        <motion.div
          key={i}
          className="absolute"
          initial={{ x: pos.x, y: pos.y }}
          animate={{
            y: pos.y - (Math.random() * 150 + 50),
            x: pos.x + (Math.random() * 80 - 40),
            rotate: [0, 360],
          }}
          transition={{
            duration: Math.random() * 6 + 4,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        >
          {i % 3 === 0 ? (
            <Gift className="w-8 h-8 text-yellow-400/30" />
          ) : i % 3 === 1 ? (
            <Star className="w-6 h-6 text-pink-400/30" />
          ) : (
            <Sparkles className="w-7 h-7 text-purple-400/30" />
          )}
        </motion.div>
      ))}
    </div>
  );
};

/* --------------------------------------------------
 Hero Section
--------------------------------------------------- */
const HeroSection = () => (
  <section
    id="home"
    className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900"
  >
    <FloatingElements />

    <div className="relative z-10 text-center px-6">
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 1, type: "spring" }}
        className="mb-8"
      >
        <Cake className="w-24 h-24 mx-auto text-yellow-400 drop-shadow-2xl" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-6xl md:text-8xl font-black mb-4 text-white"
      >
        HAPPY BIRTHDAY
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent mb-6"
      >
        HARSH MEHTA
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.7 }}
        className="text-2xl md:text-3xl text-yellow-300 mb-8 font-semibold"
      >
        🎉 Turning 12 Years Old! 🎉
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="text-xl md:text-2xl text-white/90 mb-12"
      >
        November 15, 2025
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
        className="bg-gradient-to-r from-yellow-400 to-pink-500 text-purple-900 px-12 py-4 rounded-full text-xl font-bold shadow-2xl"
        onClick={() =>
          document.getElementById("wishes")?.scrollIntoView({ behavior: "smooth" })
        }
      >
        Celebrate Now! 🎊
      </motion.button>
    </div>
  </section>
);

/* --------------------------------------------------
 About Section
--------------------------------------------------- */
const AboutSection = () => (
  <section
    id="about"
    className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900"
  >
    <div className="max-w-7xl mx-auto px-6">
      <motion.h2
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-5xl md:text-6xl font-black text-center mb-16 text-white"
      >
        About The Birthday Star ⭐
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="w-full h-96 bg-gradient-to-br from-yellow-400 to-pink-500 rounded-3xl shadow-2xl flex items-center justify-center text-9xl">
            🎂
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <InfoCard icon={<Calendar />} title="Birthday" value="November 15, 2013" />
          <InfoCard icon={<School />} title="School" value="Sant Vivekanand Senior Secondary School" />
          <InfoCard icon={<MapPin />} title="Location" value="Kesupura, Sirsa" />
          <InfoCard icon={<Heart />} title="Brother" value="Sanyam Mehta" />
        </motion.div>
      </div>
    </div>
  </section>
);

const InfoCard = ({ icon, title, value }) => (
  <motion.div
    whileHover={{ scale: 1.05, x: 10 }}
    className="flex items-center gap-4 bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 shadow-xl"
  >
    <div className="text-yellow-400 text-3xl">{icon}</div>
    <div>
      <div className="text-yellow-300 font-semibold text-sm">{title}</div>
      <div className="text-white text-lg font-bold">{value}</div>
    </div>
  </motion.div>
);

/* --------------------------------------------------
 Wishes Section
--------------------------------------------------- */
const WishesSection = () => {
  const wishes = [
    {
      quote: "Happy Birthday, Harsh! May your day be filled with joy, laughter, and endless fun! 🎉",
      emoji: "🎊",
    },
    {
      quote: "Wishing you a fantastic year ahead filled with success, happiness, and amazing adventures! 🚀",
      emoji: "🌟",
    },
    {
      quote: "May all your dreams come true and your birthday be as special as you are! ✨",
      emoji: "🎁",
    },
    {
      quote: "Happy 12th Birthday! Keep shining bright and spreading happiness everywhere! 🌈",
      emoji: "🎈",
    },
    {
      quote: "Here's to another year of wonderful memories and endless smiles! 😊",
      emoji: "🎂",
    },
    {
      quote: "May this year bring you good luck, health, and happiness! 🍀",
      emoji: "💫",
    },
  ];

  return (
    <section
      id="wishes"
      className="py-20 bg-gradient-to-br from-pink-900 via-purple-900 to-blue-900"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-black text-center mb-16 text-white"
        >
          Birthday Wishes & Quotes 💌
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {wishes.map((wish, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="bg-gradient-to-br from-yellow-400/20 to-pink-500/20 backdrop-blur-lg border-2 border-white/30 rounded-3xl p-8 shadow-2xl"
            >
              <div className="text-6xl text-center mb-4">{wish.emoji}</div>
              <p className="text-white text-lg text-center leading-relaxed">{wish.quote}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* --------------------------------------------------
 Gallery
--------------------------------------------------- */
const GallerySection = () => {
  const images = ["🎂", "🎁", "🎈", "🎉", "🎊", "🎀", "🍰", "🎵"];

  return (
    <section
      id="gallery"
      className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-black text-center mb-16 text-white"
        >
          Birthday Celebration 🎨
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {images.map((e, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="aspect-square bg-gradient-to-br from-yellow-400 to-pink-500 rounded-3xl shadow-xl text-8xl flex items-center justify-center"
            >
              {e}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* --------------------------------------------------
 Contact
--------------------------------------------------- */
const ContactSection = () => (
  <section
    id="contact"
    className="py-20 bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900"
  >
    <div className="max-w-4xl mx-auto px-6">
      <motion.h2
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-5xl md:text-6xl font-black text-center mb-16 text-white"
      >
        Get In Touch 📞
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-10 shadow-2xl"
      >
        <ContactItem icon={<Phone />} label="Phone" value="9253387812" />
        <ContactItem icon={<Mail />} label="Email" value="sanyamcsekuk@gmail.com" />
        <ContactItem icon={<Heart />} label="From" value="Your Brother, Sanyam Mehta" />

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="mt-8 p-6 bg-gradient-to-r from-yellow-400 to-pink-500 rounded-2xl text-center"
        >
          <p className="text-purple-900 text-xl font-bold">
            "Happy Birthday, Harsh! Love you always! 💕"
          </p>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

const ContactItem = ({ icon, label, value }) => (
  <motion.div whileHover={{ x: 10 }} className="flex items-center gap-4 mb-6">
    <div className="text-yellow-400 text-2xl">{icon}</div>
    <div>
      <div className="text-yellow-300 text-sm font-semibold">{label}</div>
      <div className="text-white text-lg font-bold">{value}</div>
    </div>
  </motion.div>
);


/* --------------------------------------------------
 Main Export
--------------------------------------------------- */
export default function BirthdayWebsite() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <AboutSection />
      <WishesSection />
      <GallerySection />
      <ContactSection />
    </div>
  );
}
