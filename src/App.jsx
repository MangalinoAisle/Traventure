import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Globe, MapPin, Calendar, Users, ChevronRight, Star, 
  Menu, Check, Mail, Phone, ShieldCheck, Award, X, ChevronDown, 
  ArrowLeft, Camera, Compass, Heart, Zap, Shield, Trophy, Target
} from "lucide-react";

const destinations = [
  { 
    id: 1, name: "Bali", country: "Indonesia", tagline: "Island of the Gods", price: "₱75,000", rating: 4.9, reviews: 2847, 
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80", tags: ["Beach", "Culture", "Spa"], duration: "7 Days", highlight: "Most Popular",
    about: "Experience the ultimate tropical paradise. Bali blends spectacular mountain scenery, beautiful beaches, and a deeply spiritual and unique culture. From the lush rice terraces of Ubud to the vibrant beach clubs of Seminyak, this journey is designed to rejuvenate your soul and senses.",
    highlights: ["Private villa accommodation with infinity pool", "Guided purification ceremony at Tirta Empul", "Sunrise hike up Mount Batur", "Traditional Balinese cooking class"],
    gallery: [
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=600&q=80",
      "https://images.unsplash.com/photo-1554481923-a6918bd997bc?w=600&q=80",
      "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=600&q=80"
    ],
    priceNum: 75000
  },
  { 
    id: 2, name: "Japan", country: "East Asia", tagline: "Where tradition meets future", price: "₱127,500", rating: 4.8, reviews: 3124, 
    image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80", tags: ["Culture", "Food", "History"], duration: "10 Days", highlight: "Editor's Pick",
    about: "A seamless blend of ancient traditions and ultra-modern technology. Wander through serene bamboo forests in Kyoto, experience the neon-lit energy of Tokyo, and relax in natural hot springs overlooking Mount Fuji.",
    highlights: ["First-class Bullet Train (Shinkansen) passes", "Authentic Ryokan stay with private Onsen", "Exclusive sushi-making masterclass in Tokyo", "Geisha district walking tour in Kyoto"],
    gallery: [
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80",
      "https://images.unsplash.com/photo-1522383225653-ed111181a951?w=600&q=80",
      "https://images.unsplash.com/photo-1542931287-023b922fa89b?w=600&q=80"
    ],
    priceNum: 127500
  },
  { 
    id: 3, name: "Switzerland", country: "Europe", tagline: "Alpine dreams & crystal skies", price: "₱202,500", rating: 4.9, reviews: 1893, 
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", tags: ["Mountains", "Skiing", "Luxury"], duration: "8 Days", highlight: "Luxury Choice",
    about: "Breathe in the crisp alpine air. Switzerland offers unparalleled majestic landscapes, pristine lakes, and charming villages. Whether you are seeking world-class skiing in Zermatt or a luxurious scenic train ride through the Alps, this is European elegance at its peak.",
    highlights: ["Glacier Express panoramic train journey", "Luxury Chalet stay with views of the Matterhorn", "Private Swiss chocolate & cheese tasting", "Helicopter tour over the Swiss Alps"],
    gallery: [
      "https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=600&q=80",
      "https://images.unsplash.com/photo-1527668752968-14ce70a3a7b4?w=600&q=80",
      "https://images.unsplash.com/photo-1472566549495-2eb4d57ebbc8?w=600&q=80"
    ],
    priceNum: 202500
  },
  { 
    id: 4, name: "Palawan", country: "Philippines", tagline: "Last frontier of paradise", price: "₱63,750", rating: 4.7, reviews: 1456, 
    image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&q=80", tags: ["Island", "Diving", "Nature"], duration: "6 Days", highlight: "Hidden Gem",
    about: "Voted the best island in the world multiple times, Palawan is an ecological masterpiece. Explore hidden lagoons, towering limestone karst cliffs, and incredibly clear turquoise waters.",
    highlights: ["Private island-hopping catamaran tour", "Explore the Puerto Princesa Underground River", "Luxury beachfront eco-resort in El Nido", "Scuba diving in coral reef sanctuaries"],
    gallery: [
      "https://images.unsplash.com/photo-1589146146603-7f32997f742f?w=600&q=80",
      "https://images.unsplash.com/photo-1508226027387-a2e666bc040c?w=600&q=80",
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=600&q=80"
    ],
    priceNum: 63750
  },
];

const testimonials = [
  { name: "Elena Rodriguez", location: "Spain", quote: "An absolute dream! Every detail was perfectly curated. The Swiss Alps experience changed my perspective on luxury travel.", rating: 5 },
  { name: "Marcus Chen", location: "Singapore", quote: "Seamless, professional, and truly high-end. The team at Traventure knows how to deliver an unforgettable journey.", rating: 5 },
  { name: "Sarah Jenkins", location: "USA", quote: "From the initial booking to the final day in Bali, everything was flawless. Can't wait for my next trip!", rating: 5 }
];

const stats = [
  { value: 50000, label: "Happy Travelers", suffix: "+" },
  { value: 120, label: "Destinations", suffix: "+" },
  { value: 15, label: "Years of Excellence", suffix: "" },
  { value: 98, label: "Satisfaction Rate", suffix: "%" },
];

const team = [
  { name: "Alexandra Voss", role: "Founder & CEO", bio: "A seasoned explorer with over 20 years in luxury travel, Alexandra founded Traventure with a single vision: to make every journey truly transformative.", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
  { name: "James Tan", role: "Head of Experiences", bio: "James has personally visited all 120+ destinations in our portfolio. His obsessive attention to detail means every itinerary is a masterpiece.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { name: "Sofia Moretti", role: "Client Relations Director", bio: "With a background in hospitality and a passion for people, Sofia ensures every traveler feels valued from the first inquiry to the final farewell.", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
];

const values = [
  { icon: Heart, title: "Passion-Led", desc: "Every itinerary is built with genuine love for travel and deep respect for local cultures." },
  { icon: Shield, title: "Trust & Safety", desc: "Your security is our priority. We partner only with vetted, world-class providers and operators." },
  { icon: Zap, title: "Effortless Experience", desc: "From booking to boarding, we handle every detail so you can focus solely on the journey." },
  { icon: Trophy, title: "Award-Winning", desc: "15 years of industry awards and recognition from leading global travel publications." },
];

const pages = ["Home", "Destinations", "About", "Contact", "Book Now"];

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } };
const staggerContainer = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } };

function useCountUp(target, duration = 2000, trigger) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, trigger]);
  return count;
}

