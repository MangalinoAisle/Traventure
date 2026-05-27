import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.8 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        scrolled ? "bg-black/40 backdrop-blur-md border-white/10 py-4" : "bg-transparent border-transparent py-6"
      } px-8 md:px-16 flex items-center justify-between text-white`}
    >
      <div className="flex items-center gap-2 cursor-pointer">
        <Globe className="w-5 h-5" />
        <span className="tracking-widest text-sm font-semibold uppercase">Japan Tours</span>
      </div>
      <button className="px-6 py-2 rounded-full border border-white/30 hover:bg-white hover:text-black transition-all duration-300 text-sm tracking-widest uppercase">
        Book
      </button>
    </motion.nav>
  );
}