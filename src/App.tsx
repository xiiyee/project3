import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { Menu, Phone, Waves, X } from 'lucide-react';
import {
  FullScreenRippleLoader,
  SectionPlaceholder,
  sections,
  type ContactFormState,
  type ScrollToSection,
  type SectionId
} from './components/shared';

type PreloadableComponent<T extends React.ComponentType<object>> = React.LazyExoticComponent<T> & {
  preload: () => Promise<{ default: T }>;
};

const lazyWithPreload = <T extends React.ComponentType<object>>(
  factory: () => Promise<{ default: T }>
): PreloadableComponent<T> => {
  let cachedPromise: Promise<{ default: T }> | undefined;

  const load = () => {
    if (!cachedPromise) {
      cachedPromise = factory();
    }

    return cachedPromise;
  };

  const LazyComponent = lazy(load) as PreloadableComponent<T>;
  LazyComponent.preload = load;

  return LazyComponent;
};

const HeroSection = lazyWithPreload(() => import('./components/HeroSection'));
const AboutSection = lazyWithPreload(() => import('./components/AboutSection'));
const ServicesSection = lazyWithPreload(() => import('./components/ServicesSection'));
const GallerySection = lazyWithPreload(() => import('./components/GallerySection'));
const TestimonialsSection = lazyWithPreload(() => import('./components/TestimonialsSection'));
const SubscribeSection = lazyWithPreload(() => import('./components/SubscribeSection'));
const ContactSection = lazyWithPreload(() => import('./components/ContactSection'));
const Footer = lazyWithPreload(() => import('./components/Footer'));

HeroSection.preload();

const emptyFormData: ContactFormState = {
  name: '',
  email: '',
  phone: '',
  location: '',
  message: ''
};

const trackedSections: SectionId[] = sections;
const storageKey = 'sparkling-waters-appointments';

const readAppointmentRecords = (): Array<ContactFormState & { submittedAt: string }> => {
  try {
    const storedValue = window.localStorage.getItem(storageKey);

    if (!storedValue) {
      return [];
    }

    const parsedValue = JSON.parse(storedValue) as unknown;

    return Array.isArray(parsedValue) ? (parsedValue as Array<ContactFormState & { submittedAt: string }>) : [];
  } catch {
    return [];
  }
};

