import React, { useState, useEffect } from 'react';
import { motion, Variants } from 'framer-motion';
import { Calendar, Tag, ChevronRight, Image as ImageIcon } from 'lucide-react';

// Animation variants matching App.tsx
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
};

type NewsCategory = 'Maintenance' | 'Training' | 'Wellness' | 'All';

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  publishDate: string;
  category: NewsCategory;
  imageUrl?: string;
}

const mockNews: NewsItem[] = [
  {
    id: '1',
    title: '5 Essential Spring Pool Maintenance Tips',
    summary: 'Get your pool ready for the summer with these crucial spring maintenance steps. From balancing chemicals to checking equipment.',
    publishDate: '2026-05-10',
    category: 'Maintenance',
    imageUrl: 'https://images.unsplash.com/photo-1572331165267-854da2b021b1?auto=format&fit=crop&q=80&w=600&h=400'
  },
  {
    id: '2',
    title: 'Advanced Swimming Techniques for Triathletes',
    summary: 'Improve your stroke efficiency and endurance with our new advanced training program designed specifically for competitive triathletes.',
    publishDate: '2026-05-08',
    category: 'Training',
    imageUrl: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&q=80&w=600&h=400'
  },
  {
    id: '3',
    title: 'The Healing Power of Hydrotherapy',
    summary: 'Discover how regular spa sessions and hydrotherapy can reduce stress, alleviate muscle pain, and improve your overall well-being.',
    publishDate: '2026-05-05',
    category: 'Wellness',
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600&h=400'
  },
  {
    id: '4',
    title: 'Winterizing Your Pool: A Complete Guide',
    summary: 'Protect your investment during the colder months. Learn the exact steps to safely winterize your pool and prevent freeze damage.',
    publishDate: '2026-04-28',
    category: 'Maintenance',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600&h=400'
  },
  {
    id: '5',
    title: 'Breathing Exercises for Swimmers',
    summary: 'Master your breath control in the water. These out-of-water and in-water exercises will help you swim longer with less fatigue.',
    publishDate: '2026-04-20',
    category: 'Training',
    imageUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=600&h=400'
  },
  {
    id: '6',
    title: 'Creating a Backyard Oasis',
    summary: 'Transform your pool area into a relaxing retreat. Design tips, landscaping ideas, and lighting suggestions for the perfect ambiance.',
    publishDate: '2026-04-15',
    category: 'Wellness',
    imageUrl: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&q=80&w=600&h=400'
  }
];

const categories: NewsCategory[] = ['All', 'Maintenance', 'Training', 'Wellness'];

export const NewsFeed: React.FC = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<NewsCategory>('All');

  useEffect(() => {
    // Simulate RSS API fetch
    const fetchNews = () => {
      setLoading(true);
      setTimeout(() => {
        setNews(mockNews);
        setLoading(false);
      }, 800); // 800ms simulated delay
    };

    fetchNews();
  }, []);

  const filteredNews = activeCategory === 'All' 
    ? news 
    : news.filter(item => item.category === activeCategory);

  return (
    <section id="news" className="relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-aqua-950/10 to-slate-950" />
      <div className="relative max-w-7xl mx-auto px-4">
        
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 text-aqua-400 text-sm font-bold tracking-widest uppercase mb-6">
            <span className="w-8 h-px bg-aqua-400/50" />
            LATEST INSIGHTS
            <span className="w-8 h-px bg-aqua-400/50" />
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-aqua-200 bg-clip-text text-transparent">
              Pool Care Tips & News
            </span>
          </h2>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-12">
            Stay updated with expert advice, training techniques, and wellness inspiration for your aquatic lifestyle.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-aqua-500 text-white shadow-lg shadow-aqua-500/30'
                    : 'bg-slate-800/50 text-slate-300 hover:bg-slate-800 border border-slate-700 hover:border-aqua-500/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              className="w-12 h-12 rounded-full border-t-2 border-r-2 border-aqua-400"
            />
          </div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredNews.map((item) => (
              <motion.article
                key={item.id}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="group relative h-full"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-aqua-500/10 to-ocean-500/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative flex flex-col h-full bg-slate-900/60 backdrop-blur-md border border-aqua-500/10 rounded-3xl overflow-hidden hover:border-aqua-500/30 transition-all duration-500">
                  
                  {/* Thumbnail Placeholder */}
                  <div className="relative h-48 overflow-hidden bg-slate-800">
                    {item.imageUrl ? (
                      <img 
                        src={item.imageUrl} 
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-600">
                        <ImageIcon className="w-12 h-12 opacity-50" />
                      </div>
                    )}
                    <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full border border-aqua-500/20 flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-aqua-400" />
                      <span className="text-xs font-semibold text-aqua-100">{item.category}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-slate-400 text-xs mb-3">
                      <Calendar className="w-3.5 h-3.5" />
                      <time dateTime={item.publishDate}>
                        {new Date(item.publishDate).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </time>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-aqua-300 transition-colors duration-300 line-clamp-2">
                      {item.title}
                    </h3>
                    
                    <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3 flex-1">
                      {item.summary}
                    </p>
                    
                    <div className="mt-auto pt-4 border-t border-slate-800">
                      <button className="flex items-center gap-2 text-sm font-semibold text-aqua-400 group-hover:text-aqua-300 transition-colors">
                        Read Full Article
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                  
                </div>
              </motion.article>
            ))}
          </motion.div>
        )}
        
      </div>
    </section>
  );
};

export default NewsFeed;