function useInView(threshold = 0.2) {
  const ref = useRef();
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

const glassCard = "bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_4px_32px_rgba(14,165,233,0.07)]";
const blueGlow = "shadow-[0_0_20px_rgba(56,189,248,0.25)]";

export default function TravelApp() {
  const [activePage, setActivePage] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [destFilter, setDestFilter] = useState("All");
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [bookingState, setBookingState] = useState({ destination: "Bali", guests: 2 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const NavBar = () => (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${scrolled ? "backdrop-blur-2xl bg-[#020814]/80 border-sky-500/10 py-4 shadow-[0_4px_30px_rgba(14,165,233,0.1)]" : "bg-transparent border-transparent py-6"} px-6 md:px-16 flex items-center justify-between`}>
      <div className="flex items-center gap-3 text-white cursor-pointer group" onClick={() => setActivePage("Home")}>
        <div className="bg-gradient-to-tr from-sky-400 to-blue-600 p-2 rounded-lg shadow-[0_0_18px_rgba(56,189,248,0.5)] group-hover:shadow-[0_0_28px_rgba(56,189,248,0.8)] transition-all">
          <Globe className="w-5 h-5 text-white" />
        </div>
        <span className="tracking-[0.25em] text-xl font-black uppercase drop-shadow-md text-white">Traventure</span>
      </div>
      <div className="hidden lg:flex items-center gap-8">
        {pages.slice(0, -1).map(p => (
          <button key={p} onClick={() => setActivePage(p)} className={`text-xs font-semibold tracking-widest uppercase transition-all duration-300 ${activePage === p ? "text-sky-400 drop-shadow-[0_0_8px_rgba(56,189,248,0.8)]" : "text-white/60 hover:text-white"}`}>{p}</button>
        ))}
      </div>
      <div className="flex items-center gap-4">
        <button onClick={() => setActivePage("Book Now")} className="hidden md:block bg-gradient-to-r from-sky-400 to-blue-600 text-white px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(56,189,248,0.35)] hover:shadow-[0_0_32px_rgba(56,189,248,0.6)] hover:-translate-y-0.5 active:scale-95 transition-all duration-300">
          Book Now
        </button>
        <button className="lg:hidden text-white p-2" onClick={() => setMobileMenu(!mobileMenu)}><Menu /></button>
      </div>
      <AnimatePresence>
        {mobileMenu && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="absolute top-full left-0 right-0 bg-[#020814]/95 backdrop-blur-2xl border-b border-sky-500/10 p-6 flex flex-col gap-4 lg:hidden shadow-2xl">
            {pages.map(p => (
              <button key={p} onClick={() => { setActivePage(p); setMobileMenu(false); }} className={`text-left text-sm tracking-widest font-semibold uppercase py-3 border-b border-white/5 ${activePage === p ? "text-sky-400" : "text-white/70 hover:text-white"}`}>{p}</button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );

  const Footer = () => (
    <footer className="bg-[#010810] border-t border-sky-900/30 pt-24 pb-12 px-6 md:px-16 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/4 w-96 h-48 bg-blue-700/10 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 relative z-10">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-3 text-white mb-6">
            <div className="bg-gradient-to-tr from-sky-400 to-blue-600 p-2 rounded-lg shadow-[0_0_15px_rgba(56,189,248,0.4)]"><Globe className="w-5 h-5 text-white" /></div>
            <span className="tracking-[0.2em] text-2xl font-black uppercase">Traventure</span>
          </div>
          <p className="text-white/50 text-sm leading-relaxed max-w-sm mb-8">Crafting extraordinary journeys for the world's most discerning travelers since 2009.</p>
          <div className="flex gap-4 text-xs font-semibold uppercase tracking-widest text-sky-400">
            <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4"/> Safe Booking</div>
            <div className="flex items-center gap-2"><Award className="w-4 h-4"/> Award Winning</div>
          </div>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6 tracking-widest uppercase text-sm">Explore</h4>
          <div className="flex flex-col gap-4 text-sm font-medium text-white/50">
            {["Destinations", "About"].map(l => <span key={l} className="hover:text-sky-400 cursor-pointer transition-colors" onClick={() => setActivePage(l)}>{l}</span>)}
          </div>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6 tracking-widest uppercase text-sm">Contact</h4>
          <div className="flex flex-col gap-4 text-sm font-medium text-white/50">
            <span className="flex items-center gap-2 hover:text-white cursor-pointer"><Mail className="w-4 h-4"/> hello@traventure.com</span>
            <span className="flex items-center gap-2 hover:text-white cursor-pointer"><Phone className="w-4 h-4"/> +63 917 123 4567</span>
            <span className="flex items-center gap-2 hover:text-white cursor-pointer"><MapPin className="w-4 h-4"/> BGC, Taguig, Philippines</span>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-white/10 pt-8 flex justify-between items-center text-xs font-medium text-white/40 relative z-10">
        <span>© 2026 Traventure. All rights reserved.</span>
      </div>
    </footer>
  );

  function Section({ children, title, subtitle, className = "" }) {
    const [ref, inView] = useInView();
    return (
      <section ref={ref} className={`py-32 px-6 md:px-16 max-w-7xl mx-auto ${className}`}>
        <motion.div animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }} transition={{ duration: 0.8 }} className="text-center mb-20 flex flex-col items-center">
          <div className="inline-block px-5 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-bold tracking-widest uppercase text-sky-400 mb-4 shadow-[0_0_15px_rgba(56,189,248,0.1)]">{subtitle}</div>
          <h2 className="text-4xl md:text-5xl font-light tracking-wide text-white drop-shadow-lg">{title}</h2>
        </motion.div>
        {children}
      </section>
    );
  }

  const TestimonialSection = () => (
    <Section title="Voices of Travel" subtitle="Client Experiences">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <motion.div key={i} whileHover={{ y: -5 }} className={`${glassCard} p-8 rounded-3xl text-left hover:border-sky-500/25 hover:shadow-[0_4px_32px_rgba(14,165,233,0.15)] transition-all duration-400`}>
            <div className="flex gap-1 mb-4">
              {[...Array(t.rating)].map((_, j) => <Star key={j} className="w-4 h-4 text-sky-400 fill-current" />)}
            </div>
            <p className="text-white/70 italic mb-6 leading-relaxed">"{t.quote}"</p>
            <div>
              <div className="text-white font-bold">{t.name}</div>
              <div className="text-sky-400 text-xs uppercase tracking-widest">{t.location}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );

  function DestinationCard({ d, onClick }) {
    return (
      <motion.div variants={fadeUp} whileHover={{ y: -8 }} onClick={onClick} className="group relative rounded-3xl overflow-hidden cursor-pointer border border-sky-900/40 h-[420px] shadow-2xl hover:shadow-[0_0_30px_rgba(56,189,248,0.15)] hover:border-sky-500/40 transition-all duration-500">
        <img src={d.image} alt={d.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020814] via-[#020814]/50 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute top-4 right-4 bg-sky-500/15 backdrop-blur-md border border-sky-400/30 text-sky-300 text-xs px-4 py-1.5 rounded-full uppercase tracking-wider font-bold shadow-lg">{d.highlight}</div>
        <div className="absolute bottom-6 left-6 right-6 transform transition-transform duration-500 group-hover:-translate-y-2">
          <div className="flex gap-2 mb-3">
            {d.tags.slice(0, 2).map(t => <span key={t} className="bg-white/10 backdrop-blur-md text-white/90 text-[10px] px-3 py-1 rounded-full uppercase tracking-wider">{t}</span>)}
          </div>
          <h3 className="text-3xl font-semibold mb-1 text-white">{d.name}</h3>
          <p className="text-sm text-white/60 flex items-center gap-1 mb-4"><MapPin className="w-3 h-3 text-sky-400"/> {d.country}</p>
          <div className="flex justify-between items-center border-t border-white/10 pt-4">
            <div>
              <div className="text-xs text-white/50 mb-1">Starting from</div>
              <div className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-400">{d.price}</div>
            </div>
            <button className="bg-sky-500/15 hover:bg-gradient-to-r hover:from-sky-400 hover:to-blue-600 text-white rounded-full p-3 backdrop-blur-md border border-sky-500/30 transition-all duration-300">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  const HomePage = () => {
    const [statsRef, statsInView] = useInView();
    const counts = [
      useCountUp(stats[0].value, 2000, statsInView),
      useCountUp(stats[1].value, 2000, statsInView),
      useCountUp(stats[2].value, 2000, statsInView),
      useCountUp(stats[3].value, 2000, statsInView)
    ];
    return (
      <>
        {/* Hero */}
        <section className="relative h-screen min-h-[800px] w-full flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 w-full h-full">
            <img
              src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=2000&q=100"
              alt="Hero"
              className="w-full h-full object-cover scale-105"
              style={{opacity: 1}}
            />
            <div className="absolute inset-0" style={{background: "linear-gradient(180deg, rgba(2,8,20,0.55) 0%, rgba(2,8,20,0.3) 40%, rgba(2,8,20,0.75) 80%, #020814 100%)"}} />
            <div className="absolute inset-0" style={{background: "radial-gradient(ellipse 60% 50% at 15% 85%, rgba(14,165,233,0.2) 0%, transparent 60%)"}} />
          </div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }} className="absolute top-[28%] w-full flex flex-col items-center pointer-events-none text-center px-4 z-10">
            <div className="flex items-center gap-2 mb-6 bg-sky-500/10 backdrop-blur-xl border border-sky-500/20 px-5 py-2 rounded-full">
              <span className="relative flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-sky-400"></span></span>
              <span className="text-white/80 tracking-[0.3em] uppercase text-xs font-semibold">Premium Travel Experience</span>
            </div>
            <h1 className="text-[12vw] md:text-[9vw] font-black tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-b from-white via-sky-100 to-blue-400/40">
              TRAVENTURE
            </h1>
            <p className="mt-8 text-white/60 max-w-2xl text-sm md:text-lg font-light leading-relaxed">Discover the World in Pure Luxury. Handcrafted journeys to the world's most extraordinary destinations.</p>
          </motion.div>
        </section>

        <Section title="Popular Destinations" subtitle="Handpicked for you">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {destinations.map(d => <DestinationCard key={d.id} d={d} onClick={() => { setSelectedDestination(d); setActivePage("DestinationDetail"); }} />)}
          </motion.div>
        </Section>

        <TestimonialSection />

        {/* Stats */}
        <section ref={statsRef} className="py-24 px-6 border-y border-sky-900/20 relative overflow-hidden">
          <div className="absolute inset-0" style={{background: "radial-gradient(ellipse 70% 100% at 50% 100%, rgba(14,165,233,0.08) 0%, transparent 70%)"}} />
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center relative z-10">
            {stats.map((s,i) => (
              <motion.div key={i} animate={statsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }} transition={{ duration: 0.6, delay: i*0.1 }}>
                <div className="text-4xl md:text-6xl font-light text-transparent bg-clip-text bg-gradient-to-b from-white to-sky-300/60 mb-4">{counts[i].toLocaleString()}{s.suffix}</div>
                <div className="text-xs font-bold tracking-widest uppercase text-sky-400">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </section>
      </>
    );
  };

  const DestinationsPage = () => {
    const filters = ["All", "Beach", "Mountains", "Culture", "Island", "Luxury"];
    const filteredDest = destFilter === "All" ? destinations : destinations.filter(d => d.tags.includes(destFilter));
    return (
      <div className="pt-40 pb-24 min-h-screen">
        <div className="text-center px-6 mb-20">
          <div className="inline-block px-5 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-bold tracking-widest uppercase text-sky-400 mb-6">Discover The Extraordinary</div>
          <h1 className="text-4xl md:text-6xl font-light text-white">Our Destinations</h1>
        </div>
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {filters.map(f => (
            <button key={f} onClick={() => setDestFilter(f)} className={`px-6 py-2 rounded-full text-sm font-semibold tracking-widest uppercase transition-all duration-300 border ${destFilter === f ? "bg-gradient-to-r from-sky-400 to-blue-600 border-transparent text-white shadow-[0_0_15px_rgba(56,189,248,0.4)]" : "bg-transparent border-white/20 text-white/60 hover:border-sky-400 hover:text-white"}`}>{f}</button>
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredDest.map(d => (
            <DestinationCard key={d.id} d={d} onClick={() => { setSelectedDestination(d); setActivePage("DestinationDetail"); }} />
          ))}
        </div>
      </div>
    );
  };

  const DestinationDetailPage = () => {
    if (!selectedDestination) return null;
    const d = selectedDestination;
    return (
      <div className="min-h-screen pb-24">
        <div className="relative h-[60vh] min-h-[500px] w-full">
          <img src={d.image} alt={d.name} className="w-full h-full object-cover opacity-50" />
          <div className="absolute inset-0" style={{background: "linear-gradient(to top, #020814 0%, rgba(2,8,20,0.7) 50%, transparent 100%)"}} />
          <div className="absolute top-28 left-6 md:left-16 z-20">
            <button onClick={() => setActivePage("Destinations")} className="flex items-center gap-2 bg-sky-500/10 backdrop-blur-md border border-sky-500/20 text-white px-4 py-2 rounded-full text-xs uppercase tracking-widest font-bold hover:bg-sky-500 hover:text-white transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Destinations
            </button>
          </div>
          <div className="absolute bottom-0 left-0 w-full px-6 md:px-16 pb-16">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-sky-500/15 text-sky-300 border border-sky-500/30 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">{d.country}</span>
                <span className="flex items-center gap-1 text-white/80 text-sm"><Star className="w-4 h-4 text-sky-400 fill-current"/> {d.rating} ({d.reviews} Reviews)</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-2 tracking-tight">{d.name}</h1>
              <p className="text-xl text-white/60 font-serif italic">{d.tagline}</p>
            </motion.div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-16 items-start mt-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Overview</h2>
            <p className="text-white/70 text-base md:text-lg leading-relaxed mb-12">{d.about}</p>
            <h2 className="text-2xl font-bold text-white mb-6">Visual Journey</h2>
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-8 -mx-6 px-6 md:mx-0 md:px-0">
              {d.gallery.map((img, i) => (
                <div key={i} className="min-w-[85%] md:min-w-[45%] h-64 snap-center relative rounded-2xl overflow-hidden shadow-lg flex-shrink-0 group border border-sky-900/30">
                  <img src={img} alt={`${d.name} view ${i}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
              ))}
            </div>
            <h2 className="text-2xl font-bold text-white mb-6 mt-6">What You'll Experience</h2>
            <div className="space-y-4">
              {d.highlights.map((highlight, i) => (
                <div key={i} className={`flex items-center gap-4 ${glassCard} p-4 rounded-xl hover:border-sky-500/25 transition-all`}>
                  <div className="bg-sky-500/15 p-2 rounded-lg"><Check className="w-5 h-5 text-sky-400"/></div>
                  <span className="text-white/80 text-sm font-medium">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={`${glassCard} rounded-[2rem] p-8 shadow-2xl sticky top-32 border-sky-500/15 hover:border-sky-400/30 transition-all`} style={{background: "linear-gradient(135deg, rgba(14,165,233,0.08) 0%, rgba(30,64,175,0.05) 100%), rgba(255,255,255,0.04)"}}>
            <div className="mb-8 pb-8 border-b border-white/10">
              <div className="text-sm text-white/50 uppercase tracking-widest font-bold mb-2">Package Price</div>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-400">{d.price}</span>
                <span className="text-white/40 mb-1">/ person</span>
              </div>
            </div>
            <button onClick={() => { setBookingState(prev => ({ ...prev, destination: d.name })); setActivePage("Book Now"); }} className="w-full bg-gradient-to-r from-sky-400 to-blue-600 text-white py-5 rounded-xl text-sm font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:-translate-y-1 transition-all">
              Book This Destination
            </button>
          </div>
        </div>
      </div>
    );
  };

  const AboutPage = () => {
    const [heroRef, heroInView] = useInView(0.1);
    return (
      <div className="min-h-screen pb-24">
        <div className="relative h-[55vh] min-h-[480px] w-full overflow-hidden">
          <img src="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=2000&q=80" alt="About Hero" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0" style={{background: "radial-gradient(ellipse 80% 60% at 15% 75%, rgba(14,165,233,0.3) 0%, rgba(30,64,175,0.15) 45%, transparent 70%), linear-gradient(to top, #020814 0%, rgba(2,8,20,0.6) 50%, rgba(2,8,20,0.3) 100%)"}} />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
              <div className="inline-block px-5 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-bold tracking-widest uppercase text-sky-400 mb-6">Our Story</div>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white leading-tight mb-4">
                We Live<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-500">to Travel.</span>
              </h1>
              <p className="text-white/60 max-w-xl mx-auto text-base md:text-lg font-light leading-relaxed">Born from a relentless passion for exploration, Traventure has been crafting extraordinary journeys since 2009.</p>
            </motion.div>
          </div>
        </div>
        <div ref={heroRef} className="max-w-7xl mx-auto px-6 md:px-16 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
            <motion.div animate={heroInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }} transition={{ duration: 0.8 }}>
              <div className="text-xs font-bold tracking-widest uppercase text-sky-400 mb-4">Our Mission</div>
              <h2 className="text-4xl md:text-5xl font-light text-white leading-tight mb-8">Travel is not just a trip.<br /><span className="font-semibold">It's a transformation.</span></h2>
              <p className="text-white/60 leading-relaxed mb-6">At Traventure, we believe every journey should leave you changed — broadened in perspective, deepened in understanding, and renewed in spirit. Since our founding, we've rejected the ordinary in favor of the extraordinary.</p>
              <p className="text-white/60 leading-relaxed">We work with a curated network of local experts, boutique hotels, and private guides across 120+ destinations, ensuring each itinerary is not just planned — it's felt.</p>
            </motion.div>
            <motion.div animate={heroInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-sky-900/30">
                <img src="https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80" alt="Mission" className="w-full h-full object-cover" />
              </div>
              <div className={`absolute -bottom-6 -left-6 ${glassCard} rounded-2xl p-6 shadow-2xl border-sky-500/20`}>
                <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-400 mb-1">15+</div>
                <div className="text-xs font-bold uppercase tracking-widest text-white/50">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
          <div className="mb-32">
            <div className="text-center mb-16">
              <div className="inline-block px-5 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-bold tracking-widest uppercase text-sky-400 mb-4">What We Stand For</div>
              <h2 className="text-4xl md:text-5xl font-light text-white">Our Core Values</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((v, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }} whileHover={{ y: -6 }}
                  className={`${glassCard} rounded-2xl p-8 hover:border-sky-400/25 hover:shadow-[0_4px_32px_rgba(14,165,233,0.12)] transition-all duration-400`}
                  style={{background: "linear-gradient(135deg, rgba(14,165,233,0.06) 0%, rgba(30,64,175,0.04) 100%), rgba(255,255,255,0.03)"}}>
                  <div className="bg-sky-500/15 p-3 rounded-xl w-fit mb-6 border border-sky-500/20">
                    <v.icon className="w-6 h-6 text-sky-400" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-3">{v.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="mb-32">
            <div className="text-center mb-16">
              <div className="inline-block px-5 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-bold tracking-widest uppercase text-sky-400 mb-4">The People Behind The Magic</div>
              <h2 className="text-4xl md:text-5xl font-light text-white">Meet Our Team</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {team.map((member, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.15 }} className="group text-center">
                  <div className="relative w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden border-2 border-sky-900/40 group-hover:border-sky-400/50 transition-all duration-500 shadow-xl group-hover:shadow-[0_0_25px_rgba(56,189,248,0.2)]">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-1">{member.name}</h3>
                  <div className="text-sky-400 text-xs uppercase tracking-widest font-bold mb-4">{member.role}</div>
                  <p className="text-white/50 text-sm leading-relaxed max-w-xs mx-auto">{member.bio}</p>
                </motion.div>
              ))}
            </div>
          </div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative rounded-[2rem] overflow-hidden border border-sky-900/30">
            <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80" alt="CTA" className="w-full h-80 object-cover opacity-40" />
            <div className="absolute inset-0" style={{background: "linear-gradient(to right, rgba(2,8,20,0.97) 0%, rgba(14,165,233,0.08) 50%, transparent 100%)"}} />
            <div className="absolute inset-0 flex flex-col justify-center px-12">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to start your story?</h3>
              <p className="text-white/60 mb-8 max-w-md">Let our experts craft the journey of a lifetime for you. No two trips are ever the same.</p>
              <div className="flex gap-4">
                <button onClick={() => setActivePage("Book Now")} className="bg-gradient-to-r from-sky-400 to-blue-600 text-white px-8 py-4 rounded-full text-xs font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(56,189,248,0.4)] hover:-translate-y-0.5 transition-all">Plan My Trip</button>
                <button onClick={() => setActivePage("Destinations")} className={`${glassCard} border border-sky-500/20 text-white px-8 py-4 rounded-full text-xs font-bold tracking-widest uppercase hover:border-sky-400/40 transition-all`}>Explore Destinations</button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  };

  const ContactPage = () => {
    const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "General Inquiry", message: "" });
    const [submitted, setSubmitted] = useState(false);

    const subjects = ["General Inquiry", "Trip Planning", "Custom Package", "Group Booking", "Partnerships", "Feedback"];

    const contactInfo = [
      { icon: Phone, label: "Call Us", value: "+63 917 123 4567", sub: "Mon–Sat, 8AM – 8PM PHT" },
      { icon: Mail, label: "Email Us", value: "hello@traventure.com", sub: "We reply within 24 hours" },
      { icon: MapPin, label: "Visit Us", value: "30F BGC One Tower, BGC", sub: "Taguig City, Metro Manila" },
    ];

    return (
      <div className="min-h-screen pb-24">
        <div className="relative h-[42vh] min-h-[360px] w-full overflow-hidden">
          <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=2000&q=80" alt="Contact Hero" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0" style={{background: "radial-gradient(ellipse 80% 60% at 20% 80%, rgba(14,165,233,0.28) 0%, rgba(30,64,175,0.12) 45%, transparent 70%), linear-gradient(to top, #020814 0%, rgba(2,8,20,0.5) 60%, rgba(2,8,20,0.2) 100%)"}} />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
              <div className="inline-block px-5 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-bold tracking-widest uppercase text-sky-400 mb-5">We'd Love to Hear From You</div>
              <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-white mb-4">Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-500">Touch</span></h1>
              <p className="text-white/55 max-w-lg mx-auto text-base font-light leading-relaxed">Have a dream destination in mind? Our travel experts are ready to craft your perfect escape.</p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-16 pt-16">
          <motion.div
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20"
          >
            {contactInfo.map((c, i) => (
              <motion.div key={i} variants={fadeUp} whileHover={{ y: -5 }}
                className="flex flex-col items-center text-center p-8 rounded-2xl border border-sky-500/15 hover:border-sky-400/30 hover:shadow-[0_4px_32px_rgba(14,165,233,0.12)] transition-all duration-400"
                style={{background: "linear-gradient(135deg, rgba(14,165,233,0.07) 0%, rgba(30,64,175,0.04) 100%), rgba(255,255,255,0.03)"}}>
                <div className="bg-sky-500/15 border border-sky-500/20 p-4 rounded-2xl mb-5 shadow-[0_0_20px_rgba(56,189,248,0.12)]">
                  <c.icon className="w-6 h-6 text-sky-400" />
                </div>
                <div className="text-xs font-bold tracking-widest uppercase text-sky-400 mb-2">{c.label}</div>
                <div className="text-white font-semibold text-base mb-1">{c.value}</div>
                <div className="text-white/40 text-xs">{c.sub}</div>
              </motion.div>
            ))}
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-12 items-start">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <div className="rounded-[2rem] p-8 md:p-10 border border-sky-500/15"
                style={{background: "linear-gradient(135deg, rgba(14,165,233,0.07) 0%, rgba(30,64,175,0.04) 100%), rgba(255,255,255,0.03)"}}>
                {submitted ? (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-20 h-20 rounded-full bg-sky-500/15 border border-sky-400/30 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(56,189,248,0.2)]">
                      <Check className="w-10 h-10 text-sky-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">Message Sent!</h3>
                    <p className="text-white/55 mb-8 max-w-xs">Thank you for reaching out. One of our travel experts will be in touch within 24 hours.</p>
                    <button onClick={() => setSubmitted(false)} className="bg-gradient-to-r from-sky-400 to-blue-600 text-white px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(56,189,248,0.3)] hover:-translate-y-0.5 transition-all">Send Another</button>
                  </motion.div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold text-white mb-2">Send Us a Message</h2>
                    <p className="text-white/45 text-sm mb-8">Fill in the details below and we'll get back to you shortly.</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                      <div>
                        <label className="block text-white/50 text-xs font-bold uppercase tracking-widest mb-2">Full Name</label>
                        <input value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                          placeholder="Juan dela Cruz"
                          className="w-full bg-white/5 border border-white/10 focus:border-sky-500/50 focus:outline-none focus:ring-1 focus:ring-sky-500/30 text-white placeholder-white/25 rounded-xl px-4 py-3 text-sm transition-all" />
                      </div>
                      <div>
                        <label className="block text-white/50 text-xs font-bold uppercase tracking-widest mb-2">Email Address</label>
                        <input value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                          placeholder="juan@email.com" type="email"
                          className="w-full bg-white/5 border border-white/10 focus:border-sky-500/50 focus:outline-none focus:ring-1 focus:ring-sky-500/30 text-white placeholder-white/25 rounded-xl px-4 py-3 text-sm transition-all" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                      <div>
                        <label className="block text-white/50 text-xs font-bold uppercase tracking-widest mb-2">Phone Number</label>
                        <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}
                          placeholder="+63 9XX XXX XXXX"
                          className="w-full bg-white/5 border border-white/10 focus:border-sky-500/50 focus:outline-none focus:ring-1 focus:ring-sky-500/30 text-white placeholder-white/25 rounded-xl px-4 py-3 text-sm transition-all" />
                      </div>
                      <div>
                        <label className="block text-white/50 text-xs font-bold uppercase tracking-widest mb-2">Subject</label>
                        <select value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}
                          className="w-full bg-[#020814] border border-white/10 focus:border-sky-500/50 focus:outline-none focus:ring-1 focus:ring-sky-500/30 text-white rounded-xl px-4 py-3 text-sm transition-all appearance-none cursor-pointer">
                          {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                    </div>

                    <div className="mb-8">
                      <label className="block text-white/50 text-xs font-bold uppercase tracking-widest mb-2">Your Message</label>
                      <textarea value={form.message} onChange={e => setForm({...form, message: e.target.value})}
                        placeholder="Tell us about your dream destination, travel dates, number of guests, or any special requests..."
                        rows={5}
                        className="w-full bg-white/5 border border-white/10 focus:border-sky-500/50 focus:outline-none focus:ring-1 focus:ring-sky-500/30 text-white placeholder-white/25 rounded-xl px-4 py-3 text-sm transition-all resize-none" />
                    </div>

                    <button
                      onClick={() => { if (form.name && form.email && form.message) setSubmitted(true); }}
                      className="w-full bg-gradient-to-r from-sky-400 to-blue-600 text-white py-4 rounded-xl text-sm font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(56,189,248,0.45)] active:scale-98 transition-all">
                      Send Message
                    </button>
                  </>
                )}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.15 }} className="flex flex-col gap-8">
              <div className="relative rounded-2xl overflow-hidden h-56 border border-sky-900/30">
                <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80" alt="Our Office" className="w-full h-full object-cover opacity-60" />
                <div className="absolute inset-0" style={{background: "linear-gradient(to top, rgba(2,8,20,0.85) 0%, transparent 60%)"}} />
                <div className="absolute bottom-5 left-5">
                  <div className="text-white font-bold text-lg">Our Headquarters</div>
                  <div className="text-sky-400 text-xs tracking-widest uppercase">BGC, Taguig — Philippines</div>
                </div>
              </div>

              <div className="rounded-2xl p-6 border border-sky-500/15" style={{background: "linear-gradient(135deg, rgba(14,165,233,0.06) 0%, rgba(30,64,175,0.03) 100%), rgba(255,255,255,0.02)"}}>
                <div className="flex items-center gap-3 mb-5">
                  <div className="bg-sky-500/15 border border-sky-500/20 p-2 rounded-lg"><Calendar className="w-4 h-4 text-sky-400"/></div>
                  <h3 className="text-white font-bold tracking-wide">Business Hours</h3>
                </div>
                <div className="space-y-3 text-sm">
                  {[["Monday – Friday", "8:00 AM – 8:00 PM"], ["Saturday", "9:00 AM – 6:00 PM"], ["Sunday", "Closed"]].map(([day, hrs]) => (
                    <div key={day} className="flex justify-between items-center border-b border-white/5 pb-3 last:border-0 last:pb-0">
                      <span className="text-white/55">{day}</span>
                      <span className={hrs === "Closed" ? "text-sky-400/60 font-medium" : "text-white font-medium"}>{hrs}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl p-6 border border-sky-500/15" style={{background: "linear-gradient(135deg, rgba(14,165,233,0.06) 0%, rgba(30,64,175,0.03) 100%), rgba(255,255,255,0.02)"}}>
                <h3 className="text-white font-bold tracking-wide mb-5">Quick Answers</h3>
                <div className="space-y-4 text-sm">
                  {[
                    ["How far in advance should I book?", "We recommend booking at least 4–6 weeks ahead for the best availability and pricing."],
                    ["Do you offer group discounts?", "Yes! Groups of 8 or more receive exclusive rates. Contact us for a custom quote."],
                    ["Can I customize an existing package?", "Absolutely. Every itinerary can be tailored to your preferences, dates, and budget."],
                  ].map(([q, a]) => (
                    <div key={q} className="border-b border-white/5 pb-4 last:border-0 last:pb-0">
                      <div className="text-white font-semibold mb-1">{q}</div>
                      <div className="text-white/45 leading-relaxed">{a}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    );
  };

  const Field = ({ label, error, children }) => (
    <div>
      <label className="block text-white/50 text-xs font-bold uppercase tracking-widest mb-2">{label}</label>
      {children}
      {error && <p className="text-red-400 text-xs mt-1.5 font-medium">{error}</p>}
    </div>
  );

  const BookingPage = () => {
    const [step, setStep] = useState(1);
    const [booked, setBooked] = useState(false);
    const [errors, setErrors] = useState({});
    const [bookingRef] = useState("TRV-" + Math.random().toString(36).toUpperCase().slice(2, 8));
    const [localBooking, setLocalBooking] = useState({ ...bookingState, travelType: "Leisure", dateFrom: "", dateTo: "", promo: "", firstName: "", lastName: "", email: "", phone: "", specialRequests: "" });

    const selectedDest = destinations.find(d => d.name === localBooking.destination) || destinations[0];
    const taxes = 10350;
    const totalEstimate = (selectedDest.priceNum * localBooking.guests) + taxes;
    const discount = localBooking.promo.toUpperCase() === "TRAVEL10" ? Math.floor(selectedDest.priceNum * localBooking.guests * 0.1) : 0;
    const finalTotal = totalEstimate - discount;

    // Compute duration from dates
    const computeDuration = () => {
      if (localBooking.dateFrom && localBooking.dateTo) {
        const from = new Date(localBooking.dateFrom);
        const to = new Date(localBooking.dateTo);
        const diff = Math.round((to - from) / (1000 * 60 * 60 * 24));
        return diff > 0 ? diff + " day" + (diff > 1 ? "s" : "") : null;
      }
      return null;
    };

    const formatDate = (d) => {
      if (!d) return "";
      const date = new Date(d);
      return date.toLocaleDateString("en-PH", { month: "short", day: "numeric", year: "numeric" });
    };

    const validateStep1 = () => {
      const e = {};
      if (!localBooking.dateFrom) e.dateFrom = "Departure date is required";
      if (!localBooking.dateTo) e.dateTo = "Return date is required";
      else if (localBooking.dateFrom && localBooking.dateTo <= localBooking.dateFrom) e.dateTo = "Return must be after departure";
      setErrors(e);
      return Object.keys(e).length === 0;
    };

    const validateStep2 = () => {
      const e = {};
      if (!localBooking.firstName.trim()) e.firstName = "First name is required";
      if (!localBooking.lastName.trim()) e.lastName = "Last name is required";
      if (!localBooking.email.trim()) e.email = "Email is required";
      else if (!/^[^@]+@[^@]+\.[^@]+$/.test(localBooking.email)) e.email = "Enter a valid email";
      if (!localBooking.phone.trim()) e.phone = "Phone number is required";
      setErrors(e);
      return Object.keys(e).length === 0;
    };

    const inputClass = "w-full bg-white/5 border border-white/10 focus:border-sky-500/50 focus:outline-none focus:ring-1 focus:ring-sky-500/30 text-white placeholder-white/25 rounded-xl px-4 py-3 text-sm transition-all";
    const inputErr = "w-full bg-red-500/5 border border-red-500/40 focus:border-red-400/60 focus:outline-none focus:ring-1 focus:ring-red-500/20 text-white placeholder-white/25 rounded-xl px-4 py-3 text-sm transition-all";
    const selectClass = "w-full bg-[#020814] border border-white/10 focus:border-sky-500/50 focus:outline-none text-white rounded-xl px-4 py-3 text-sm transition-all appearance-none cursor-pointer";

    if (booked) return (
      <div className="min-h-screen flex items-center justify-center px-6 py-32">
        <motion.div initial={{ opacity: 0, scale: 0.9, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-lg w-full text-center">
          <div className="relative w-32 h-32 mx-auto mb-8">
            <div className="absolute inset-0 rounded-full bg-sky-500/10 border border-sky-400/20 animate-ping" style={{animationDuration:"2s"}} />
            <div className="absolute inset-2 rounded-full bg-sky-500/15 border border-sky-400/30 animate-ping" style={{animationDuration:"2s", animationDelay:"0.3s"}} />
            <div className="relative w-full h-full rounded-full bg-gradient-to-br from-sky-400/20 to-blue-600/20 border border-sky-400/40 flex items-center justify-center shadow-[0_0_40px_rgba(56,189,248,0.3)]">
              <Check className="w-14 h-14 text-sky-400" strokeWidth={2.5} />
            </div>
          </div>
          <div className="inline-block px-5 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-bold tracking-widest uppercase text-sky-400 mb-4">Booking Confirmed</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight">You're all set! 🎉</h1>
          <p className="text-white/55 text-base leading-relaxed mb-8 max-w-sm mx-auto">
            Hey <span className="text-white font-semibold">{localBooking.firstName}</span>! Your trip to <span className="text-white font-semibold">{selectedDest.name}</span> has been booked. We'll email <span className="text-white font-semibold">{localBooking.email}</span> with full details shortly.
          </p>
          <div className="rounded-2xl p-6 mb-8 border border-sky-500/20 text-left"
            style={{background: "linear-gradient(135deg, rgba(14,165,233,0.08) 0%, rgba(30,64,175,0.05) 100%), rgba(255,255,255,0.03)"}}>
            <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/10">
              <span className="text-white/50 text-xs uppercase tracking-widest font-bold">Booking Reference</span>
              <span className="text-sky-400 font-black text-lg tracking-widest">{bookingRef}</span>
            </div>
            <div className="space-y-3 text-sm">
              {[
                ["Traveler", localBooking.firstName + " " + localBooking.lastName],
                ["Destination", selectedDest.name + ", " + selectedDest.country],
                ["Travel Type", localBooking.travelType],
                ["Dates", formatDate(localBooking.dateFrom) + " → " + formatDate(localBooking.dateTo)],
                ["Duration", computeDuration() || selectedDest.duration],
                ["Guests", localBooking.guests + " person" + (localBooking.guests > 1 ? "s" : "")],
                ["Total Paid", "₱" + finalTotal.toLocaleString()],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <span className="text-white/45">{k}</span>
                  <span className="text-white font-medium">{v}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-4 justify-center">
            <button onClick={() => setActivePage("Home")} className="bg-gradient-to-r from-sky-400 to-blue-600 text-white px-8 py-4 rounded-full text-xs font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(56,189,248,0.35)] hover:-translate-y-0.5 transition-all">Back to Home</button>
            <button onClick={() => setActivePage("Destinations")} className="bg-white/5 border border-white/15 text-white px-8 py-4 rounded-full text-xs font-bold tracking-widest uppercase hover:border-sky-500/40 transition-all">Explore More</button>
          </div>
        </motion.div>
      </div>
    );

    return (
      <div className="pt-32 pb-24 min-h-screen">
        <div className="text-center px-6 mb-14">
          <div className="inline-block px-5 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-bold tracking-widest uppercase text-sky-400 mb-5">Reserve Your Journey</div>
          <h1 className="text-4xl md:text-5xl font-light text-white mb-3">Plan Your <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-400">Perfect Trip</span></h1>
          <p className="text-white/45 text-sm max-w-lg mx-auto">Fill in your preferences below and our team will confirm your booking within 24 hours.</p>
        </div>

        <div className="flex justify-center gap-4 mb-12">
          {["Trip Details", "Guest Info", "Confirm"].map((label, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border transition-all ${step > i + 1 ? "bg-sky-500 border-sky-500 text-white" : step === i + 1 ? "bg-gradient-to-br from-sky-400 to-blue-600 border-transparent text-white shadow-[0_0_12px_rgba(56,189,248,0.4)]" : "bg-white/5 border-white/15 text-white/30"}`}>{step > i + 1 ? <Check className="w-4 h-4"/> : i + 1}</div>
              <span className={`text-xs font-semibold uppercase tracking-widest hidden md:block ${step === i + 1 ? "text-sky-400" : "text-white/30"}`}>{label}</span>
              {i < 2 && <div className={`w-8 h-px mx-1 ${step > i + 1 ? "bg-sky-500" : "bg-white/10"}`}/>}
            </div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-10 items-start">
          <div className="rounded-[2rem] p-8 md:p-10 border border-sky-500/15" style={{background: "linear-gradient(135deg, rgba(14,165,233,0.07) 0%, rgba(30,64,175,0.04) 100%), rgba(255,255,255,0.03)"}}>

            {step === 1 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                <h2 className="text-xl font-bold text-white mb-6">Trip Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                  <Field label="Destination">
                    <select value={localBooking.destination} onChange={e => setLocalBooking({...localBooking, destination: e.target.value})} className={selectClass}>
                      {destinations.map(d => <option key={d.id} value={d.name}>{d.name}, {d.country}</option>)}
                    </select>
                  </Field>
                  <Field label="Travel Type">
                    <select value={localBooking.travelType} onChange={e => setLocalBooking({...localBooking, travelType: e.target.value})} className={selectClass}>
                      {["Leisure", "Honeymoon", "Family", "Adventure", "Business", "Group"].map(t => <option key={t}>{t}</option>)}
                    </select>
                  </Field>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                  <Field label="Date From" error={errors.dateFrom}>
                    <input type="date" value={localBooking.dateFrom}
                      onChange={e => { setLocalBooking({...localBooking, dateFrom: e.target.value, dateTo: ""}); setErrors({}); }}
                      className={errors.dateFrom ? inputErr + " [color-scheme:dark]" : inputClass + " [color-scheme:dark]"} />
                  </Field>
                  <Field label="Date To" error={errors.dateTo}>
                    <input type="date" value={localBooking.dateTo} min={localBooking.dateFrom}
                      onChange={e => { setLocalBooking({...localBooking, dateTo: e.target.value}); setErrors(prev => ({...prev, dateTo: ""})); }}
                      className={errors.dateTo ? inputErr + " [color-scheme:dark]" : inputClass + " [color-scheme:dark]"} />
                  </Field>
                </div>
                {localBooking.dateFrom && localBooking.dateTo && computeDuration() && (
                  <div className="mb-5 px-4 py-3 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-300 text-sm flex items-center gap-2">
                    <Calendar className="w-4 h-4 flex-shrink-0" />
                    <span><span className="font-semibold">{computeDuration()}</span> trip · {formatDate(localBooking.dateFrom)} → {formatDate(localBooking.dateTo)}</span>
                  </div>
                )}
                <div className="mb-8">
                  <label className="block text-white/50 text-xs font-bold uppercase tracking-widest mb-2">Number of Guests</label>
                  <div className="flex items-center gap-4">
                    <button onClick={() => setLocalBooking({...localBooking, guests: Math.max(1, localBooking.guests - 1)})} className="w-10 h-10 rounded-full border border-sky-500/30 text-white bg-sky-500/10 hover:bg-sky-500/25 transition-all text-lg flex items-center justify-center">−</button>
                    <span className="text-xl font-semibold text-white w-6 text-center">{localBooking.guests}</span>
                    <button onClick={() => setLocalBooking({...localBooking, guests: Math.min(20, localBooking.guests + 1)})} className="w-10 h-10 rounded-full border border-sky-500/30 text-white bg-sky-500/10 hover:bg-sky-500/25 transition-all text-lg flex items-center justify-center">+</button>
                  </div>
                </div>
                <button onClick={() => { if (validateStep1()) setStep(2); }} className="w-full bg-gradient-to-r from-sky-400 to-blue-600 text-white py-4 rounded-xl text-sm font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:-translate-y-0.5 transition-all">Continue to Guest Info →</button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                <h2 className="text-xl font-bold text-white mb-6">Guest Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                  <Field label="First Name" error={errors.firstName}>
                    <input placeholder="Juan" value={localBooking.firstName}
                      onChange={e => { setLocalBooking({...localBooking, firstName: e.target.value}); setErrors(prev => ({...prev, firstName: ""})); }}
                      className={errors.firstName ? inputErr : inputClass} />
                  </Field>
                  <Field label="Last Name" error={errors.lastName}>
                    <input placeholder="dela Cruz" value={localBooking.lastName}
                      onChange={e => { setLocalBooking({...localBooking, lastName: e.target.value}); setErrors(prev => ({...prev, lastName: ""})); }}
                      className={errors.lastName ? inputErr : inputClass} />
                  </Field>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                  <Field label="Email" error={errors.email}>
                    <input type="email" placeholder="juan@email.com" value={localBooking.email}
                      onChange={e => { setLocalBooking({...localBooking, email: e.target.value}); setErrors(prev => ({...prev, email: ""})); }}
                      className={errors.email ? inputErr : inputClass} />
                  </Field>
                  <Field label="Phone" error={errors.phone}>
                    <input placeholder="+63 9XX XXX XXXX" value={localBooking.phone}
                      onChange={e => { setLocalBooking({...localBooking, phone: e.target.value}); setErrors(prev => ({...prev, phone: ""})); }}
                      className={errors.phone ? inputErr : inputClass} />
                  </Field>
                </div>
                <div className="mb-5">
                  <label className="block text-white/50 text-xs font-bold uppercase tracking-widest mb-2">Special Requests</label>
                  <textarea placeholder="Dietary requirements, accessibility needs, room preferences..." rows={3}
                    value={localBooking.specialRequests}
                    onChange={e => setLocalBooking({...localBooking, specialRequests: e.target.value})}
                    className={inputClass + " resize-none"} />
                </div>
                <div className="mb-8">
                  <label className="block text-white/50 text-xs font-bold uppercase tracking-widest mb-2">Promo Code</label>
                  <div className="flex gap-3">
                    <input placeholder="Enter code (try TRAVEL10)" value={localBooking.promo} onChange={e => setLocalBooking({...localBooking, promo: e.target.value})} className={inputClass} />
                    <button className="px-5 py-3 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-400 text-xs font-bold uppercase tracking-widest hover:bg-sky-500/25 transition-all whitespace-nowrap">Apply</button>
                  </div>
                  {discount > 0 && <p className="text-sky-400 text-xs mt-2 font-semibold">✓ Code applied! You save ₱{discount.toLocaleString()}</p>}
                </div>
                <div className="flex gap-4">
                  <button onClick={() => { setErrors({}); setStep(1); }} className="px-6 py-4 rounded-xl border border-white/15 text-white/60 text-sm font-bold tracking-widest uppercase hover:border-sky-500/40 hover:text-white transition-all">← Back</button>
                  <button onClick={() => { if (validateStep2()) setStep(3); }} className="flex-1 bg-gradient-to-r from-sky-400 to-blue-600 text-white py-4 rounded-xl text-sm font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:-translate-y-0.5 transition-all">Review Booking →</button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                <h2 className="text-xl font-bold text-white mb-6">Confirm Your Booking</h2>
                <div className="relative rounded-2xl overflow-hidden mb-6 h-40 border border-sky-900/30">
                  <img src={selectedDest.image} alt={selectedDest.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0" style={{background: "linear-gradient(to right, rgba(2,8,20,0.85) 0%, rgba(2,8,20,0.3) 100%)"}} />
                  <div className="absolute inset-0 flex flex-col justify-center px-6">
                    <div className="text-sky-400 text-xs uppercase tracking-widest font-bold mb-1">{selectedDest.country}</div>
                    <div className="text-white text-2xl font-bold">{selectedDest.name}</div>
                    <div className="text-white/55 text-sm italic">{selectedDest.tagline}</div>
                  </div>
                </div>
                <div className="space-y-3 mb-8">
                  {[
                    ["Traveler", localBooking.firstName + " " + localBooking.lastName],
                    ["Destination", selectedDest.name + ", " + selectedDest.country],
                    ["Travel Type", localBooking.travelType],
                    ["Date From", formatDate(localBooking.dateFrom)],
                    ["Date To", formatDate(localBooking.dateTo)],
                    ["Duration", computeDuration() || selectedDest.duration],
                    ["Guests", localBooking.guests + " person" + (localBooking.guests > 1 ? "s" : "")],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between items-center py-3 border-b border-white/5 text-sm">
                      <span className="text-white/45 uppercase tracking-widest text-xs font-bold">{k}</span>
                      <span className="text-white font-medium">{v}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setStep(2)} className="px-6 py-4 rounded-xl border border-white/15 text-white/60 text-sm font-bold tracking-widest uppercase hover:border-sky-500/40 hover:text-white transition-all">← Back</button>
                  <button onClick={() => setBooked(true)} className="flex-1 bg-gradient-to-r from-sky-400 to-blue-600 text-white py-4 rounded-xl text-sm font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:-translate-y-0.5 transition-all">Confirm & Book ✓</button>
                </div>
              </motion.div>
            )}
          </div>

          <div className="rounded-[2rem] p-8 border border-sky-500/15 shadow-2xl sticky top-32" style={{background: "linear-gradient(135deg, rgba(14,165,233,0.08) 0%, rgba(30,64,175,0.05) 100%), rgba(255,255,255,0.04)"}}>
            <div className="text-xs font-bold tracking-widest uppercase text-sky-400 mb-2">Price Summary</div>
            <div className="text-white text-2xl font-bold mb-1">{selectedDest.name}</div>
            <div className="flex items-center gap-2 mb-6 pb-6 border-b border-white/10">
              <Star className="w-4 h-4 text-sky-400 fill-current" />
              <span className="text-white/55 text-sm">{selectedDest.rating} · {selectedDest.reviews.toLocaleString()} reviews</span>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-white/50">{selectedDest.price} × {localBooking.guests} guest{localBooking.guests > 1 ? "s" : ""}</span>
                <span className="text-white">₱{(selectedDest.priceNum * localBooking.guests).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/50">Taxes & fees</span>
                <span className="text-white">₱{taxes.toLocaleString()}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-sky-400">Promo (TRAVEL10)</span>
                  <span className="text-sky-400">−₱{discount.toLocaleString()}</span>
                </div>
              )}
            </div>
            <div className="flex justify-between items-center py-4 border-t border-white/10 mb-6">
              <span className="text-white font-bold">Total</span>
              <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-400">₱{finalTotal.toLocaleString()}</span>
            </div>
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-widest text-white/40 mb-3">What's Included</div>
              {["Free cancellation (48hrs)", "24/7 concierge support", "Airport transfers", "Travel insurance"].map(perk => (
                <div key={perk} className="flex items-center gap-2 text-sm text-white/60">
                  <div className="w-4 h-4 rounded-full bg-sky-500/20 flex items-center justify-center flex-shrink-0"><Check className="w-2.5 h-2.5 text-sky-400"/></div>
                  {perk}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderPage = () => {
    switch (activePage) {
      case "Home": return <HomePage />;
      case "Destinations": return <DestinationsPage />;
      case "DestinationDetail": return <DestinationDetailPage />;
      case "About": return <AboutPage />;
      case "Contact": return <ContactPage />;
      case "Book Now": return <BookingPage />;
      default: return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen text-white font-sans" style={{background: "#020814"}}>
      <div className="fixed inset-0 pointer-events-none z-0" style={{background: "radial-gradient(ellipse 90% 50% at 10% 90%, rgba(14,165,233,0.08) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 90% 10%, rgba(30,64,175,0.06) 0%, transparent 60%)"}} />
      <NavBar />
      <main className="relative z-10">{renderPage()}</main>
      <Footer />
    </div>
  );
}