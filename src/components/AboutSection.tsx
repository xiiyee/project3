import { motion } from 'framer-motion';
import { Award, Check, Droplets } from 'lucide-react';
import { fadeInUp, scaleIn, staggerContainer } from './shared';

const AboutSection = () => (
  <section className="relative py-28 md:py-36">
    <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-ocean-950/20 to-slate-950" />
    <div className="relative mx-auto max-w-7xl px-4">
      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} className="grid items-center gap-20 lg:grid-cols-2">
        <motion.div variants={fadeInUp}>
          <span className="mb-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-aqua-400">
            <span className="h-px w-8 bg-aqua-400/50" />
            ABOUT US
            <span className="h-px w-8 bg-aqua-400/50" />
          </span>
          <h2 className="mb-8 text-4xl font-bold leading-tight md:text-6xl">
            <span className="bg-gradient-to-r from-white to-aqua-200 bg-clip-text text-transparent">Four Decades of</span>
            <br />
            <span className="bg-gradient-to-r from-aqua-400 via-ocean-400 to-aqua-400 bg-clip-text text-transparent">Aquatic Excellence</span>
          </h2>

          <div className="mb-10 space-y-6 text-lg leading-relaxed text-slate-300">
            <p className="first-letter:float-left first-letter:mr-3 first-letter:text-4xl first-letter:font-bold first-letter:text-aqua-400">
              Since 1984, Sparkling Waters has proudly managed pools by providing <span className="font-bold text-aqua-400">Prompt, Reliable and Courteous</span> pool service. We offer EPA approved water testing equipment made in the USA.
            </p>
            <p>
              <span className="font-serif text-2xl italic text-aqua-400">"</span>
              Hassle free pool ownership with Personal Service — that&apos;s our promise to every client.
              Experience the pinnacle of aquatic wellness with our comprehensive swimming training and hydrotherapy spa treatments.
            </p>
          </div>

          <div className="space-y-4">
            {[
              'Repair & replacement service for damaged pool covers',
              'Highest quality name brand products for pools and spas',
              'Expert swimming training for all skill levels',
              'Premium hydrotherapy and spa treatments'
            ].map(item => (
              <motion.div
                key={item}
                variants={fadeInUp}
                whileHover={{ x: 8 }}
                className="group flex items-center gap-4 rounded-2xl border border-aqua-500/10 bg-slate-900/50 p-5 transition-all duration-500 hover:border-aqua-500/30"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-aqua-500/20 bg-gradient-to-br from-aqua-500/20 to-ocean-500/20 transition-transform group-hover:scale-110">
                  <Check className="h-5 w-5 text-aqua-400" />
                </div>
                <span className="text-slate-300 transition-colors group-hover:text-aqua-200">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={scaleIn} className="relative">
          <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-ocean-900/50">
            <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.7 }} className="overflow-hidden rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&q=80&w=900&h=1100"
                alt="Swimming Training & Spa"
                className="h-auto w-full object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30" />

            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="pointer-events-none absolute inset-0 rounded-3xl border-2 border-aqua-400/20"
            />
          </div>

          <motion.div initial={{ opacity: 0, x: -40, y: 20 }} whileInView={{ opacity: 1, x: -20, y: 40 }} viewport={{ once: true }} transition={{ delay: 0.4, type: 'spring' }} className="floating-element absolute -bottom-8 -left-8">
            <div className="rounded-3xl bg-gradient-to-br from-aqua-500 to-ocean-600 p-8 shadow-2xl shadow-aqua-500/30">
              <div className="mb-2 text-5xl font-black">40+</div>
              <div className="font-medium text-aqua-100">Years of Service</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40, y: -20 }} whileInView={{ opacity: 1, x: 40, y: -40 }} viewport={{ once: true }} transition={{ delay: 0.6, type: 'spring' }} className="floating-element-delayed absolute -right-8 -top-8">
            <div className="rounded-3xl border border-aqua-500/20 bg-slate-900 p-7 shadow-2xl backdrop-blur-xl">
              <Award className="mb-3 h-10 w-10 text-aqua-400" />
              <div className="font-bold">Jandy ServicePro</div>
              <div className="text-sm text-slate-400">Registered Partner</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.8, type: 'spring' }} className="absolute bottom-20 -right-4">
            <div className="rounded-full border-gradient">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-900">
                <Droplets className="h-8 w-8 text-aqua-400" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

export default AboutSection;
