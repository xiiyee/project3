import type { ReactNode } from 'react';
import { motion, type Variants } from 'framer-motion';

export type SectionId = 'home' | 'about' | 'services' | 'gallery' | 'testimonials' | 'contact';

export type ScrollToSection = (id: SectionId) => void;

export interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  location: string;
  message: string;
}

export const sections: SectionId[] = ['home', 'about', 'services', 'gallery', 'testimonials', 'contact'];

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
  }
};

export const galleryImages: string[] = [
  'https://images.unsplash.com/photo-1572331165267-854da2b021b1?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1515023115689-589c33041d3c?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&q=80&w=800&h=600'
];

export const WaveDecoration = ({ className = '' }: { className?: string }) => (
  <div className={`absolute w-full overflow-hidden ${className}`}>
    <svg className="relative block h-24 w-full animate-surface-wave" viewBox="0 0 1200 120" preserveAspectRatio="none">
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

interface FullScreenRippleLoaderProps {
  message?: string;
}

export const FullScreenRippleLoader = ({ message = 'Preparing your immersive aquatic experience...' }: FullScreenRippleLoaderProps) => (
  <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950">
    <div className="absolute inset-0 bg-mesh-gradient opacity-80" />
    <div className="absolute inset-0 water-overlay" />
    {[0, 1, 2, 3].map(index => (
      <motion.div
        key={index}
        className="absolute rounded-full border border-aqua-400/20"
        initial={{ scale: 0.4, opacity: 0.35 }}
        animate={{ scale: [0.4, 2.8], opacity: [0.4, 0] }}
        transition={{
          duration: 2.6,
          repeat: Infinity,
          ease: 'easeOut',
          delay: index * 0.35
        }}
        style={{ width: 180, height: 180 }}
      />
    ))}
    <motion.div
      animate={{ y: [0, -10, 0], rotate: [0, 3, -3, 0] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      className="relative z-10 flex flex-col items-center gap-6 px-6 text-center"
    >
      <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-aqua-400/30 bg-gradient-to-br from-aqua-500/20 to-ocean-500/20 shadow-2xl shadow-aqua-500/10 backdrop-blur-xl">
        <motion.div
          className="absolute inset-3 rounded-full border border-aqua-300/20"
          animate={{ rotate: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="h-4 w-4 rounded-full bg-aqua-300"
          animate={{ scale: [1, 1.35, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      <div>
        <p className="bg-gradient-to-r from-aqua-200 via-ocean-300 to-aqua-200 bg-clip-text text-2xl font-bold text-transparent text-shadow-glow">
          Sparkling Waters
        </p>
        <p className="mt-3 max-w-md text-sm text-slate-300">{message}</p>
      </div>
    </motion.div>
  </div>
);

interface PlaceholderLine {
  widthClass: string;
}

interface SectionPlaceholderProps {
  title: string;
  description: string;
  heightClass: string;
  lines?: PlaceholderLine[];
  footer?: ReactNode;
}

export const SectionPlaceholder = ({
  title,
  description,
  heightClass,
  lines = [
    { widthClass: 'w-full' },
    { widthClass: 'w-11/12' },
    { widthClass: 'w-4/5' }
  ],
  footer
}: SectionPlaceholderProps) => (
  <section className={`relative overflow-hidden ${heightClass}`}>
    <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-ocean-950/15 to-slate-950" />
    <motion.div
      className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aqua-400/50 to-transparent"
      animate={{ opacity: [0.35, 1, 0.35], scaleX: [0.92, 1, 0.92] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
    />
    <div className="relative mx-auto flex h-full w-full max-w-7xl flex-col justify-center gap-10 px-4 py-20 md:py-28">
      <div className="max-w-2xl">
        <div className="mb-5 h-3 w-36 rounded-full bg-aqua-400/20" />
        <div className="mb-4 h-12 w-3/4 rounded-2xl bg-slate-800/80" />
        <p className="text-sm text-slate-500 md:text-base">{description}</p>
        <h3 className="mt-5 text-2xl font-semibold text-aqua-200/90 md:text-3xl">{title}</h3>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {lines.map(line => (
          <motion.div
            key={line.widthClass}
            className="rounded-3xl border border-aqua-500/10 bg-slate-900/60 p-6 backdrop-blur-xl"
            animate={{ y: [0, -6, 0], opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="mb-4 h-10 w-10 rounded-2xl bg-gradient-to-br from-aqua-500/20 to-ocean-500/20" />
            <div className="space-y-3">
              <div className="h-4 w-1/2 rounded-full bg-slate-800" />
              <div className={`h-3 rounded-full bg-slate-800/90 ${line.widthClass}`} />
              <div className="h-3 w-2/3 rounded-full bg-slate-800/80" />
            </div>
          </motion.div>
        ))}
      </div>
      {footer}
    </div>
  </section>
);
