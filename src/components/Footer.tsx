import { Waves } from 'lucide-react';
import { sections, type ScrollToSection } from './shared';

interface FooterProps {
  scrollTo: ScrollToSection;
}

const Footer = ({ scrollTo }: FooterProps) => (
  <footer className="relative border-t border-aqua-500/10">
    <div className="absolute inset-0 bg-slate-950" />
    <div className="relative mx-auto max-w-7xl px-4 py-16">
      <div className="mb-12 grid gap-12 md:grid-cols-3">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <Waves className="h-8 w-8 text-aqua-400" />
            <div>
              <h3 className="bg-gradient-to-r from-aqua-300 to-ocean-400 bg-clip-text text-lg font-bold text-transparent">Sparkling Waters</h3>
              <p className="text-xs text-aqua-500/60">USA, CO INC.</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            Since 1984, providing prompt, reliable, and courteous pool service. Your trusted pool management source.
            Swimming training, spa treatments, and hydrotherapy — the complete aquatic wellness solution.
          </p>
        </div>

        <div>
          <h4 className="mb-4 font-semibold text-white">Quick Links</h4>
          <div className="space-y-2">
            {sections.map(section => (
              <button key={section} onClick={() => scrollTo(section)} className="block text-sm capitalize text-slate-400 transition-colors hover:text-aqua-400">
                {section}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-semibold text-white">Contact Info</h4>
          <div className="space-y-3 text-sm text-slate-400">
            <p>PO Box 245 Atlantic Beach NY 11509</p>
            <p>
              <a href="tel:5162952447" className="text-aqua-400 hover:text-aqua-300">(516) 295-2447</a>
            </p>
            <p>Mon-Fri: 9am - 5pm</p>
            <p>Sunday: 9am - 1pm</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-4 border-t border-aqua-500/10 pt-8 md:flex-row">
        <p className="text-sm text-slate-500">© {new Date().getFullYear()} Sparkling Waters USA CO., Inc. All rights reserved.</p>
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
          <span>Registered Jandy ServicePro Partners</span>
          <span>•</span>
          <span>FLUIDRA Authorized Dealer</span>
          <span>•</span>
          <span>No-Nonsense Delivery & Expert Support</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
