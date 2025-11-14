"use client";

import React, { useEffect, useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform
} from "framer-motion";
import {
  Cake,
  Calendar,
  School,
  MapPin,
  Gift,
  Heart,
  Sparkles,
  Star,
  PartyPopper
} from "lucide-react";

// Safe Image + Link for local preview
const Image = ({ src, alt, className }) => (
  <img src={src} alt={alt} className={className} />
);
const Link = ({ href, children }) => <a href={href}>{children}</a>;

export default function BirthdayPage() {
  const [mounted, setMounted] = useState(false);
  const [balloonPositions, setBalloonPositions] = useState([]);

  // Avoid SSR crash for window.innerWidth
  useEffect(() => {
    setMounted(true);
    const positions = Array.from({ length: 15 }).map(() => ({
      x: Math.random() * window.innerWidth,
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 15
    }));
    setBalloonPositions(positions);
  }, []);

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef });
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3], [1, 0.8]);

  const balloons = ["🎈", "🎉", "🎊", "🎁", "🎂", "✨", "🌟", "💫"];

  const wishes = [
    {
      text: "May your birthday be filled with sunshine and smiles, laughter, love, and cheer!",
      icon: <Sparkles className="w-8 h-8" />
    },
    {
      text: "Wishing you a day filled with happiness and a year filled with joy!",
      icon: <Heart className="w-8 h-8" />
    },
    {
      text: "May all your dreams and wishes come true on this special day!",
      icon: <Star className="w-8 h-8" />
    },
    {
      text: "Here's to another year of adventures, growth, and wonderful memories!",
      icon: <Gift className="w-8 h-8" />
    }
  ];

  const quotes = [
    {
      text: "The more you praise and celebrate your life, the more there is in life to celebrate.",
      author: "Oprah Winfrey"
    },
    {
      text: "Age is merely the number of years the world has been enjoying you.",
      author: "Unknown"
    },
    {
      text: "Today you are you! That is truer than true! There is no one alive who is you-er than you!",
      author: "Dr. Seuss"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-orange-600 overflow-x-hidden">

      {/* Floating Balloons — Fixed for SSR */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {mounted &&
          balloonPositions.map((pos, i) => (
            <motion.div
              key={i}
              className="absolute text-4xl"
              initial={{ y: "100vh", x: pos.x }}
              animate={{
                y: "-100vh",
                x: Math.random() * window.innerWidth
              }}
              transition={{
                duration: pos.duration,
                repeat: Infinity,
                delay: pos.delay
              }}
            >
              {balloons[i % balloons.length]}
            </motion.div>
          ))}
      </div>

      {/* HERO SECTION */}
      <motion.section
        ref={heroRef}
        style={{ opacity, scale }}
        className="relative min-h-screen flex items-center justify-center px-4 py-20"
      >
        <div className="text-center z-10 max-w-5xl mx-auto">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 1 }}
            className="mb-8"
          >
            <PartyPopper className="w-24 h-24 mx-auto text-yellow-300 drop-shadow-2xl" />
          </motion.div>

          <h1 className="text-7xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 drop-shadow-xl">
            HAPPY BIRTHDAY
          </h1>

          <h2 className="text-5xl md:text-7xl text-white font-bold drop-shadow-lg mt-4">
            Harsh Mehta
          </h2>

          <div className="flex justify-center items-center gap-3 text-yellow-200 text-3xl mt-8">
            <Cake className="w-10 h-10" />
            Turning 12!
            <Cake className="w-10 h-10" />
          </div>

          <div className="text-xl text-white/90 mt-6">November 15, 2025</div>
        </div>
      </motion.section>

      {/* ABOUT SECTION */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center mb-16">
          <h2 className="text-6xl text-white font-black drop-shadow-lg">
            About The Birthday Star ⭐
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {/* Info Left */}
          <div className="space-y-8">

            {/* Birthday */}
            <div className="bg-white/10 p-8 rounded-3xl border border-white/20 backdrop-blur-lg">
              <div className="flex gap-4 items-center">
                <div className="bg-yellow-500 p-4 rounded-2xl">
                  <Calendar className="text-white w-8 h-8" />
                </div>
                <div>
                  <p className="text-white/70 text-sm">Birthday</p>
                  <p className="text-white text-xl font-bold">
                    November 15, 2025
                  </p>
                </div>
              </div>
            </div>

            {/* School */}
            <div className="bg-white/10 p-8 rounded-3xl border border-white/20 backdrop-blur-lg">
              <div className="flex gap-4 items-center">
                <div className="bg-pink-500 p-4 rounded-2xl">
                  <School className="text-white w-8 h-8" />
                </div>
                <div>
                  <p className="text-white/70 text-sm">School</p>
                  <p className="text-white text-xl font-bold">
                    Sant Vivekanand Senior Secondary School
                  </p>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="bg-white/10 p-8 rounded-3xl border border-white/20 backdrop-blur-lg">
              <div className="flex gap-4 items-center">
                <div className="bg-blue-500 p-4 rounded-2xl">
                  <MapPin className="text-white w-8 h-8" />
                </div>
                <div>
                  <p className="text-white/70 text-sm">Location</p>
                  <p className="text-white text-xl font-bold">
                    Kesupura, Sirsa
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Animated Age */}
          <div className="flex justify-center items-center">
            <motion.div
              className="w-80 h-80 rounded-full bg-gradient-to-br from-purple-400 to-pink-400
              border-8 border-white/30 flex items-center justify-center text-white text-9xl font-black shadow-2xl"
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            >
              12
            </motion.div>
          </div>
        </div>
      </section>

      {/* WISHES */}
      <section className="py-20 px-4 bg-black/20">
        <div className="text-center mb-16">
          <h2 className="text-6xl font-black text-white">Birthday Wishes 🎉</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {wishes.map((w, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/10 p-8 rounded-3xl backdrop-blur-lg border border-white/20"
            >
              <div className="text-yellow-300 mb-4">{w.icon}</div>
              <p className="text-white text-lg">{w.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* QUOTES */}
      <section className="py-20 px-4">
        <div className="text-center mb-16">
          <h2 className="text-6xl font-black text-white">Inspirational Quotes ✨</h2>
        </div>

        <div className="max-w-5xl mx-auto space-y-10">
          {quotes.map((q, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -80 : 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white/10 p-10 rounded-3xl border border-white/20 backdrop-blur-lg"
            >
              <p className="text-white text-3xl italic mb-4">"{q.text}"</p>
              <p className="text-yellow-300 text-right text-xl">— {q.author}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONGRATS */}
      <section className="py-20 px-4 bg-gradient-to-r from-yellow-500/20 to-orange-500/20">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-7xl font-black text-white mb-6">CONGRATULATIONS!</h2>
          <p className="text-3xl text-yellow-200 mb-10 leading-relaxed">
            Another amazing year begins! May this year bring you endless joy,
            success, and unforgettable moments!
          </p>
          <motion.div
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-8xl"
          >
            🎊🎉🎈
          </motion.div>
        </div>
      </section>

      {/* FINAL MESSAGE */}
      <section className="py-32 px-4 text-center">
        <h2 className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300">
          Have a Blast! 🚀
        </h2>
        <p className="text-3xl text-white mt-6">Make this year the best one yet! 🎂✨</p>
      </section>
    </div>
  );
}
