import { Phone, ArrowRight, MapPin } from 'lucide-react';

export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-16 lg:py-20">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(50% 80% at 50% 100%, rgba(20,184,166,0.2) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-flex items-center gap-2 text-sm font-medium text-teal-400">
          <MapPin className="h-4 w-4" />
          Liverpool, Prescot, St Helens, Wirral, Southport, Bootle &amp; wider Merseyside
        </span>
        <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Want a clean website built first before spending a penny?
        </h2>
        <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
          I&apos;m building 3 websites free of charge for local businesses—you own your site and
          domain, with zero tie-ins. Claim one of the 3 spots or give me a straight call.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="#audit"
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-teal-500 px-7 py-4 text-base font-semibold text-white shadow-lg shadow-teal-500/30 transition-all hover:bg-teal-600 hover:-translate-y-0.5"
          >
            Claim 1 of 3 Free Spots
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="tel:07572494942"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-600 bg-white/5 px-7 py-4 text-base font-semibold text-white transition-all hover:border-teal-400 hover:text-teal-300"
          >
            <Phone className="h-5 w-5" />
            Call 07572 494942
          </a>
        </div>
      </div>
    </section>
  );
}