import { Phone, ArrowRight, MapPin, CheckCircle2 } from 'lucide-react';

const heroPoints = [
  'You own your site & domain',
  'No tie-in contracts',
  'Straight-talking local help',
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-slate-950 pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(60% 80% at 70% 20%, rgba(20,184,166,0.18) 0%, transparent 60%), radial-gradient(40% 60% at 10% 90%, rgba(20,184,166,0.1) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-1.5 text-sm font-medium text-teal-300">
            <MapPin className="h-3.5 w-3.5" />
            Liverpool &amp; Merseyside
          </span>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
            Free Websites for{' '}
            <span className="relative whitespace-nowrap text-teal-400">Liverpool Businesses</span>{' '}
            — No Catch, No Fluff
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-slate-300 max-w-2xl">
            Your business is your livelihood, and your money shouldn&apos;t be wasted on empty
            promises. I&apos;m building 3 clean websites free of charge for local Merseyside
            businesses—no hidden fees and no tie-ins. All I ask is that if you rate the work,
            you give me first shout if you want help getting found on Google.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="#audit"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-teal-500 px-7 py-4 text-base font-semibold text-white shadow-lg shadow-teal-500/30 transition-all hover:bg-teal-600 hover:shadow-xl hover:shadow-teal-500/40 hover:-translate-y-0.5"
            >
              Claim a Free Website Build
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="tel:07572494942"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-600 bg-white/5 px-7 py-4 text-base font-semibold text-white backdrop-blur transition-all hover:border-teal-400 hover:text-teal-300 hover:-translate-y-0.5"
            >
              <Phone className="h-5 w-5" />
              Call 07572 494942
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            {heroPoints.map((point) => (
              <li key={point} className="flex items-center gap-2 text-sm text-slate-300">
                <CheckCircle2 className="h-4 w-4 text-teal-400" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}