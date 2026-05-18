import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { CalendarDays, Tag, Waves } from 'lucide-react';

type NewsCategory = 'Maintenance' | 'Training' | 'Wellness';

type NewsItem = {
  id: number;
  title: string;
  summary: string;
  publishedAt: string;
  category: NewsCategory;
};

const mockArticles: NewsItem[] = [
  {
    id: 1,
    title: '5 Water Chemistry Checks to Keep Your Pool Crystal Clear',
    summary: 'Build a weekly routine around pH balance, sanitizer levels, and filtration timing so your water stays swim-ready with fewer surprise issues.',
    publishedAt: '2026-05-12',
    category: 'Maintenance'
  },
  {
    id: 2,
    title: 'How Interval Swim Sessions Improve Endurance for Every Age',
    summary: 'Structured lap intervals help beginners and returning swimmers improve confidence, breathing rhythm, and long-session stamina in a measurable way.',
    publishedAt: '2026-05-10',
    category: 'Training'
  },
  {
    id: 3,
    title: 'Hydrotherapy Recovery Habits for Better Post-Workout Wellness',
    summary: 'A gentle mix of warm water movement, stretching, and controlled breathing can reduce soreness and make recovery routines easier to sustain.',
    publishedAt: '2026-05-08',
    category: 'Wellness'
  },
  {
    id: 4,
    title: 'Spring Opening Checklist for Filters, Pumps, and Pool Covers',
    summary: 'Before the first dive, inspect circulation equipment, refresh consumables, and confirm your cover storage plan to prevent early-season headaches.',
    publishedAt: '2026-05-06',
    category: 'Maintenance'
  },
  {
    id: 5,
    title: '3 Coaching Cues That Help New Swimmers Feel More Relaxed',
    summary: 'Simple corrections for body position, kick rhythm, and head alignment can dramatically improve comfort and reduce fatigue during lessons.',
    publishedAt: '2026-05-04',
    category: 'Training'
  },
  {
    id: 6,
    title: 'Why Aqua-Based Wellness Sessions Support Low-Impact Mobility',
    summary: 'Water-supported movement reduces joint strain while still allowing consistent conditioning, making it ideal for restorative weekly routines.',
    publishedAt: '2026-05-02',
    category: 'Wellness'
  }
];

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
};

