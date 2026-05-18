import React, { useState, useEffect } from 'react';
import { motion, type Variants } from 'framer-motion';
import { Clock, Tag, X } from 'lucide-react';

interface NewsItem {
  id: number;
  title: string;
  summary: string;
  date: string;
  category: 'Maintenance' | 'Training' | 'Wellness';
  image: string;
}

interface MockRSSData {
  items: NewsItem[];
  feedTitle: string;
}

const mockRSSData: MockRSSData = {
  feedTitle: 'Pool Care Tips & News',
  items: [
    {
      id: 1,
      title: 'Essential Pool Maintenance Checklist for Summer',
      summary: 'Keep your pool crystal clear all season long with our comprehensive maintenance guide covering water chemistry, filter cleaning, and equipment inspection.',
      date: '2026-05-15',
      category: 'Maintenance',
      image: ''
    },
    {
      id: 2,
      title: 'New Advanced Swimming Techniques for Better Performance',
      summary: 'Learn the latest competitive swimming strokes and breathing techniques to improve your speed and endurance in the water.',
      date: '2026-05-12',
      category: 'Training',
      image: ''
    },
    {
      id: 3,
      title: 'Aquatic Therapy Benefits for Joint Health',
      summary: 'Discover how low-impact water exercises can relieve joint pain, improve flexibility, and accelerate recovery for athletes and seniors alike.',
      date: '2026-05-10',
      category: 'Wellness',
      image: ''
    },
    {
      id: 4,
      title: 'How to Balance Pool Chemicals Safely',
      summary: 'A complete guide to testing and balancing your pool water pH, chlorine, and alkalinity levels for optimal swimming conditions.',
      date: '2026-05-08',
      category: 'Maintenance',
      image: ''
    },
    {
      id: 5,
      title: 'Competitive Swimming Training Camp Announced',
      summary: 'Join our intensive summer training program designed for competitive swimmers looking to improve their technique and personal records.',
      date: '2026-05-05',
      category: 'Training',
      image: ''
    },
    {
      id: 6,
      title: 'Hydrotherapy: The Healing Power of Water',
      summary: 'Explore the science behind hydrotherapy and how regular spa sessions can reduce stress, improve circulation, and promote overall wellness.',
      date: '2026-05-03',
      category: 'Wellness',
      image: ''
    }
  ]
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
};

const categoryColors: Record<string, string> = {
  Maintenance: 'bg-aqua-500/20 text-aqua-300 border-aqua-400/30',
  Training: 'bg-ocean-500/20 text-ocean-300 border-ocean-400/30',
  Wellness: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/30'
};

const categoryFilterColors: Record<string, string> = {
  Maintenance: 'bg-aqua-500/20 text-aqua-300 hover:bg-aqua-500/40',
  Training: 'bg-ocean-500/20 text-ocean-300 hover:bg-ocean-500/40',
  Wellness: 'bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/40'
};

const NewsCard: React.FC<{ item: NewsItem; index: number }> = ({ item, index }) => (
  <motion.article
    variants={fadeInUp}
    className="group relative glass-card rounded-3xl overflow-hidden border border-aqua-500/10 hover:border-aqua-400/30 transition-all duration-500 hover:shadow-xl hover:shadow-aqua-500/10"
  >
    <div className="relative h-48 bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-aqua-500/10 via-ocean-500/10 to-cyan-500/10" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-aqua-400/20 to-ocean-500/20 border border-aqua-400/20 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-aqua-400 to-ocean-500" />
        </div>
      </div>
      <div className="absolute top-4 left-4">
        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${categoryColors[item.category]}`}>
          <Tag className="w-3 h-3" />
          {item.category}
        </span>
      </div>
    </div>

    <div className="p-6">
      <div className="flex items-center gap-2 text-slate-400 text-sm mb-3">
        <Clock className="w-4 h-4" />
        <time dateTime={item.date}>
          {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </time>
      </div>

      <h3 className="text-lg font-bold text-white mb-3 leading-snug group-hover:text-aqua-300 transition-colors duration-300">
        {item.title}
      </h3>

      <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
        {item.summary}
      </p>
    </div>

    <motion.div
      className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-aqua-400 via-ocean-500 to-aqua-400 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
    />
  </motion.article>
);

const NewsFeed: React.FC = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 800));
      setNews(mockRSSData.items);
      setLoading(false);
    };
    fetchNews();
  }, []);

  const categories = ['Maintenance', 'Training', 'Wellness'];

  const filteredNews = selectedCategory
    ? news.filter(item => item.category === selectedCategory)
    : news;

  return (
    <section id="news" className="relative py-28 md:py-36">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-ocean-950/10 to-slate-950" />
      <div className="relative max-w-7xl mx-auto px-4">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <motion.div variants={fadeInUp} className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-aqua-400/50" />
            <span className="text-aqua-400 text-sm font-bold tracking-widest uppercase">
              RSS Feed
            </span>
            <span className="w-8 h-px bg-aqua-400/50" />
          </motion.div>

          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-white to-aqua-200 bg-clip-text text-transparent">
              Pool Care Tips
            </span>
            <span className="bg-gradient-to-r from-aqua-400 via-ocean-400 to-aqua-400 bg-clip-text text-transparent"> & News</span>
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            Stay updated with the latest pool maintenance tips, training techniques, and wellness insights from our experts.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap items-center justify-center gap-3 mt-8"
          >
            <button
              onClick={() => setSelectedCategory(null)}
              className={`relative px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                selectedCategory === null
                  ? 'bg-gradient-to-r from-aqua-500 to-ocean-600 text-white shadow-lg shadow-aqua-500/30'
                  : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50 border border-aqua-500/10'
              }`}
            >
              All Topics
            </button>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`relative px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-aqua-500 to-ocean-600 text-white shadow-lg shadow-aqua-500/30'
                    : `${categoryFilterColors[category]} border border-current`
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </motion.div>

        {loading ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-wrap justify-center gap-8"
          >
            {[1, 2, 3].map(i => (
              <div
                key={i}
                className="w-full md:w-80 lg:w-96 glass-card rounded-3xl overflow-hidden animate-pulse"
              >
                <div className="h-48 bg-slate-800" />
                <div className="p-6 space-y-4">
                  <div className="h-4 bg-slate-700 rounded w-1/3" />
                  <div className="h-6 bg-slate-700 rounded w-3/4" />
                  <div className="h-20 bg-slate-700 rounded" />
                </div>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredNews.map((item, index) => (
              <NewsCard key={item.id} item={item} index={index} />
            ))}
          </motion.div>
        )}

        {filteredNews.length === 0 && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-slate-800/50 border border-aqua-500/10 mb-4">
              <X className="w-8 h-8 text-slate-500" />
            </div>
            <p className="text-slate-400 text-lg">No articles found in this category.</p>
            <button
              onClick={() => setSelectedCategory(null)}
              className="mt-4 text-aqua-400 hover:text-aqua-300 font-semibold transition-colors"
            >
              View all topics
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default NewsFeed;