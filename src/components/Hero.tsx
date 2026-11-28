import { Phone, ArrowRight, MapPin, CheckCircle2, Globe, Star, Bot } from 'lucide-react';

const heroPoints = [
  '2 builds completed · 3 portfolio spots left',
  'You own your site & domain',
  'No tie-in contracts',
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-slate-950 pt-14 pb-20 lg:pt-20 lg:pb-28"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(60% 80% at 75% 20%, rgba(20,184,166,0.18) 0%, transparent 60%), radial-gradient(45% 60% at 15% 85%, rgba(20,184,166,0.1) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Brand & Offer */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-1.5 text-sm font-medium text-teal-300">
              <MapPin className="h-3.5 w-3.5" />
              Innov8 Growth · Liverpool &amp; Merseyside
            </span>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
              Websites &amp; AI Growth Built for{' '}
              <span className="text-teal-400">Merseyside Businesses</span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-slate-300 max-w-2xl">
              I&apos;ve already built <strong className="text-white">2 websites</strong> and have{' '}
              <strong className="text-white">3 portfolio spots left</strong> at a £0 build fee
              before moving to paid rates. I fund the build hours and software myself upfront—you
              own your site and domain, with zero tie-ins, and joined-up Google and AI tools
              ready whenever you want to grow.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#audit"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-teal-500 px-7 py-4 text-base font-semibold text-slate-950 shadow-lg shadow-teal-500/30 transition-all hover:bg-teal-400 hover:-translate-y-0.5"
              >
                Claim 1 of 3 Portfolio Spots
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="tel:07572494942"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-white/5 px-7 py-4 text-base font-semibold text-white backdrop-blur transition-all hover:border-teal-400 hover:text-teal-300"
              >
                <Phone className="h-5 w-5" />
                Call 07572 494942
              </a>
            </div>

            <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-3">
              {heroPoints.map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm text-slate-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Visual Ecosystem Preview Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 sm:p-6 shadow-2xl shadow-black/50">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-teal-400/80" />
                  <span className="ml-2 text-xs font-medium text-slate-400">
                    innov8growth.co.uk · Growth Stack
                  </span>
                </div>
                <span className="rounded-full bg-teal-500/15 px-2.5 py-0.5 text-xs font-semibold text-teal-300">
                  3 / 5 Spots Open
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-500/15 text-teal-400">
                      <Globe className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        1. Fast Website + Google Business Profile
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        Built to look sharp on mobile and connect directly with local Google search.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
                      <Star className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        2. Automated 5-Star Review Management
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        Natural follow-ups after appointments or jobs that build trust and local rank.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
                      <Bot className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        3. AI Receptionist &amp; Lead Automations
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        24/7 call &amp; message handling, instant missed-call replies, and booking capture.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-xl bg-teal-500/10 border border-teal-500/20 px-4 py-3 text-xs">
                <span className="text-slate-300">
                  Target sectors: <strong className="text-white">Salons, Studios, Gyms &amp; Local Pros</strong>
                </span>
                <a href="#portfolio" className="font-semibold text-teal-300 hover:text-teal-200">
                  See builds →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}