const DeferredSectionsPlaceholder = () => (
  <>
    <div id="about">
      <SectionPlaceholder
        title="About Sparkling Waters"
        description="Loading our legacy, service promise, and wellness story."
        heightClass="min-h-[72rem]"
      />
    </div>
    <div id="services">
      <SectionPlaceholder
        title="Premium Services"
        description="Preparing service cards, warranty highlights, and expert support details."
        heightClass="min-h-[86rem]"
        lines={[
          { widthClass: 'w-full' },
          { widthClass: 'w-10/12' },
          { widthClass: 'w-11/12' }
        ]}
      />
    </div>
    <div id="gallery">
      <SectionPlaceholder
        title="Project Gallery"
        description="Rendering immersive gallery tiles and hover interactions."
        heightClass="min-h-[60rem]"
      />
    </div>
    <div id="testimonials">
      <SectionPlaceholder
        title="Client Testimonials"
        description="Bringing in trusted reviews and five-star social proof."
        heightClass="min-h-[48rem]"
      />
    </div>
    <SectionPlaceholder
      title="Stay Connected"
      description="Preparing the newsletter signup experience."
      heightClass="min-h-[28rem]"
    />
    <div id="contact">
      <SectionPlaceholder
        title="Contact & Booking"
        description="Loading the inquiry form, service contact information, and business hours."
        heightClass="min-h-[78rem]"
      />
    </div>
    <SectionPlaceholder
      title="Footer Information"
      description="Loading quick links, legal details, and business summary."
      heightClass="min-h-[24rem]"
    />
  </>
);

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [formData, setFormData] = useState<ContactFormState>(emptyFormData);
  const [emailSubscribe, setEmailSubscribe] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [messageSent, setMessageSent] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [heroFullyVisible, setHeroFullyVisible] = useState(false);
  const [secondaryRequested, setSecondaryRequested] = useState(false);
  const [secondaryLoaded, setSecondaryLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const visibilityMapRef = useRef<Record<SectionId, number>>({
    home: 1,
    about: 0,
    services: 0,
    gallery: 0,
    testimonials: 0,
    contact: 0
  });
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.95]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMousePosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const heroElement = document.getElementById('home');

    if (!heroElement) {
      return undefined;
    }

    const heroObserver = new IntersectionObserver(
      entries => {
        const [entry] = entries;
        setHeroFullyVisible(entry.isIntersecting && entry.intersectionRatio >= 0.9);
      },
      {
        threshold: [0.5, 0.75, 0.9, 1]
      }
    );

    heroObserver.observe(heroElement);

    return () => heroObserver.disconnect();
  }, []);

  useEffect(() => {
    if (!heroFullyVisible || secondaryRequested) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setSecondaryRequested(true);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [heroFullyVisible, secondaryRequested]);

  useEffect(() => {
    if (!secondaryRequested || secondaryLoaded) {
      return undefined;
    }

    let cancelled = false;

    Promise.all([
      AboutSection.preload(),
      ServicesSection.preload(),
      GallerySection.preload(),
      TestimonialsSection.preload(),
      SubscribeSection.preload(),
      ContactSection.preload(),
      Footer.preload()
    ]).then(() => {
      if (!cancelled) {
        setSecondaryLoaded(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [secondaryLoaded, secondaryRequested]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          const id = entry.target.id as SectionId;
          visibilityMapRef.current[id] = entry.isIntersecting ? entry.intersectionRatio : 0;
        });

        const nextSection = trackedSections.reduce((bestSection, section) => {
          if (visibilityMapRef.current[section] > visibilityMapRef.current[bestSection]) {
            return section;
          }

          return bestSection;
        }, trackedSections[0]);

        if (visibilityMapRef.current[nextSection] > 0.05) {
          setActiveSection(nextSection);
        }
      },
      {
        threshold: [0.1, 0.25, 0.5, 0.75],
        rootMargin: '-20% 0px -45% 0px'
      }
    );

    trackedSections.forEach(section => {
      const element = document.getElementById(section);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo: ScrollToSection = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const handleFieldChange = (field: keyof ContactFormState, value: string) => {
    setFormData(currentFormData => ({ ...currentFormData, [field]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const appointmentRecord = {
      ...formData,
      submittedAt: new Date().toISOString()
    };

    const existingRecords = readAppointmentRecords();
    window.localStorage.setItem(storageKey, JSON.stringify([...existingRecords, appointmentRecord]));

    setMessageSent(true);
    window.setTimeout(() => setMessageSent(false), 3000);
    setFormData(emptyFormData);
  };

  const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubscribed(true);
    window.setTimeout(() => setSubscribed(false), 3000);
    setEmailSubscribe('');
  };

  const isSecondaryLoading = secondaryRequested && !secondaryLoaded;

  return (
    <div ref={containerRef} className="relative overflow-x-hidden bg-slate-950 text-white bg-mesh-gradient">
      <motion.div className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-aqua-400 via-ocean-500 to-aqua-400" style={{ scaleX: scrollYProgress }} />

      <nav className="fixed top-0 z-40 w-full border-b border-aqua-500/10 bg-slate-950/60 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3">
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-aqua-400/30 bg-gradient-to-br from-aqua-400/20 to-ocean-500/20"
              >
                <Waves className="h-6 w-6 text-aqua-400" />
              </motion.div>
              <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-aqua-400" />
            </div>
            <div>
              <h1 className="bg-gradient-to-r from-aqua-200 via-ocean-300 to-aqua-200 bg-clip-text text-xl font-bold text-transparent text-shadow-glow">Sparkling Waters</h1>
              <p className="text-xs text-aqua-500/60">USA, CO INC. • EST. 1984</p>
            </div>
          </motion.div>

          <div className="hidden items-center gap-8 lg:flex">
            {trackedSections.map(section => (
              <button
                key={section}
                onClick={() => scrollTo(section)}
                className={`group relative text-sm font-medium capitalize transition-all duration-500 ${activeSection === section ? 'text-aqua-400' : 'text-slate-400 hover:text-aqua-300'}`}
              >
                <span className="relative">
                  {section}
                  <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-aqua-400 transition-all duration-500 group-hover:w-full" />
                </span>
                {activeSection === section && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-aqua-400 to-ocean-500"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
            <a href="tel:5162952447" className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-aqua-500 to-ocean-600 px-6 py-2.5 text-sm font-semibold transition-all duration-500 hover:scale-105 hover:shadow-lg hover:shadow-aqua-500/30">
              <Phone className="h-4 w-4 group-hover:animate-pulse" />
              Call Today
            </a>
          </div>

          <button onClick={() => setMenuOpen(current => !current)} className="p-2 text-aqua-400 lg:hidden">
            <AnimatePresence mode="wait">
              {menuOpen ? (
                <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                  <X className="h-6 w-6" />
                </motion.div>
              ) : (
                <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                  <Menu className="h-6 w-6" />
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
              className="glass-card border-t border-aqua-500/10 lg:hidden"
            >
              <div className="space-y-4 px-4 py-6">
                {trackedSections.map((section, index) => (
                  <motion.button
                    key={section}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => scrollTo(section)}
                    className="block w-full py-2 text-left capitalize text-slate-300 transition-all duration-300 hover:text-aqua-400"
                  >
                    {section}
                  </motion.button>
                ))}
                <a href="tel:5162952447" className="flex items-center gap-2 py-2 font-semibold text-aqua-400">
                  <Phone className="h-4 w-4" />
                  Call Today
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <div id="home">
        <Suspense fallback={<FullScreenRippleLoader message="Loading the hero experience..." />}>
          <HeroSection scrollTo={scrollTo} heroOpacity={heroOpacity} heroScale={heroScale} heroY={heroY} mousePosition={mousePosition} />
        </Suspense>
      </div>

      <AnimatePresence>
        {isSecondaryLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed inset-0 z-30"
          >
            <FullScreenRippleLoader message="Streaming the rest of the wellness experience..." />
          </motion.div>
        )}
      </AnimatePresence>

      {secondaryRequested ? (
        <Suspense fallback={<DeferredSectionsPlaceholder />}>
          <div id="about">
            <AboutSection />
          </div>
          <div id="services">
            <ServicesSection />
          </div>
          <div id="gallery">
            <GallerySection />
          </div>
          <div id="testimonials">
            <TestimonialsSection />
          </div>
          <SubscribeSection
            emailSubscribe={emailSubscribe}
            subscribed={subscribed}
            onEmailChange={setEmailSubscribe}
            onSubmit={handleSubscribe}
          />
          <div id="contact">
            <ContactSection formData={formData} messageSent={messageSent} onFieldChange={handleFieldChange} onSubmit={handleSubmit} />
          </div>
          <Footer scrollTo={scrollTo} />
        </Suspense>
      ) : (
        <DeferredSectionsPlaceholder />
      )}
    </div>
  );
};

export default App;
