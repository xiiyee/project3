import type { FormEventHandler } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { fadeInUp } from './shared';

interface SubscribeSectionProps {
  emailSubscribe: string;
  subscribed: boolean;
  onEmailChange: (value: string) => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
}

const SubscribeSection = ({ emailSubscribe, subscribed, onEmailChange, onSubmit }: SubscribeSectionProps) => (
  <section className="relative py-20">
    <div className="absolute inset-0 bg-gradient-to-b from-slate-950 to-ocean-950/20" />
    <div className="relative mx-auto max-w-3xl px-4">
      <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="relative overflow-hidden rounded-3xl">
        <div className="absolute inset-0 rounded-3xl border-gradient" />
        <div className="relative rounded-3xl border border-aqua-500/15 bg-slate-900/80 p-12 text-center backdrop-blur-xl">
          <div className="floating-element mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-aqua-500/20 bg-gradient-to-br from-aqua-500/20 to-ocean-500/20">
            <Sparkles className="h-8 w-8 text-aqua-400" />
          </div>
          <h3 className="mb-4 bg-gradient-to-r from-white to-aqua-200 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">Stay Connected</h3>
          <p className="mb-10 text-lg text-slate-400">Sign up to hear from us about the latest pool care tips, wellness offers, and exclusive deals.</p>
          <form onSubmit={onSubmit} className="mx-auto flex max-w-lg flex-col gap-4 sm:flex-row">
            <input
              type="email"
              placeholder="Your Email Address"
              value={emailSubscribe}
              onChange={event => onEmailChange(event.target.value)}
              required
              className="flex-1 rounded-full border border-aqua-500/20 bg-slate-800/50 px-6 py-4 text-white placeholder-slate-500 transition-all duration-300 focus:border-aqua-400 focus:shadow-lg focus:shadow-aqua-500/10 focus:outline-none"
            />
            <button type="submit" className="group rounded-full bg-gradient-to-r from-aqua-500 to-ocean-600 px-8 py-4 font-bold transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-aqua-500/30">
              {subscribed ? (
                <span className="flex items-center gap-2">
                  <Check className="h-5 w-5" />
                  Subscribed!
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Sign Up
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              )}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  </section>
);

export default SubscribeSection;
