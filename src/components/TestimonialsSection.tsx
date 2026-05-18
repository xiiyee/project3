import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { fadeInUp, staggerContainer } from './shared';

const testimonials = [
  {
    name: 'Robert M.',
    location: 'Atlantic Beach, NY',
    text: "Sparkling Waters has been maintaining our pool for over 15 years. Their service is always prompt, professional, and reliable. The swimming training programs have transformed how our family enjoys the pool! Wouldn't trust anyone else!",
    rating: 5,
    avatar: 'R'
  },
  {
    name: 'Jennifer L.',
    location: 'Long Beach, NY',
    text: 'The spa treatments and hydrotherapy sessions are absolutely divine. The team replaced our pool cover and it looks fantastic. They use only top-quality products and their customer service is exceptional. Highly recommended!',
    rating: 5,
    avatar: 'J'
  },
  {
    name: 'David S.',
    location: 'Oceanside, NY',
    text: 'As a Jandy ServicePro partner, they really know their stuff. My kids love their swimming lessons and the wellness packages offer incredible value. The two-year warranty on FLUIDRA products gives us great peace of mind. Outstanding service!',
    rating: 5,
    avatar: 'D'
  }
] as const;

const TestimonialsSection = () => (
  <section className="relative py-28 md:py-36">
    <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-deep-950/30 to-slate-950" />
    <div className="relative mx-auto max-w-7xl px-4">
      <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-20 text-center">
        <span className="mb-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-aqua-400">
          <span className="h-px w-8 bg-aqua-400/50" />
          TESTIMONIALS
          <span className="h-px w-8 bg-aqua-400/50" />
        </span>
        <h2 className="mb-6 text-4xl font-bold md:text-6xl">
          <span className="bg-gradient-to-r from-white to-aqua-200 bg-clip-text text-transparent">What Our Clients Say</span>
        </h2>
      </motion.div>

      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid gap-8 md:grid-cols-3">
        {testimonials.map(testimonial => (
          <motion.div key={testimonial.name} variants={fadeInUp} whileHover={{ y: -10 }} className="group relative">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-aqua-500/5 to-ocean-500/5 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative h-full rounded-3xl border border-aqua-500/10 bg-slate-900/60 p-8 transition-all duration-500 hover:border-aqua-500/25">
              <div className="mb-6 flex gap-1">
                {Array.from({ length: testimonial.rating }, (_, index) => (
                  <Star key={`${testimonial.name}-${index}`} className="h-5 w-5 fill-aqua-400 text-aqua-400" />
                ))}
              </div>
              <p className="mb-8 text-lg italic leading-relaxed text-slate-300">&quot;{testimonial.text}&quot;</p>
              <div className="flex items-center gap-4 border-t border-aqua-500/10 pt-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-aqua-400 to-ocean-500 text-xl font-bold shadow-lg shadow-aqua-500/20">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="text-lg font-bold text-white">{testimonial.name}</div>
                  <div className="text-sm text-slate-400">{testimonial.location}</div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default TestimonialsSection;
