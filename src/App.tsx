import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, type Variants } from 'framer-motion';
import { 
  Phone, MapPin, Clock, Star, ArrowRight, Menu, X, Shield, 
  Award, Droplets, Heart, Send, Check, Waves, Sparkles, 
  Activity, Wind, Leaf, Sun, Moon, RefreshCw
} from 'lucide-react';

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', location: '', message: '' });
  const [emailSubscribe, setEmailSubscribe] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [messageSent, setMessageSent] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.95]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  const sections = ['home', 'about', 'services', 'gallery', 'testimonials', 'contact'];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 150;
      sections.forEach(section => {
        const el = document.getElementById(section);
        if (el && el.offsetTop <= scrollPos && el.offsetTop + el.offsetHeight > scrollPos) {
          setActiveSection(section);
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessageSent(true);
    setTimeout(() => setMessageSent(false), 3000);
    setFormData({ name: '', email: '', phone: '', location: '', message: '' });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    setTimeout(() => setSubscribed(false), 3000);
    setEmailSubscribe('');
  };

  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  };

  const staggerContainer: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
  };

  const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
  };

  const waterGradients = [
    'from-cyan-500 via-blue-600 to-teal-500',
    'from-teal-400 via-cyan-500 to-blue-600',
    'from-blue-500 via-indigo-600 to-cyan-500',
    'from-cyan-600 via-blue-700 to-indigo-600',
    'from-indigo-400 via-cyan-500 to-teal-600',
    'from-teal-500 via-cyan-600 to-blue-500',
    'from-blue-400 via-cyan-500 to-indigo-500',
    'from-cyan-700 via-teal-600 to-blue-600',
    'from-indigo-500 via-blue-600 to-cyan-600',
    'from-teal-600 via-cyan-700 to-blue-700',
    'from-blue-600 via-indigo-700 to-teal-600',
    'from-cyan-500 via-teal-500 to-blue-500'
  ];

  const WaterParticle = ({ delay, left, size }: { delay: number; left: string; size: number }) => (
    <motion.div
      className="absolute rounded-full bg-gradient-to-br from-cyan-300 to-blue-400"
      style={{ left, width: size, height: size, top: '-20px' }}
      animate={{
        y: ['0vh', '110vh'],
        opacity: [0, 0.3, 0],
        scale: [0.5, 1, 0.5],
        x: [0, 10, -10, 5, 0]
      }}
      transition={{
        duration: 10 + Math.random() * 6,
        repeat: Infinity,
        delay,
        ease: 'easeInOut'
      }}
    />
  );

  const WaveDecoration = ({ className = '' }: { className?: string }) => (
    <div className={`absolute w-full overflow-hidden ${className}`}>
      <svg className="relative block w-full h-24" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#0ea5e9" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path
          d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
          fill="url(#waveGradient)"
          className="opacity-25"
        />
      </svg>
    </div>
  );

  return (
    <div ref={containerRef} className="relative bg-slate-950 text-white overflow-x-hidden">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 z-50 origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      <nav className="fixed top-0 w-full z-40 backdrop-blur-2xl bg-slate-950/60 border-b border-cyan-500/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-500/20 border border-cyan-400/30 flex items-center justify-center"
              >
                <Waves className="w-6 h-6 text-cyan-400" />
              </motion.div>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-200 via-blue-300 to-cyan-200 bg-clip-text text-transparent">
                Sparkling Waters
              </h1>
              <p className="text-xs text-cyan-500/60">USA, CO INC. • EST. 1984</p>
            </div>
          </motion.div>

          <div className="hidden lg:flex items-center gap-8">
            {sections.map(section => (
              <button
                key={section}
                onClick={() => scrollTo(section)}
                className={`relative text-sm font-medium capitalize transition-all duration-500 group ${activeSection === section ? 'text-cyan-400' : 'text-slate-400 hover:text-cyan-300'}`}
              >
                <span className="relative">
                  {section}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-500" />
                </span>
                {activeSection === section && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
            <a
              href="tel:5162952447"
              className="group flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-2.5 rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-500 hover:scale-105"
            >
              <Phone className="w-4 h-4 group-hover:animate-pulse" />
              Call Today
            </a>
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden text-cyan-400 p-2">
            <AnimatePresence mode="wait">
              {menuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                >
                  <X className="w-6 h-6" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                >
                  <Menu className="w-6 h-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -20 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden bg-slate-900/90 border-t border-cyan-500/10"
            >
              <div className="px-4 py-6 space-y-4">
                {sections.map((section, i) => (
                  <motion.button
                    key={section}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => scrollTo(section)}
                    className="block w-full text-left capitalize text-slate-300 hover:text-cyan-400 transition-all duration-300 py-2"
                  >
                    {section}
                  </motion.button>
                ))}
                <a
                  href="tel:5162952447"
                  className="flex items-center gap-2 text-cyan-400 font-semibold py-2"
                >
                  <Phone className="w-4 h-4" />
                  Call Today
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            animate={{ 
              backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              ease: 'easeInOut' 
            }}
            className="absolute inset-0 bg-gradient-to-br from-slate-950 via-cyan-950/40 to-blue-950"
            style={{
              backgroundImage: `
                radial-gradient(at 40% 20%, rgba(6, 182, 212, 0.3) 0%, transparent 50%),
                radial-gradient(at 80% 0%, rgba(59, 130, 246, 0.2) 0%, transparent 50%),
                radial-gradient(at 0% 50%, rgba(34, 211, 238, 0.2) 0%, transparent 50%),
                radial-gradient(at 80% 50%, rgba(6, 182, 212, 0.2) 0%, transparent 50%),
                radial-gradient(at 0% 100%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
                linear-gradient(to bottom, rgba(2, 6, 23, 0.9), rgba(15, 23, 42, 0.7), rgba(2, 6, 23, 0.95))
              `,
              backgroundSize: '400% 400%'
            }}
          />
        </div>

        {[...Array(20)].map((_, i) => (
          <WaterParticle key={i} delay={i * 0.4} left={`${Math.random() * 100}%`} size={3 + Math.random() * 8} />
        ))}

        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          className="relative z-10 text-center max-w-6xl mx-auto px-4 pt-24"
        >
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-6 py-3 mb-10 backdrop-blur-sm"
          >
            <span className="relative w-3 h-3 rounded-full bg-cyan-400">
              <span className="absolute inset-0 rounded-full bg-cyan-400 animate-ping" />
            </span>
            <span className="text-cyan-300 text-sm font-semibold tracking-wide">✦ PREMIUM AQUATIC WELLNESS ✦</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight"
          >
            <span className="block mb-2">
              <span className="bg-gradient-to-r from-white via-cyan-200 to-blue-200 bg-clip-text text-transparent">
                Swimming Training
              </span>
            </span>
            <span className="block mb-2">
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                & Spa Excellence
              </span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg md:text-xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Enjoy your family with Sparkling Waters. Now is the time to plan for happy, healthy swimming with the finest name brand pool supplies.
            Experience the future of aquatic wellness with our premium swimming training programs and serene spa treatments.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-5"
          >
            <button
              onClick={() => scrollTo('services')}
              className="group relative flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 px-10 py-4.5 rounded-full text-lg font-bold hover:shadow-2xl hover:shadow-cyan-500/40 transition-all duration-500 hover:scale-105"
            >
              <span className="relative z-10">Explore Services</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform relative z-10" />
            </button>
            <a
              href="tel:5162952447"
              className="group flex items-center gap-3 bg-slate-800 border border-cyan-500/30 px-10 py-4.5 rounded-full text-lg font-semibold hover:bg-slate-700 transition-all duration-500"
            >
              <Phone className="w-5 h-5 text-cyan-400 group-hover:animate-pulse" />
              <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                (516) 295-2447
              </span>
            </a>
          </motion.div>
        </motion.div>

        <WaveDecoration className="bottom-0" />
      </section>

      {/* About Section */}
      <section id="about" className="relative py-28 md:py-36">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-blue-950/20 to-slate-950" />
        <div className="relative max-w-7xl mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid lg:grid-cols-2 gap-20 items-center"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 text-cyan-400 text-sm font-bold tracking-widest uppercase mb-6">
                <span className="w-8 h-px bg-cyan-400/50" />
                ABOUT US
                <span className="w-8 h-px bg-cyan-400/50" />
              </span>
              <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                <span className="bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">
                  Four Decades of
                </span>
                <br />
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Aquatic Excellence
                </span>
              </h2>

              <div className="space-y-6 text-slate-300 text-lg leading-relaxed mb-10">
                <p className="first-letter:text-4xl first-letter:font-bold first-letter:text-cyan-400 first-letter:float-left first-letter:mr-3">
                  Since 1984, Sparkling Waters has proudly managed pools by providing <span className="text-cyan-400 font-bold">Prompt, Reliable and Courteous</span> pool service. We offer EPA approved water testing equipment made in the USA.
                </p>
                <p>
                  <span className="text-2xl text-cyan-400 font-serif italic">"</span>
                  Hassle free pool ownership with Personal Service — that's our promise to every client.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  'Repair & replacement service for damaged pool covers',
                  'Highest quality name brand products for pools and spas',
                  'Expert swimming training for all skill levels',
                  'Premium hydrotherapy and spa treatments'
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    variants={fadeInUp}
                    whileHover={{ x: 8 }}
                    className="flex items-center gap-4 bg-slate-900/50 border border-cyan-500/10 rounded-2xl p-5 hover:border-cyan-500/30 transition-all duration-500 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Check className="w-5 h-5 text-cyan-400" />
                    </div>
                    <span className="text-slate-300 group-hover:text-cyan-200 transition-colors">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={scaleIn} className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/50">
                <div className="w-full aspect-[4/5] bg-gradient-to-br from-cyan-600 via-blue-700 to-teal-600 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-40" style={{
                    backgroundImage: `
                      radial-gradient(circle at 20% 30%, rgba(34, 211, 238, 0.4) 0%, transparent 50%),
                      radial-gradient(circle at 80% 70%, rgba(6, 182, 212, 0.4) 0%, transparent 50%),
                      radial-gradient(circle at 40% 80%, rgba(20, 184, 166, 0.3) 0%, transparent 40%)
                    `
                  }} />
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0"
                  >
                    <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-cyan-400/20 blur-xl" />
                    <div className="absolute bottom-1/4 right-1/4 w-40 h-40 rounded-full bg-blue-400/20 blur-xl" />
                  </motion.div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Waves className="w-24 h-24 text-white/40 mx-auto mb-4" />
                      <p className="text-white/60 text-sm font-medium">Premium Pool Care</p>
                    </div>
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: -40, y: 20 }}
                whileInView={{ opacity: 1, x: -20, y: 40 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, type: 'spring' }}
                className="absolute -bottom-8 -left-8"
              >
                <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl p-8 shadow-2xl shadow-cyan-500/30">
                  <div className="text-5xl font-black mb-2">40+</div>
                  <div className="text-cyan-100 font-medium">Years of Service</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40, y: -20 }}
                whileInView={{ opacity: 1, x: 40, y: -40 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, type: 'spring' }}
                className="absolute -top-8 -right-8"
              >
                <div className="bg-slate-900 border border-cyan-500/20 rounded-3xl p-7 shadow-2xl backdrop-blur-xl">
                  <Award className="w-10 h-10 text-cyan-400 mb-4" />
                  <div className="font-bold">Jandy ServicePro</div>
                  <div className="text-sm text-slate-400">Registered Partner</div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="relative py-28 md:py-36">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-blue-950/20 to-slate-950" />
        <div className="relative max-w-7xl mx-auto px-4">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="inline-flex items-center gap-2 text-cyan-400 text-sm font-bold tracking-widest uppercase mb-6">
              <span className="w-8 h-px bg-cyan-400/50" />
              OUR SERVICES
              <span className="w-8 h-px bg-cyan-400/50" />
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">
                Premium Aquatic Solutions
              </span>
            </h2>
            <p className="text-slate-400 text-xl max-w-2xl mx-auto">
              Pools and Spas with no nonsense delivery and expert support — your trusted Aqua Mechanics.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
          >
            {[
              { icon: <Activity className="w-8 h-8" />, title: 'Swimming Training', desc: 'Professional swimming programs for all ages with certified instructors', color: 'from-cyan-500 to-cyan-400' },
              { icon: <Leaf className="w-8 h-8" />, title: 'Spa Treatments', desc: 'Luxurious spa treatments and massage therapies designed for ultimate relaxation', color: 'from-teal-500 to-teal-400' },
              { icon: <Wind className="w-8 h-8" />, title: 'Hydrotherapy', desc: 'Advanced hydrotherapy for recovery, pain relief, and overall wellness', color: 'from-blue-500 to-blue-400' },
              { icon: <Heart className="w-8 h-8" />, title: 'Wellness Packages', desc: 'Custom wellness packages combining training, spa access, and guidance', color: 'from-emerald-500 to-teal-400' }
            ].map((service, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                whileHover={{ y: -12, transition: { duration: 0.4 } }}
                className="group relative rounded-3xl overflow-hidden"
              >
                <div className={`relative bg-gradient-to-br from-slate-800 to-slate-900 border border-cyan-500/10 rounded-3xl h-full p-8 hover:border-cyan-500/30 transition-all duration-500`}>
                  <div className={`w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-cyan-300 transition-colors text-center">{service.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed text-center">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Banner */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600" />
            <div className="absolute inset-0 opacity-30">
              <div className="w-full h-full bg-gradient-to-br from-cyan-400/20 via-blue-500/20 to-teal-400/20" />
            </div>
            <div className="relative p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h3 className="text-3xl md:text-4xl font-bold mb-4">FREE Pool Management Advice</h3>
                <p className="text-cyan-100 text-lg">Giving you options on how to maintain your pool — no nonsense, expert guidance.</p>
              </div>
              <a
                href="tel:5162952447"
                className="flex-shrink-0 group flex items-center gap-3 bg-white text-blue-700 px-10 py-5 rounded-full font-bold text-lg hover:shadow-2xl transition-all duration-500 hover:scale-105"
              >
                <Phone className="w-5 h-5 group-hover:animate-bounce" />
                Call (516) 295-2447
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="relative py-28 md:py-36">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-cyan-950/20 to-slate-950" />
        <div className="relative max-w-7xl mx-auto px-4">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="inline-flex items-center gap-2 text-cyan-400 text-sm font-bold tracking-widest uppercase mb-6">
              <span className="w-8 h-px bg-cyan-400/50" />
              GALLERY
              <span className="w-8 h-px bg-cyan-400/50" />
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">
                Our Portfolio
              </span>
            </h2>
            <p className="text-slate-400 text-xl max-w-xl mx-auto">
              Explore our stunning pool installations, training facilities, and serene spa environments.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-5"
          >
            {waterGradients.map((gradient, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                className={`relative rounded-2xl overflow-hidden cursor-pointer group ${i === 0 || i === 5 ? 'md:col-span-2 md:row-span-2' : ''}`}
              >
                <div className={`w-full h-full min-h-56 bg-gradient-to-br ${gradient} relative overflow-hidden group-hover:scale-110 transition-transform duration-700`}>
                  <div className="absolute inset-0 opacity-40" style={{
                    backgroundImage: `
                      radial-gradient(circle at ${20 + (i % 3) * 30}% ${30 + (i % 4) * 20}%, rgba(255,255,255,0.3) 0%, transparent 40%),
                      radial-gradient(circle at ${60 + (i % 4) * 10}% ${50 + (i % 3) * 15}%, rgba(255,255,255,0.2) 0%, transparent 30%)
                    `
                  }} />
                  <motion.div
                    animate={{ 
                      y: [0, -20, 0],
                      opacity: [0.5, 0.8, 0.5]
                    }}
                    transition={{ 
                      duration: 4 + (i % 3), 
                      repeat: Infinity,
                      delay: i * 0.2
                    }}
                    className="absolute bottom-4 left-4 right-4 h-1 bg-white/20 rounded-full"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Droplets className="w-12 h-12 text-white/30" />
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-6">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-cyan-300">View Project {i + 1}</span>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="relative py-28 md:py-36">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-blue-950/20 to-slate-950" />
        <div className="relative max-w-7xl mx-auto px-4">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="inline-flex items-center gap-2 text-cyan-400 text-sm font-bold tracking-widest uppercase mb-6">
              <span className="w-8 h-px bg-cyan-400/50" />
              TESTIMONIALS
              <span className="w-8 h-px bg-cyan-400/50" />
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">
                What Our Clients Say
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              { name: 'Robert M.', location: 'Atlantic Beach, NY', text: 'Sparkling Waters has been maintaining our pool for over 15 years. Their service is always prompt, professional, and reliable.', rating: 5, avatar: 'R' },
              { name: 'Jennifer L.', location: 'Long Beach, NY', text: 'The spa treatments and hydrotherapy sessions are absolutely divine. They use only top-quality products and their customer service is exceptional.', rating: 5, avatar: 'J' },
              { name: 'David S.', location: 'Oceanside, NY', text: 'As a Jandy ServicePro partner, they really know their stuff. My kids love their swimming lessons and the wellness packages offer incredible value.', rating: 5, avatar: 'D' }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                <div className="relative bg-slate-900/60 border border-cyan-500/10 rounded-3xl p-8 hover:border-cyan-500/25 transition-all duration-500 h-full">
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, j) => (
                      <Star key={j} className="w-5 h-5 fill-cyan-400 text-cyan-400" />
                    ))}
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-8 italic text-lg">"{testimonial.text}"</p>
                  <div className="flex items-center gap-4 pt-6 border-t border-cyan-500/10">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center font-bold text-xl shadow-lg shadow-cyan-500/20">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="font-bold text-white text-lg">{testimonial.name}</div>
                      <div className="text-sm text-slate-400">{testimonial.location}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-28 md:py-36">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/20 via-slate-950 to-slate-950" />
        <div className="relative max-w-7xl mx-auto px-4">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="inline-flex items-center gap-2 text-cyan-400 text-sm font-bold tracking-widest uppercase mb-6">
              <span className="w-8 h-px bg-cyan-400/50" />
              GET IN TOUCH
              <span className="w-8 h-px bg-cyan-400/50" />
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">
                Contact Us
              </span>
            </h2>
            <p className="text-slate-400 text-xl max-w-3xl mx-auto">
              To get an estimate, please reach out to discuss how we can assist you with custom critical products, swimming training, spa treatments, and equipment.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-16">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <div className="relative overflow-hidden rounded-3xl">
                <form onSubmit={handleSubmit} className="relative bg-slate-900/60 border border-cyan-500/10 rounded-3xl p-10 md:p-12 space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-3">Name</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-slate-800/50 border border-cyan-500/15 rounded-2xl px-5 py-4 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-all duration-300"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-3">Email *</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="w-full bg-slate-800/50 border border-cyan-500/15 rounded-2xl px-5 py-4 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-all duration-300"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-3">Phone</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-slate-800/50 border border-cyan-500/15 rounded-2xl px-5 py-4 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-all duration-300"
                        placeholder="(555) 000-0000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-3">Location</label>
                      <input
                        type="text"
                        value={formData.location}
                        onChange={e => setFormData({ ...formData, location: e.target.value })}
                        className="w-full bg-slate-800/50 border border-cyan-500/15 rounded-2xl px-5 py-4 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-all duration-300"
                        placeholder="Street, City, Zip Code"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-3">Message</label>
                    <textarea
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      rows={5}
                      className="w-full bg-slate-800/50 border border-cyan-500/15 rounded-2xl px-5 py-4 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-all duration-300 resize-none"
                      placeholder="Tell us about your pool, spa, or training needs..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full group relative flex items-center justify-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 py-5 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-cyan-500/40 transition-all duration-500 hover:scale-105"
                  >
                    {messageSent ? (
                      <span className="flex items-center gap-2"><Check className="w-6 h-6" /> Message Sent Successfully!</span>
                    ) : (
                      <span className="flex items-center gap-2"><Send className="w-5 h-5" /> Send Message</span>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-6"
            >
              <motion.div variants={fadeInUp} className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-500/20 rounded-3xl p-8">
                <RefreshCw className="w-8 h-8 text-cyan-400 mb-4" />
                <h4 className="text-xl font-bold mb-3 text-cyan-300">Your Pool Management Source</h4>
                <p className="text-slate-400 leading-relaxed">
                  We are registered Jandy ServicePro partners and as a benefit, we back all FLUIDRA branded products with a full two year manufacturer warranty.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="bg-slate-900/60 border border-cyan-500/10 rounded-3xl p-8 space-y-6">
                <div className="flex items-start gap-5 group">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <MapPin className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <div className="font-bold text-white text-lg mb-1">Sparkling Waters USA CO., Inc.</div>
                    <div className="text-slate-400">PO Box 245 Atlantic Beach NY 11509</div>
                  </div>
                </div>

                <div className="flex items-start gap-5 group">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <div className="font-bold text-white text-lg mb-1">Phone</div>
                    <a href="tel:5162952447" className="text-cyan-400 hover:text-cyan-300 transition-colors text-xl font-semibold">(516) 295-2447</a>
                  </div>
                </div>

                <div className="flex items-start gap-5 group">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Clock className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <div className="font-bold text-white text-lg mb-2">Business Hours</div>
                    <div className="text-slate-400 space-y-1">
                      <p className="flex items-center gap-2"><Sun className="w-4 h-4 text-cyan-400/60" /> Monday - Friday: 9am - 5pm</p>
                      <p className="flex items-center gap-2"><Moon className="w-4 h-4 text-slate-500" /> Saturday: Closed</p>
                      <p className="flex items-center gap-2"><Sun className="w-4 h-4 text-cyan-400/60" /> Sunday: 9am - 1pm</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-cyan-500/10 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-3 gap-12 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Waves className="w-8 h-8 text-cyan-400" />
                <div>
                  <h3 className="text-lg font-bold bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                    Sparkling Waters
                  </h3>
                  <p className="text-xs text-cyan-500/60">USA, CO INC.</p>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Since 1984, providing prompt, reliable, and courteous pool service. Your trusted pool management source.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <div className="space-y-2">
                {sections.map(section => (
                  <button
                    key={section}
                    onClick={() => scrollTo(section)}
                    className="block capitalize text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                  >
                    {section}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Contact Info</h4>
              <div className="space-y-3 text-sm text-slate-400">
                <p>PO Box 245 Atlantic Beach NY 11509</p>
                <p><a href="tel:5162952447" className="text-cyan-400 hover:text-cyan-300">(516) 295-2447</a></p>
                <p>Mon-Fri: 9am - 5pm</p>
                <p>Sunday: 9am - 1pm</p>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-cyan-500/10 text-center text-slate-500 text-sm">
            © 2024 Sparkling Waters USA CO., Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
