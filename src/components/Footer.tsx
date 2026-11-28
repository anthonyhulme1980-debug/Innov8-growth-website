import { Phone, Globe, MapPin, Zap } from 'lucide-react';

const serviceLinks = [
  { label: 'Free 1-Page Website Build', href: '#audit' },
  { label: 'Google Maps & Local Search', href: '#services' },
  { label: 'Google Business Profile Setup', href: '#services' },
  { label: 'Local Google & Facebook Ads', href: '#services' },
  { label: '24/7 Missed-Call Text Replies', href: '#ai-automation' },
  { label: 'Automatic 5-Star Google Reviews', href: '#services' },
];

const areaLinks = [
  'Liverpool',
  'Prescot',
  'St Helens',
  'Wirral',
  'Southport',
  'Bootle',
  'Wider Merseyside',
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/10 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#top" className="flex items-center gap-2.5" aria-label="Innov8 Growth home">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-500 text-white">
                <Zap className="h-5 w-5" strokeWidth={2.5} />
              </span>
              <span className="font-bold text-lg text-white">
                Innov8 <span className="text-teal-400">Growth</span>
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Free starter websites and practical Google growth for local businesses across
              Liverpool and Merseyside. Straight talking, no tie-ins, no fluff.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">How I Help</h3>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-teal-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Areas Served
            </h3>
            <ul className="mt-4 space-y-2.5">
              {areaLinks.map((area) => (
                <li key={area} className="flex items-center gap-2 text-sm text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-teal-500 shrink-0" />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Get In Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 text-teal-500 shrink-0" />
                <span>Serving Liverpool &amp; Merseyside</span>
              </li>
              <li>
                <a
                  href="tel:07572494942"
                  className="flex items-center gap-2.5 font-semibold text-white transition-colors hover:text-teal-400"
                >
                  <Phone className="h-4 w-4 text-teal-500 shrink-0" />
                  Tel: 07572 494942
                </a>
              </li>
              <li>
                <a
                  href="https://www.innov8growth.co.uk"
                  className="flex items-center gap-2.5 transition-colors hover:text-teal-400"
                >
                  <Globe className="h-4 w-4 text-teal-500 shrink-0" />
                  www.innov8growth.co.uk
                </a>
              </li>
            </ul>
            <a
              href="#audit"
              className="mt-6 inline-flex items-center rounded-lg bg-teal-500 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-teal-600"
            >
              Claim 1 of 3 Free Spots
            </a>
          </div>
        </div>

<div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Innov8 Growth. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            Built by{' '}
            <a
              href="https://www.innov8growth.co.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-teal-400"
            >
              Innov8 Growth
            </a>{' '}
            · Liverpool &amp; Merseyside
          </p>
        </div>
      </div>
    </footer>
  );          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Innov8 Growth. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            Websites &amp; Local Google Growth — Liverpool &amp; Merseyside
          </p>
        </div>
      </div>
    </footer>
  );
}
