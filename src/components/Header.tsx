import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'AI Automation', href: '#ai-automation' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQs', href: '#faqs' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Innov8 Growth Brand Mark */}
          <a href="#top" className="group flex items-center gap-3 shrink-0">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-emerald-600 text-slate-950 font-black text-lg shadow-lg shadow-teal-500/20 transition-transform group-hover:scale-105">
              i8
            </span>
            <div className="leading-tight">
              <span className="block text-base sm:text-lg font-bold tracking-tight text-white">
                Innov8 <span className="text-teal-400">Growth</span>
              </span>
              <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Liverpool &amp; Merseyside
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-300 transition-colors hover:text-teal-400"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <a
              href="tel:07572494942"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-teal-500/50 hover:text-white"
            >
              <Phone className="h-4 w-4 text-teal-400" />
              <span>07572 494942</span>
            </a>
            <a
              href="#audit"
              className="inline-flex items-center justify-center rounded-lg bg-teal-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-md shadow-teal-500/20 transition-all hover:bg-teal-400"
            >
              Claim 1 of 3 Spots
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900 p-2.5 text-slate-200 hover:border-teal-500/50 hover:text-white"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-800 py-4 space-y-3">
            <div className="flex flex-col space-y-2">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-900 hover:text-teal-400"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="pt-2 flex flex-col sm:flex-row gap-2.5 px-3">
              <a
                href="tel:07572494942"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-white"
              >
                <Phone className="h-4 w-4 text-teal-400" />
                Call 07572 494942
              </a>
              <a
                href="#audit"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-lg bg-teal-500 px-4 py-2.5 text-sm font-semibold text-slate-950"
              >
                Claim 1 of 3 Free Spots
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}