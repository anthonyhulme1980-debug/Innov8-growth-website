 import { Star, Quote, CheckCircle2, ArrowRight } from 'lucide-react';

const reviews = [
  {
    badge: 'Build #1 · Verified Client Feedback',
    quote:
      'Straight-talking from day one, no agency waffle, and the site was up and running way quicker than expected. Proper mobile layout and easy for customers to ring straight off the page.',
    author: 'Local Business Owner',
    location: 'Merseyside',
  },
  {
    badge: 'Build #2 · Verified Client Feedback',
    quote:
      'Took all the hassle out of getting a proper website sorted. Everything was explained in plain English, I own the domain myself, and there was zero pressure to buy extras.',
    author: 'Local Business Owner',
    location: 'Liverpool',
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 lg:py-28 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-teal-400">
            Reviews &amp; Local Proof
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Built on results, not sales talk
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            I&apos;m rounding out my first 5 Merseyside portfolio builds before switching to paid
            rates. If you take one of the 3 remaining spots and rate the work, a quick review or
            word-of-mouth mention is all I hope for.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {reviews.map((item) => (
            <div
              key={item.badge}
              className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/90 p-7"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 text-amber-400" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {item.badge}
                </span>
              </div>

              <div className="mt-5 flex-1">
                <Quote className="h-6 w-6 text-teal-500/40 mb-2" />
                <p className="text-sm leading-relaxed text-slate-200">&ldquo;{item.quote}&rdquo;</p>
              </div>

              <div className="mt-6 border-t border-slate-800 pt-4">
                <p className="text-sm font-semibold text-white">{item.author}</p>
                <p className="text-xs text-slate-400">{item.location}</p>
              </div>
            </div>
          ))}

          {/* 3rd Card: Open Portfolio Spot Callout */}
          <div className="flex flex-col justify-between rounded-2xl border border-teal-500/40 bg-gradient-to-b from-teal-500/15 to-slate-900 p-7">
            <div>
              <span className="inline-flex items-center rounded-full bg-teal-500/20 px-3 py-1 text-xs font-semibold text-teal-300">
                3 Portfolio Spots Remaining
              </span>
              <h3 className="mt-4 text-xl font-bold text-white">
                Your business could be Build #3, #4 or #5
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                I fund the software, AI tools, and build time upfront on these final 3 portfolio
                spots so you can see the quality first—zero build fee and zero tie-ins.
              </p>
            </div>

            <div className="mt-7">
              <a
                href="#audit"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-500 px-5 py-3.5 text-sm font-semibold text-slate-950 transition-all hover:bg-teal-400"
              >
                Claim 1 of 3 Spots
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
