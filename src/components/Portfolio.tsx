import { Globe, Sparkles, CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react';

type BuildCard = {
  status: 'Completed' | 'Open Spot';
  tag: string;
  title: string;
  summary: string;
  highlights: string[];
  image?: string;
  liveUrl?: string;
};

const builds: BuildCard[] = [
  {
    status: 'Completed',
    tag: 'Build #1 · Completed',
    title: 'The Nail Nook Prescot',
    summary:
      'Luxury nail studio website in Prescot featuring BIAB & extension treatments, service price list, gallery, and direct booking.',
    highlights: [
      'Direct appointment booking & service menu',
      'Local Prescot & Liverpool search focus',
      '100% client-owned domain & build',
    ],
    image: '/build-1.jpg (The Nail Nook).png',
    liveUrl: 'https://www.thenailnookprescot.co.uk/',
  },
  {
    status: 'Completed',
    tag: 'Build #2 · Completed',
    title: 'Laura Aura Art',
    summary:
      'Bespoke dark-mode online gallery showcasing cosmic, psychedelic & UV-reactive canvas art with commission enquiries.',
    highlights: [
      'High-impact visual gallery & artwork showcase',
      'Direct commission & enquiry call-to-action',
      'Fast, mobile-responsive layout',
    ],
    image: '/build-2.jpg (Laura Aura Art).png',
    liveUrl: 'https://laura-aura-art.vercel.app/',
  },
  {
    status: 'Completed',
    tag: 'Build #3 · Completed',
    title: 'A. Smith Joinery',
    summary:
      'Bespoke website for an independent Crosby joiner & carpenter showcasing fitted kitchens, doors, flooring, and local Merseyside projects.',
    highlights: [
      'Project gallery & click-to-call quote flow',
      'Crosby, North Liverpool & Merseyside local focus',
      'Built to convert local trade enquiries into jobs',
    ],
    image: '/adam-smith-joinery.png',
    liveUrl: 'https://nexus-alpha-ten-83.vercel.app/',
  },
  {
    status: 'Open Spot',
    tag: 'Spot #4 of 5 · £0 Build Fee',
    title: 'Available for Salon, Studio, Trade or Local Pro',
    summary:
      'One of 2 remaining portfolio spots while I round out a 5-site showcase and fund platform/AI costs upfront.',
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
            3 builds done. 2 portfolio spots left.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            I&apos;m building a focused 5-site Merseyside portfolio before moving website builds to
            standard paid rates. You get a proper site built at £0 build fee while I cover the
            software, AI tools, and build graft upfront.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-4">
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

                  {item.image && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 block overflow-hidden rounded-lg border border-slate-200 group"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-44 w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                    </a>
                  )}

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

                <div className="mt-auto pt-6 space-y-2.5">
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                    >
                      View Live Website
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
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
