import { motion } from 'framer-motion';
import { Activity, Award, Droplets, Heart, Leaf, Phone, Shield, Sparkles, Wind } from 'lucide-react';
import { fadeInUp, staggerContainer } from './shared';

const ServicesSection = () => (
  <section className="relative py-28 md:py-36">
    <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-deep-950/30 to-slate-950" />
    <div className="relative mx-auto max-w-7xl px-4">
      <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-20 text-center">
        <span className="mb-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-aqua-400">
          <span className="h-px w-8 bg-aqua-400/50" />
          OUR SERVICES
          <span className="h-px w-8 bg-aqua-400/50" />
        </span>
        <h2 className="mb-6 text-4xl font-bold md:text-6xl">
          <span className="bg-gradient-to-r from-white to-aqua-200 bg-clip-text text-transparent">Premium Aquatic Solutions</span>
        </h2>
        <p className="mx-auto max-w-2xl text-xl text-slate-400">Pools and Spas with no nonsense delivery and expert support — your trusted Aqua Mechanics.</p>
      </motion.div>

      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-20 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: <Activity className="h-8 w-8" />,
            title: 'Swimming Training',
            desc: 'Professional swimming programs for all ages with certified instructors and state-of-the-art facilities.',
            img: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&q=80&w=500&h=350',
            color: 'from-aqua-500 to-cyan-400'
          },
          {
            icon: <Leaf className="h-8 w-8" />,
            title: 'Spa Treatments',
            desc: 'Luxurious spa treatments and massage therapies designed for ultimate relaxation and rejuvenation.',
            img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=500&h=350',
            color: 'from-ocean-500 to-blue-400'
          },
          {
            icon: <Wind className="h-8 w-8" />,
            title: 'Hydrotherapy',
            desc: 'Advanced hydrotherapy for recovery, pain relief, and overall wellness enhancement.',
            img: 'https://images.unsplash.com/photo-1515023115689-589c33041d3c?auto=format&fit=crop&q=80&w=500&h=350',
            color: 'from-deep-500 to-indigo-400'
          },
          {
            icon: <Heart className="h-8 w-8" />,
            title: 'Wellness Packages',
            desc: 'Custom wellness packages combining training, spa access, and nutritional guidance.',
            img: 'https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?auto=format&fit=crop&q=80&w=500&h=350',
            color: 'from-emerald-500 to-teal-400'
          }
        ].map(service => (
          <motion.div key={service.title} variants={fadeInUp} whileHover={{ y: -12, transition: { duration: 0.4 } }} className="group relative overflow-hidden rounded-3xl">
            <div className="absolute inset-0 rounded-3xl border-gradient opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative h-full overflow-hidden rounded-3xl border border-aqua-500/10 bg-slate-900/80 transition-all duration-500 group-hover:border-aqua-500/30">
              <div className="relative h-52 overflow-hidden">
                <img src={service.img} alt={service.title} className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-115" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
                <div className={`absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${service.color} shadow-lg`}>
                  {service.icon}
                </div>
              </div>
              <div className="p-6">
                <h3 className="mb-3 text-xl font-bold text-white transition-colors group-hover:text-aqua-300">{service.title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{service.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-20 grid gap-8 md:grid-cols-3">
        {[
          {
            icon: <Droplets className="h-12 w-12" />,
            title: 'Pool Management',
            desc: 'Complete pool management with EPA approved water testing. Free expert advice and maintenance services for hassle-free ownership.',
            highlight: 'FREE ADVICE'
          },
          {
            icon: <Shield className="h-12 w-12" />,
            title: 'Cover Repair Service',
            desc: 'Professional repair and replacement for damaged pool covers. Keep your pool safe, clean, and protected year-round.',
            highlight: 'EXPERT REPAIR'
          },
          {
            icon: <Award className="h-12 w-12" />,
            title: 'FLUIDRA Products',
            desc: 'All FLUIDRA branded products backed with a full two year manufacturer warranty. Registered Jandy ServicePro partners.',
            highlight: '2 YEAR WARRANTY'
          }
        ].map(service => (
          <motion.div key={service.title} variants={fadeInUp} whileHover={{ y: -8 }} className="group relative">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-aqua-500/10 to-ocean-500/10 opacity-0 blur-xl transition-all duration-500 group-hover:opacity-100 group-hover:blur-2xl" />
            <div className="relative rounded-3xl border border-aqua-500/10 bg-slate-900/60 p-8 transition-all duration-500 hover:border-aqua-500/30">
              <div className="mb-6 flex items-start justify-between">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-aqua-500/20 bg-gradient-to-br from-aqua-500/20 to-ocean-500/20 text-aqua-400 transition-transform duration-500 group-hover:scale-110">
                  {service.icon}
                </div>
                <span className="rounded-full bg-aqua-500/10 px-3 py-1 text-xs font-bold text-aqua-400">{service.highlight}</span>
              </div>
              <h3 className="mb-4 text-2xl font-bold text-white">{service.title}</h3>
              <p className="leading-relaxed text-slate-400">{service.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="relative overflow-hidden rounded-3xl">
        <div className="absolute inset-0 bg-gradient-to-r from-aqua-600 via-ocean-600 to-deep-600" />
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1572331165267-854da2b021b1?auto=format&fit=crop&q=80&w=1400&h=500" alt="Pool background" className="h-full w-full object-cover" />
        </div>
        <motion.div animate={{ x: ['0%', '50%', '0%'] }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} className="absolute inset-0 water-wave opacity-30" />
        <div className="relative flex flex-col items-center justify-between gap-8 p-12 md:flex-row md:p-16">
          <div className="text-center md:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-semibold">EXCLUSIVE OFFER</span>
            </div>
            <h3 className="mb-4 text-3xl font-bold md:text-4xl">FREE Pool Management Advice</h3>
            <p className="text-lg text-aqua-100">Giving you options on how to maintain your pool — no nonsense, expert guidance.</p>
          </div>
          <a href="tel:5162952447" className="group flex flex-shrink-0 items-center gap-3 rounded-full bg-white px-10 py-5 text-lg font-bold text-deep-700 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
            <Phone className="h-5 w-5 group-hover:animate-bounce" />
            Call (516) 295-2447
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default ServicesSection;
