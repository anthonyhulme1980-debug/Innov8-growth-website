import {
  Globe,
  Map,
  Store,
  Target,
  Bot,
  Star,
  Phone,
  ArrowRight,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type Service = {
  icon: LucideIcon;
  title: string;
  outcome: string;
  description: string;
  href?: string;
};

const services: Service[] = [
  {
    icon: Globe,
    title: 'Free 1-Page Website Build',
    outcome: '3 launch spots only — £0 build fee',
    description:
      'A clean, fast, mobile-ready website built free of charge while I establish my local portfolio. I cover the build time and software costs upfront—once these 3 spots go, this becomes a paid service.',
    href: '#audit',
  },
  {
    icon: Store,
    title: 'Google Business Profile Setup',
    outcome: 'Goes hand-in-hand with your website',
    description:
      'Setting up and sharpening your Google Maps profile with the right categories, photos, and local details so your website and Google listing back each other up.',
    href: '#audit',
  },
  {
    icon: Star,
    title: '5-Star Review Management',
    outcome: 'Turn happy clients into local rankings',
    description:
      'The natural next step after your site and Google profile go live—automated review requests and replies that build steady 5-star proof and push you higher on Google Maps.',
    href: '#audit',
  },
  {
    icon: Bot,
    title: '24/7 AI Receptionist & Missed-Call Reply',
    outcome: 'Never lose a booking while you are busy',
    description:
      'An AI receptionist and instant text-back system that answers calls, handles common questions, and captures bookings 24/7 while you are with a client or on a job.',
    href: '#ai-automation',
  },
  {
    icon: Map,
    title: 'Local Search & Google Maps Growth',
    outcome: 'Get found by nearby customers',
    description:
      'Joined-up local SEO connecting your website, Google profile, and reviews so people across Liverpool and Merseyside find you first when they are ready to book.',
    href: '#audit',
  },
  {
    icon: Target,
    title: 'Local Google & Facebook Ads',
    outcome: 'Steady enquiries, no wasted spend',
    description:
      'Simple, targeted local campaigns aimed at bringing in real phone calls, appointments, and quote requests—not paying for clicks from miles outside your patch.',
    href: '#audit',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-teal-600">
            Joined-Up Local Growth
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Start with a free website. Grow step-by-step when you&apos;re ready.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            I&apos;m not just a &ldquo;web guy&rdquo; or a &ldquo;social media guy&rdquo; selling
            random add-ons. Every piece works hand-in-hand—from your website and Google profile to
            review management and a 24/7 AI receptionist.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <a
              key={service.title}
              href={service.href}
              className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-slate-900/5 hover:border-teal-300 hover:-translate-y-1"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600 transition-colors group-hover:bg-teal-500 group-hover:text-white">
                <service.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">{service.title}</h3>
              <p className="mt-1 text-sm font-medium text-teal-600">{service.outcome}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.description}</p>
              <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 transition-colors group-hover:text-teal-600">
                {service.title.includes('AI Receptionist')
                  ? 'See how it works'
                  : service.title.includes('Free')
                    ? 'Claim 1 of 3 spots'
                    : 'Ask about this'}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          ))}
        </div>

        <div className="mt-14 text-center">
          <p className="text-slate-600">
            Not sure what makes sense for your business?{' '}
            <a
              href="tel:07572494942"
              className="inline-flex items-center gap-1.5 font-semibold text-teal-600 hover:text-teal-700"
            >
              <Phone className="h-4 w-4" />
              Call 07572 494942
            </a>{' '}
            for a straight answer—no sales pitch.
          </p>
        </div>
      </div>
    </section>
  );
}