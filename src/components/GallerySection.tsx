import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { fadeInUp, galleryImages, scaleIn, staggerContainer } from './shared';

const GallerySection = () => (
  <section className="relative py-28 md:py-36">
    <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-aqua-950/20 to-slate-950" />
    <div className="relative mx-auto max-w-7xl px-4">
      <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-20 text-center">
        <span className="mb-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-aqua-400">
          <span className="h-px w-8 bg-aqua-400/50" />
          GALLERY
          <span className="h-px w-8 bg-aqua-400/50" />
        </span>
        <h2 className="mb-6 text-4xl font-bold md:text-6xl">
          <span className="bg-gradient-to-r from-white to-aqua-200 bg-clip-text text-transparent">Photo Gallery</span>
        </h2>
        <p className="mx-auto max-w-xl text-xl text-slate-400">Explore our stunning pool installations, training facilities, and serene spa environments.</p>
      </motion.div>

      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-2 gap-5 md:grid-cols-4">
        {galleryImages.map((image, index) => (
          <motion.div
            key={image}
            variants={scaleIn}
            whileHover={{ scale: 1.05, zIndex: 10 }}
            className={`group relative cursor-pointer overflow-hidden rounded-2xl ${index === 0 || index === 5 ? 'md:col-span-2 md:row-span-2' : ''}`}
          >
            <img src={image} alt={`Gallery ${index + 1}`} className="min-h-56 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent p-6 opacity-0 transition-all duration-500 group-hover:opacity-100">
              <motion.div initial={{ y: 20, opacity: 0 }} whileHover={{ y: 0, opacity: 1 }} className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-aqua-500">
                  <Sparkles className="h-5 w-5" />
                </div>
                <span className="font-semibold text-aqua-300">View Project</span>
              </motion.div>
            </div>
            <div className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-aqua-400/0 transition-all duration-500 group-hover:border-aqua-400/30" />
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default GallerySection;
