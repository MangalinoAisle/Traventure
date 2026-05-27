// src/components/sections/HeroSection.jsx
import React from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { destinations } from "../../data/content";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[800px] w-full flex items-center justify-center overflow-hidden">
      {/* Background Image & Overlays */}
      <div className="absolute inset-0 w-full h-full">
        {/* Using a stunning global travel image for the main background */}
        <img 
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=2000&q=100" 
          alt="Global Landscape" 
          className="w-full h-full object-cover object-center scale-105 animate-[pulse_20s_ease-in-out_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-[#050505]" />
      </div>

      {/* Giant Transparent Typography */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }} 
        animate={{ opacity: 1, scale: 1 }} 
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute top-[20%] w-full text-center pointer-events-none select-none flex flex-col items-center"
      >
        <span className="text-white/40 tracking-[0.5em] uppercase text-sm mb-4">Discover the world in pure luxury</span>
        <h1 className="text-[16vw] font-black tracking-tighter text-white/10 leading-none">
          VELORA
        </h1>
      </motion.div>

      {/* Floating Destination Cards */}
      <div className="absolute bottom-16 left-0 right-0 px-8 md:px-16 w-full max-w-7xl mx-auto">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="flex flex-wrap md:flex-nowrap items-end gap-4 md:gap-6">
          
          {/* Map through your actual destinations */}
          {destinations.map((dest, idx) => (
            <motion.div 
              key={dest.id} 
              variants={fadeUp} 
              whileHover={{ y: -10 }}
              className="relative group rounded-xl overflow-hidden cursor-pointer w-32 md:w-48 h-64"
            >
              <img src={dest.image} alt={dest.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="text-lg font-semibold tracking-wide text-white">{dest.name}</div>
                <div className="text-xs text-white/60 mb-2">{dest.subtitle}</div>
                <div className="text-sm font-medium text-[#d4af37]">{dest.price}</div>
              </div>
            </motion.div>
          ))}
          
          {/* Hero CTA Block */}
          <motion.div variants={fadeUp} className="ml-auto flex flex-col items-end pb-4 hidden lg:flex">
            <button className="flex items-center gap-4 bg-white/10 backdrop-blur-md border border-white/20 px-8 py-4 rounded-full hover:bg-white hover:text-black transition-all duration-300">
              <span className="tracking-widest uppercase text-sm font-semibold">Explore All</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}