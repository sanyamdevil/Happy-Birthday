"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

// 🎉 Birthday Images
const images = [
  { src: "/happy1.jpg", alt: "Harsh birthday moment 1" },
  { src: "/happy2.jpg", alt: "Harsh birthday moment 2" },
  { src: "/happy3.jpg", alt: "Harsh birthday moment 3" },
  { src: "/happy4.jpg", alt: "Harsh birthday moment 4" },
  { src: "/happy5.jpg", alt: "Harsh birthday moment 5" },
  { src: "/happy6.jpg", alt: "Harsh birthday moment 6" },
  { src: "/happy7.jpg", alt: "Harsh birthday moment 7" },
];

export default function BirthdayGallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [startIndex, setStartIndex] = useState(0);
  const heroRef = useRef(null);

  // 🎉 GSAP Animations
  useEffect(() => {
    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current.querySelectorAll("h1, p"),
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, stagger: 0.12, duration: 0.9, ease: "power3.out" }
      );
    }

    gsap.fromTo(
      ".gallery-card",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, stagger: 0.08, duration: 0.8, ease: "power3.out", delay: 0.3 }
    );
  }, []);

  const openLightbox = (index) => {
    setStartIndex(index);
    setLightboxOpen(true);
    document.documentElement.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.documentElement.style.overflow = "";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-indigo-900 text-white">
      {/* 🎉 Hero Section */}
      <section
        ref={heroRef}
        className="text-center py-20 bg-gradient-to-r from-pink-600 to-purple-600 shadow-2xl"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold drop-shadow-lg">
          🎉 Happy Birthday Harsh Mehta 🎉
        </h1>

        <p className="mt-4 text-lg md:text-xl text-gray-100 max-w-3xl mx-auto">
          Celebrating special memories, beautiful moments, and the joy you bring to everyone.  
          Click any photo to view full-screen!
        </p>
      </section>

      {/* 🎉 Photo Count + Buttons */}
      <section className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-gray-300">
          Showing <span className="text-white font-semibold">{images.length}</span> beautiful moments
        </div>

        <div className="flex gap-3">
          <Link
            href="#"
            className="px-4 py-2 rounded-full bg-pink-600 hover:bg-pink-700 transition shadow"
          >
            Birthday Wishes
          </Link>

          <Link
            href="#"
            className="px-4 py-2 rounded-full bg-transparent border border-pink-400 hover:border-pink-600 transition"
          >
            Special Messages
          </Link>
        </div>
      </section>

      {/* 🎉 Gallery Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((img, i) => (
            <motion.figure
              key={i}
              className="gallery-card relative rounded-2xl overflow-hidden shadow-xl cursor-pointer transform-gpu"
              whileHover={{ scale: 1.03 }}
              onClick={() => openLightbox(i)}
            >
              <div className="relative w-full h-56 md:h-64">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover bg-black"
                  priority={i < 4}
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 hover:opacity-100 transition flex items-end p-4">
                <figcaption className="text-sm text-white/90">
                  {img.alt}
                </figcaption>
              </div>
            </motion.figure>
          ))}
        </div>
      </section>

      {/* 🎉 Lightbox Preview */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85">
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white/90 bg-black/40 px-3 py-2 rounded-md hover:bg-black/60 transition z-50"
          >
            ✕
          </button>

          <div className="w-full max-w-5xl mx-auto px-4">
            <Swiper
              modules={[Navigation, Autoplay]}
              navigation
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              initialSlide={startIndex}
              slidesPerView={1}
              spaceBetween={20}
            >
              {images.map((img, idx) => (
                <SwiperSlide key={idx}>
                  <div className="w-full h-[70vh] relative rounded-2xl overflow-hidden shadow-2xl">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-contain bg-black"
                      priority={idx === startIndex}
                    />

                    <div className="absolute bottom-6 left-6 bg-black/40 px-4 py-2 rounded-md">
                      <p className="text-sm text-white">{img.alt}</p>
                      <p className="text-xs text-gray-300 mt-1">Happy Birthday Harsh 🎉</p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      )}
    </div>
  );
}