const NewsFeed = () => {
  const [articles, setArticles] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<'All' | NewsCategory>('All');

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setArticles(mockArticles);
      setLoading(false);
    }, 900);

    return () => window.clearTimeout(timer);
  }, []);

  const categories = useMemo(() => ['All', ...new Set(mockArticles.map(article => article.category))] as Array<'All' | NewsCategory>, []);

  const filteredArticles = useMemo(() => {
    if (activeCategory === 'All') {
      return articles;
    }

    return articles.filter(article => article.category === activeCategory);
  }, [activeCategory, articles]);

  const dateFormatter = useMemo(() => new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }), []);

  return (
    <div className="relative max-w-7xl mx-auto px-4">
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-center mb-14 md:mb-16"
      >
        <span className="inline-flex items-center gap-2 text-aqua-400 text-sm font-bold tracking-widest uppercase mb-6">
          <span className="w-8 h-px bg-aqua-400/50" />
          POOL CARE RSS
          <span className="w-8 h-px bg-aqua-400/50" />
        </span>
        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          <span className="bg-gradient-to-r from-white via-aqua-100 to-ocean-200 bg-clip-text text-transparent text-shadow-glow">
            Pool Care Tips & News
          </span>
        </h2>
        <p className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
          Browse the latest updates on maintenance routines, swim training, and wellness ideas curated in a clean RSS-inspired feed.
        </p>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-col gap-6 mb-10"
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          {categories.map(category => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-3 text-sm font-semibold backdrop-blur-xl border transition-all duration-300 ${isActive
                  ? 'bg-gradient-to-r from-aqua-500 to-ocean-600 text-white border-aqua-300/40 shadow-lg shadow-aqua-500/20'
                  : 'bg-slate-900/60 text-slate-300 border-aqua-500/15 hover:border-aqua-400/40 hover:text-aqua-200 hover:bg-slate-900/80'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="text-center text-sm text-slate-500">
          {loading ? 'Syncing latest feed...' : `Showing ${filteredArticles.length} of ${articles.length} articles`}
        </div>
      </motion.div>

      {loading ? (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {[...Array(6)].map((_, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="rounded-3xl border border-aqua-500/10 bg-slate-900/50 backdrop-blur-2xl overflow-hidden"
            >
              <div className="h-48 bg-gradient-to-br from-aqua-500/10 via-ocean-500/10 to-slate-900 animate-pulse" />
              <div className="p-6 space-y-4">
                <div className="h-4 w-24 rounded-full bg-aqua-400/10 animate-pulse" />
                <div className="h-7 rounded-2xl bg-slate-800/80 animate-pulse" />
                <div className="h-7 w-4/5 rounded-2xl bg-slate-800/70 animate-pulse" />
                <div className="h-4 rounded-full bg-slate-800/60 animate-pulse" />
                <div className="h-4 w-11/12 rounded-full bg-slate-800/60 animate-pulse" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {filteredArticles.map(article => (
              <motion.article
                key={article.id}
                variants={fadeInUp}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-aqua-500/10 via-transparent to-ocean-500/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative h-full overflow-hidden rounded-3xl border border-aqua-500/15 bg-slate-900/60 backdrop-blur-2xl">
                  <div className="relative flex h-48 items-center justify-center overflow-hidden border-b border-aqua-500/10 bg-gradient-to-br from-aqua-500/15 via-ocean-500/10 to-slate-950">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(165,243,252,0.18),transparent_55%)]" />
                    <div className="absolute -top-12 right-0 h-32 w-32 rounded-full bg-aqua-400/10 blur-3xl" />
                    <div className="absolute -bottom-10 left-4 h-24 w-24 rounded-full bg-ocean-500/10 blur-3xl" />
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-aqua-400/20 bg-slate-950/40 text-aqua-300 shadow-lg shadow-aqua-500/10">
                      <Waves className="h-10 w-10" />
                    </div>
                    <div className="absolute left-5 top-5 rounded-full border border-aqua-400/20 bg-slate-950/70 px-3 py-1 text-xs font-semibold text-aqua-200 backdrop-blur-md">
                      RSS Preview
                    </div>
                  </div>

                  <div className="flex h-[calc(100%-12rem)] flex-col p-6">
                    <div className="mb-4 flex items-center justify-between gap-3 text-xs text-slate-400">
                      <button
                        type="button"
                        onClick={() => setActiveCategory(article.category)}
                        className="inline-flex items-center gap-2 rounded-full border border-aqua-400/20 bg-aqua-500/10 px-3 py-1.5 font-semibold text-aqua-200 transition-colors hover:border-aqua-300/40 hover:text-white"
                      >
                        <Tag className="h-3.5 w-3.5" />
                        {article.category}
                      </button>
                      <span className="inline-flex items-center gap-2 whitespace-nowrap">
                        <CalendarDays className="h-3.5 w-3.5 text-aqua-300" />
                        {dateFormatter.format(new Date(article.publishedAt))}
                      </span>
                    </div>

                    <h3 className="mb-4 text-2xl font-bold leading-tight text-white transition-colors duration-300 group-hover:text-aqua-100">
                      {article.title}
                    </h3>
                    <p className="mb-6 flex-1 leading-relaxed text-slate-300">
                      {article.summary}
                    </p>

                    <div className="flex items-center justify-between border-t border-aqua-500/10 pt-5 text-sm">
                      <span className="text-slate-500">Feed item #{article.id.toString().padStart(2, '0')}</span>
                      <span className="bg-gradient-to-r from-aqua-300 to-ocean-300 bg-clip-text font-semibold text-transparent">
                        Read insight
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
};

export default NewsFeed;
