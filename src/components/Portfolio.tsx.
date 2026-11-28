import { Globe, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

type BuildCard = {
  status: 'Completed' | 'Open Spot';
  tag: string;
  title: string;
  summary: string;
  highlights: string[];
};

const builds: BuildCard[] = [
  {
    status: 'Completed',
    tag: 'Build #1 · Completed',
    title: 'Local Service & Booking Showcase',
    summary:
      'Mobile-first single-page site designed to turn local searches into direct calls and enquiries fast.',
    highlights: [
      'Click-to-call & enquiry form setup',
      'Clean mobile layout & fast load speed',
      '100% client-owned domain & build',
    ],
  },
  {
    status: 'Completed',
    tag: 'Build #2 · Completed',
    title: 'Merseyside Business Presence Build',
    summary:
      'Structured to pair smoothly with a Google Business Profile so local customers see clear services and trust signals.',
    highlights: [
      'Clear service breakdown & local areas',
      'Built for Google Maps & search alignment',
      'Zero long-term lock-in contracts',
    ],
  },
  {
    status: 'Open Spot',
    tag: 'Spot #3 of 5 · £0 Build Fee',
    title: 'Available for Salon, Studio, Gym or Local Pro',
    summary:
      'One of 3 remaining portfolio spots while I round out a 5-site showcase and fund platform/AI costs upfront.',
    highlights: [
      'Tailored layout for your business',
      'Ready for review & AI add-ons later',
      'Moves to paid pricing after Spot #5',
    ],
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-teal-600">
            Portfolio &amp; Open Spots
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            2 builds done. 3 portfolio spots left.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            I&apos;m building a focused 5-site Merseyside portfolio before moving website builds to
            standard paid rates. You get a proper site built at £0 build fee while I cover the
            software, AI tools, and build graft upfront.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {builds.map((item) => {
            const isOpen = item.status === 'Open Spot';
            return (
              <div
                key={item.tag}
                className={`flex flex-col rounded-2xl border p-6 transition-all duration-300 ${
                  isOpen
                    ? 'border-teal-300 bg-teal-50/40 shadow-md shadow-teal-500/5'
                    : 'border-slate-200 bg-slate-50/70'
                }`}
              >
                {/* Mini Browser Frame */}
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        isOpen
                          ? 'bg-teal-100 text-teal-800'
                          : 'bg-slate-900 text-teal-300'
                      }`}
                    >
                      {isOpen ? (
                        <Sparkles className="h-3 w-3" />
                      ) : (
                        <Globe className="h-3 w-3" />
                      )}
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.summary}</p>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <a
                    href="#audit"
                    className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                      isOpen
                        ? 'bg-teal-600 text-white hover:bg-teal-700'
                        : 'border border-slate-300 bg-white text-slate-800 hover:border-teal-400 hover:text-teal-700'
                    }`}
                  >
                    {isOpen ? 'Claim an Open Portfolio Spot' : 'Ask About a Similar Build'}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
