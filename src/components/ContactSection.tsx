import type { FormEventHandler } from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, Droplets, MapPin, Moon, Phone, RefreshCw, Send, Sun } from 'lucide-react';
import { fadeInUp, staggerContainer, type ContactFormState } from './shared';

interface ContactSectionProps {
  formData: ContactFormState;
  messageSent: boolean;
  onFieldChange: (field: keyof ContactFormState, value: string) => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
}

const ContactSection = ({ formData, messageSent, onFieldChange, onSubmit }: ContactSectionProps) => (
  <section className="relative py-28 md:py-36">
    <div className="absolute inset-0 bg-gradient-to-b from-ocean-950/20 via-slate-950 to-slate-950" />
    <div className="relative mx-auto max-w-7xl px-4">
      <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-20 text-center">
        <span className="mb-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-aqua-400">
          <span className="h-px w-8 bg-aqua-400/50" />
          GET IN TOUCH
          <span className="h-px w-8 bg-aqua-400/50" />
        </span>
        <h2 className="mb-6 text-4xl font-bold md:text-6xl">
          <span className="bg-gradient-to-r from-white to-aqua-200 bg-clip-text text-transparent">Contact Us</span>
        </h2>
        <p className="mx-auto max-w-3xl text-xl text-slate-400">To get an estimate, please reach out to discuss how we can assist you with custom critical products, swimming training, spa services, and equipment.</p>
      </motion.div>

      <div className="grid gap-16 lg:grid-cols-5">
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-3">
          <div className="relative overflow-hidden rounded-3xl">
            <div className="absolute inset-0 rounded-3xl border-gradient" />
            <form onSubmit={onSubmit} className="relative space-y-6 rounded-3xl border border-aqua-500/10 bg-slate-900/60 p-10 md:p-12">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-3 block text-sm font-semibold text-slate-300">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={event => onFieldChange('name', event.target.value)}
                    className="w-full rounded-2xl border border-aqua-500/15 bg-slate-800/50 px-5 py-4 text-white placeholder-slate-500 transition-all duration-300 focus:border-aqua-400 focus:outline-none"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="mb-3 block text-sm font-semibold text-slate-300">Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={event => onFieldChange('email', event.target.value)}
                    required
                    className="w-full rounded-2xl border border-aqua-500/15 bg-slate-800/50 px-5 py-4 text-white placeholder-slate-500 transition-all duration-300 focus:border-aqua-400 focus:outline-none"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-3 block text-sm font-semibold text-slate-300">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={event => onFieldChange('phone', event.target.value)}
                    className="w-full rounded-2xl border border-aqua-500/15 bg-slate-800/50 px-5 py-4 text-white placeholder-slate-500 transition-all duration-300 focus:border-aqua-400 focus:outline-none"
                    placeholder="(555) 000-0000"
                  />
                </div>
                <div>
                  <label className="mb-3 block text-sm font-semibold text-slate-300">Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={event => onFieldChange('location', event.target.value)}
                    className="w-full rounded-2xl border border-aqua-500/15 bg-slate-800/50 px-5 py-4 text-white placeholder-slate-500 transition-all duration-300 focus:border-aqua-400 focus:outline-none"
                    placeholder="Street, City, Zip Code"
                  />
                </div>
              </div>
              <div>
                <label className="mb-3 block text-sm font-semibold text-slate-300">Message</label>
                <textarea
                  value={formData.message}
                  onChange={event => onFieldChange('message', event.target.value)}
                  rows={5}
                  className="w-full resize-none rounded-2xl border border-aqua-500/15 bg-slate-800/50 px-5 py-4 text-white placeholder-slate-500 transition-all duration-300 focus:border-aqua-400 focus:outline-none"
                  placeholder="Tell us about your pool, spa, or training needs..."
                />
              </div>
              <button type="submit" className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-aqua-500 to-ocean-600 py-5 text-lg font-bold transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-aqua-500/30">
                <span className="absolute inset-0 shimmer-bg animate-shimmer" />
                {messageSent ? (
                  <span className="relative z-10 flex items-center gap-2">
                    <Check className="h-6 w-6" />
                    Message Sent Successfully!
                  </span>
                ) : (
                  <span className="relative z-10 flex items-center gap-2">
                    <Send className="h-5 w-5" />
                    Send Message
                  </span>
                )}
              </button>
              <p className="text-center text-xs text-slate-500">This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.</p>
            </form>
          </div>
        </motion.div>

        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-6 lg:col-span-2">
          <motion.div variants={fadeInUp} className="rounded-3xl border border-aqua-500/20 bg-gradient-to-br from-aqua-500/10 to-ocean-600/10 p-8">
            <RefreshCw className="mb-4 h-8 w-8 animate-spin text-aqua-400" style={{ animationDuration: '8s' }} />
            <h4 className="mb-3 text-xl font-bold text-aqua-300">Your Pool Management Source</h4>
            <p className="leading-relaxed text-slate-400">We are registered Jandy ServicePro partners and as a benefit, we back all FLUIDRA branded products with a full two year manufacturer warranty.</p>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-6 rounded-3xl border border-aqua-500/10 bg-slate-900/60 p-8">
            <div className="group flex items-start gap-5">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl border border-aqua-500/20 bg-gradient-to-br from-aqua-500/20 to-ocean-500/20 transition-transform group-hover:scale-110">
                <MapPin className="h-6 w-6 text-aqua-400" />
              </div>
              <div>
                <div className="mb-1 text-lg font-bold text-white">Sparkling Waters USA CO., Inc.</div>
                <div className="text-slate-400">PO Box 245 Atlantic Beach NY 11509</div>
              </div>
            </div>

            <div className="group flex items-start gap-5">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl border border-aqua-500/20 bg-gradient-to-br from-aqua-500/20 to-ocean-500/20 transition-transform group-hover:scale-110">
                <Phone className="h-6 w-6 text-aqua-400" />
              </div>
              <div>
                <div className="mb-1 text-lg font-bold text-white">Phone</div>
                <a href="tel:5162952447" className="text-xl font-semibold text-aqua-400 transition-colors hover:text-aqua-300">(516) 295-2447</a>
              </div>
            </div>

            <div className="group flex items-start gap-5">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl border border-aqua-500/20 bg-gradient-to-br from-aqua-500/20 to-ocean-500/20 transition-transform group-hover:scale-110">
                <Clock className="h-6 w-6 text-aqua-400" />
              </div>
              <div>
                <div className="mb-2 text-lg font-bold text-white">Business Hours</div>
                <div className="space-y-1 text-slate-400">
                  <p className="flex items-center gap-2">
                    <Sun className="h-4 w-4 text-aqua-400/60" />
                    Monday - Friday: 9am - 5pm
                  </p>
                  <p className="flex items-center gap-2">
                    <Moon className="h-4 w-4 text-slate-500" />
                    Saturday: Closed
                  </p>
                  <p className="flex items-center gap-2">
                    <Sun className="h-4 w-4 text-aqua-400/60" />
                    Sunday: 9am - 1pm
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="rounded-3xl border border-aqua-500/20 bg-gradient-to-br from-aqua-500/10 to-ocean-600/10 p-8">
            <Droplets className="mb-4 h-10 w-10 text-aqua-400" />
            <h4 className="mb-2 text-lg font-bold text-white">No-Nonsense Delivery</h4>
            <p className="text-slate-400">Expert support and delivery of critical products and equipment directly to you.</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default ContactSection;
