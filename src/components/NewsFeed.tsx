import React, { useState, useEffect } from 'react';
import { motion, type Variants } from 'framer-motion';
import { Calendar, Tag, Newspaper, ArrowRight } from 'lucide-react';

type NewsCategory = 'Maintenance' | 'Training' | 'Wellness';

interface NewsItem {
  id: number;
  title: string;
  summary: string;
  date: string;
  category: NewsCategory;
  thumbnail: string;
}

const mockNews: NewsItem[] = [
  {
    id: 1,
    title: 'Essential Pool Maintenance Tips for Summer',
    summary: 'Keep your pool crystal clear with these proven maintenance techniques. Learn about proper chemical balance, filter cleaning, and regular inspections.',
    date: '2024-05-15',
    category: 'Maintenance',
    thumbnail: 'https://images.unsplash.com/photo-1572331165267-854da2b021b1?auto=format&fit=crop&q=80&w=800&h=600'
  },
  {
    id: 2,
    title: 'Advanced Swimming Training Programs',
    summary: 'Our certified instructors introduce new training methodologies to improve your swimming technique, endurance, and overall aquatic fitness.',
    date: '2024-05-12',
    category: 'Training',
    thumbnail: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&q=80&w=800&h=600'
  },
  {
    id: 3,
    title: 'The Benefits of Hydrotherapy for Wellness',
    summary: 'Discover how hydrotherapy can enhance your physical and mental wellbeing. Our spa treatments combine relaxation with therapeutic benefits.',
    date: '2024-05-10',
    category: 'Wellness',
    thumbnail: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800&h=600'
  },
  {
    id: 4,
    title: 'How to Choose the Right Pool Cover',
    summary: 'Protect your investment with the perfect pool cover. We compare different materials, installation options, and maintenance requirements.',
    date: '2024-05-08',
    category: 'Maintenance',
    thumbnail: 'https://images.unsplash.com/photo-1515023115689-589c33041d3c?auto=format&fit=crop&q=80&w=800&h=600'
  },
  {
    id: 5,
    title: 'Kids Swimming Lessons: Building Confidence',
    summary: 'Our fun and safe swimming lessons help children develop water confidence and essential swimming skills from an early age.',
    date: '2024-05-05',
    category: 'Training',
    thumbnail: 'https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?auto=format&fit=crop&q=80&w=800&h=600'
  },
  {
    id: 6,
    title: 'Creating Your Perfect Spa Routine',
    summary: 'Learn how to maximize your spa experience with our expert tips on water maintenance, relaxation techniques, and wellness practices.',
    date: '2024-05-03',
    category: 'Wellness',
    thumbnail: 'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&q=80&w=800&h=600'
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

const NewsFeed: React.FC = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory | 'All'>('All');

  useEffect(() => {
    const fetchNews = () => {
      setLoading(true);
      setTimeout(() => {
        setNews(mockNews);
        setLoading(false);
      }, 800);
    };

    fetchNews();
  }, []);

  const filteredNews = selectedCategory === 'All'
    ? news
    : news.filter(item => item.category === selectedCategory);

  const categories: (NewsCategory | 'All')[] = ['All', 'Maintenance', 'Training', 'Wellness'];

  const getCategoryColor = (category: NewsCategory) => {
    switch (category) {
      case 'Maintenance':
        return 'from-cyan-500 to-cyan-400';
      case 'Training':
        return 'from-aqua-500 to-ocean-400';
      case 'Wellness':
        return 'from-emerald-500 to-teal-400';
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  return (
    <section id="news" className="relative py-28 md:py-36">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-aqua-950/20 to-slate-950" />
      <div className="relative max-w-7xl mx-auto px-4">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 text-aqua-400 text-sm font-bold tracking-widest uppercase mb-6">
            <span className="w-8 h-px bg-aqua-400/50" />
            NEWS & TIPS
            <span className="w-8 h-px bg-aqua-400/50" />
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-aqua-200 bg-clip-text text-transparent">
              Pool Care Tips & News
            </span>
          </h2>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-12">
            Stay informed with our latest articles, tips, and news about pool care, swimming training, and wellness.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-aqua-500 to-ocean-600 text-white shadow-lg shadow-aqua-500/30'
                    : 'bg-slate-900/60 border border-aqua-500/20 text-slate-400 hover:border-aqua-500/40 hover:text-aqua-300'
                }`}
              >
                {category === 'All' ? (
                  <span className="flex items-center gap-2">
                    <Newspaper className="w-4 h-4" />
                    All News
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Tag className="w-4 h-4" />
                    {category}
                  </span>
                )}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* News Grid */}
        {loading ? (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="bg-slate-900/60 border border-aqua-500/10 rounded-3xl overflow-hidden"
              >
                <div className="h-52 bg-slate-800/50 animate-pulse" />
                <div className="p-6 space-y-4">
                  <div className="h-4 w-24 bg-slate-800/50 rounded-full animate-pulse" />
                  <div className="h-6 w-full bg-slate-800/50 rounded-lg animate-pulse" />
                  <div className="h-4 w-full bg-slate-800/50 rounded animate-pulse" />
                  <div className="h-4 w-3/4 bg-slate-800/50 rounded animate-pulse" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredNews.map((item) => (
              <motion.div
                key={item.id}
                variants={fadeInUp}
                whileHover={{ y: -12, transition: { duration: 0.4 } }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-aqua-500/5 to-ocean-500/5 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative bg-slate-900/60 border border-aqua-500/10 rounded-3xl h-full overflow-hidden group-hover:border-aqua-500/30 transition-all duration-500">
                  {/* Thumbnail */}
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-gradient-to-br ${getCategoryColor(item.category)} shadow-lg`}>
                        <Tag className="w-3 h-3" />
                        {item.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
                      <Calendar className="w-4 h-4 text-aqua-400" />
                      {formatDate(item.date)}
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3 text-white group-hover:text-aqua-300 transition-colors">
                      {item.title}
                    </h3>
                    
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                      {item.summary}
                    </p>

                    <button className="flex items-center gap-2 text-aqua-400 font-semibold text-sm group-hover:text-aqua-300 transition-colors">
                      Read More
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Empty State */}
        {!loading && filteredNews.length === 0 && (
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-aqua-500/20 to-ocean-500/20 border border-aqua-500/20 flex items-center justify-center mx-auto mb-6">
              <Newspaper className="w-10 h-10 text-aqua-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">No News Found</h3>
            <p className="text-slate-400">Try selecting a different category to see more content.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default NewsFeed;
