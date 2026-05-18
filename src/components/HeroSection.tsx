import { useMemo } from 'react';
import { motion, type MotionValue } from 'framer-motion';
import { ArrowRight, Award, Droplets, Phone, Shield, Sparkles } from 'lucide-react';
import { WaveDecoration, type ScrollToSection } from './shared';

interface MousePosition {
  x: number;
  y: number;
}

interface HeroSectionProps {
  scrollTo: ScrollToSection;
  heroOpacity: MotionValue<number>;
  heroScale: MotionValue<number>;
  heroY: MotionValue<number>;
  mousePosition: MousePosition;
}

interface WaterParticleProps {
  delay: number;
  left: string;
  size: number;
}

const WaterParticle = ({ delay, left, size }: WaterParticleProps) => (
  <motion.div
    className="absolute rounded-full bg-gradient-to-br from-aqua-300 to-ocean-400"
    style={{ left, width: size, height: size, top: '-20px' }}
    animate={{
      y: ['0vh', '110vh'],
      opacity: [0, 0.3, 0],
      scale: [0.5, 1, 0.5],
      x: [0, 10, -10, 5, 0]
    }}
    transition={{
      duration: 10 + size,
      repeat: Infinity,
      delay,
      ease: 'easeInOut'
    }}
  />
);

const RippleEffect = ({ mousePosition }: { mousePosition: MousePosition }) => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    {[0, 1, 2].map(index => (
      <motion.div
        key={index}
        className="absolute rounded-full border border-aqua-400/20"
        style={{
          left: mousePosition.x - 50,
          top: mousePosition.y - 50,
          width: 100,
          height: 100
        }}
        animate={{ scale: [1, 3], opacity: [0.3, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: index * 0.6 }}
      />
    ))}
  </div>
);

const HeroSection = ({ scrollTo, heroOpacity, heroScale, heroY, mousePosition }: HeroSectionProps) => {
  const particles = useMemo(
    () => Array.from({ length: 15 }, (_, index) => ({ delay: index * 0.6, left: `${Math.random() * 100}%`, size: 3 + Math.random() * 6 })),
    []
  );

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <RippleEffect mousePosition={mousePosition} />

      <div className="absolute inset-0">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <img
            src="https://images.unsplash.com/photo-1572331165267-854da2b021b1?auto=format&fit=crop&q=80&w=1920&h=1080"
            alt="Luxury Pool"
            className="h-full w-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-deep-950/60 to-slate-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-ocean-900/30 via-deep-900/20 to-aqua-900/30" />
        <div className="absolute inset-0 water-overlay" />
      </div>

      {particles.map(particle => (
        <WaterParticle key={`${particle.left}-${particle.delay}`} delay={particle.delay} left={particle.left} size={particle.size} />
      ))}

      <motion.div style={{ opacity: heroOpacity, scale: heroScale, y: heroY }} className="relative z-10 mx-auto max-w-6xl px-4 pt-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="floating-element mb-10 inline-flex items-center gap-3 rounded-full border border-aqua-500/20 bg-aqua-500/10 px-6 py-3 backdrop-blur-sm"
        >
          <span className="relative h-3 w-3 rounded-full bg-aqua-400">
            <span className="absolute inset-0 rounded-full bg-aqua-400 animate-ripple" />
          </span>
          <span className="text-sm font-semibold tracking-wide text-aqua-300">✦ PREMIUM AQUATIC WELLNESS ✦</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 text-5xl font-bold leading-tight md:text-7xl lg:text-8xl"
        >
          <span className="mb-2 block">
            <span className="bg-gradient-to-r from-white via-aqua-100 to-ocean-100 bg-clip-text text-transparent text-shadow-glow">
              Swimming Training
            </span>
          </span>
          <span className="mb-2 block">
            <span className="bg-gradient-to-r from-aqua-300 via-ocean-400 to-aqua-300 bg-clip-text text-transparent text-shadow-glow">
              & Spa Excellence
            </span>
          </span>
        </motion.h1>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.6 }} className="mx-auto mb-8 h-1 w-32 rounded-full bg-gradient-to-r from-transparent via-aqua-400 to-transparent animate-shimmer" />

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-12 max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl"
        >
          Enjoy your family with Sparkling Waters. Now is the time to plan for happy, healthy swimming with the finest name brand pool supplies.
          Experience the future of aquatic wellness with our premium swimming training programs and serene spa treatments.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center justify-center gap-5 sm:flex-row"
        >
          <button
            onClick={() => scrollTo('services')}
            className="group relative flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-aqua-500 to-ocean-600 px-10 py-4.5 text-lg font-bold transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-aqua-500/40"
          >
            <span className="absolute inset-0 shimmer-bg animate-shimmer" />
            <span className="relative z-10">Explore Services</span>
            <ArrowRight className="relative z-10 h-5 w-5 transition-transform group-hover:translate-x-2" />
          </button>
          <a href="tel:5162952447" className="group flex items-center gap-3 rounded-full border-gradient transition-all duration-500 hover:scale-105 hover:shadow-xl">
            <span className="flex items-center gap-3 rounded-full bg-slate-900 px-10 py-4.5 text-lg font-semibold">
              <Phone className="h-5 w-5 text-aqua-400 group-hover:animate-pulse" />
              <span className="bg-gradient-to-r from-aqua-300 to-ocean-400 bg-clip-text text-transparent">(516) 295-2447</span>
            </span>
          </a>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }} className="mt-16 flex flex-wrap justify-center gap-8">
          {[
            { icon: <Award className="h-6 w-6" />, text: '40+ Years Excellence' },
            { icon: <Shield className="h-6 w-6" />, text: 'EPA Approved Products' },
            { icon: <Sparkles className="h-6 w-6" />, text: 'Premium Quality' }
          ].map(item => (
            <div key={item.text} className="flex items-center gap-2 text-sm text-slate-400">
              <span className="text-aqua-400">{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <WaveDecoration className="bottom-0" />

      <motion.div
        animate={{ y: [0, 12, 0], x: [0, 2, -2, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        className="group absolute bottom-12 z-10 cursor-pointer"
        onClick={() => scrollTo('about')}
      >
        <div className="flex h-20 w-12 items-start justify-center rounded-full border-2 border-aqua-500/30 p-2 transition-colors group-hover:border-aqua-400/50">
          <motion.div
            animate={{ y: [0, 24, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="h-4 w-1.5 rounded-full bg-gradient-to-b from-aqua-400 to-ocean-500"
          />
        </div>
      </motion.div>

      <motion.div animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.8, 0.35] }} transition={{ duration: 3.2, repeat: Infinity }} className="pointer-events-none absolute right-10 top-28 hidden rounded-full border border-aqua-400/10 p-4 lg:block">
        <Droplets className="h-8 w-8 text-aqua-300/70" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
