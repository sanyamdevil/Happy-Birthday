import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "./component/Footer";
import Navbar from "./component/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "🎉 Happy Birthday Harsh Mehta",
  description:
    "A beautiful animated birthday website dedicated to Harsh Mehta with heartfelt wishes, photos, memories, and creative animations using Next.js, GSAP, Swiper, and Framer Motion.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* ✅ Website Icon (Favicon) */}
        <link rel="icon" href="/logo1.jpg" sizes="any" />
      </head>

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
