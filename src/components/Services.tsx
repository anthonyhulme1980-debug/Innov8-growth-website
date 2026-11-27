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
    outcome: '3 local spots available — £0 build fee',
    description:
      'A clean, fast, mobile-ready website built free of charge to show what I can do. You own the site and domain 100%, with zero monthly fees.',
    href: '#audit',
  },
  {
    icon: Map,
    title: 'Google Maps & Local Search',
    outcome: 'Get found by local customers',
    description:
      'Helping your business show up when people in Liverpool and Merseyside search Google for the exact job or service you offer.',
    href: '#audit',
  },
  {
    icon: Store,
    title: 'Google Business Profile Setup',
    outcome: 'Look sharp on Google Maps',
    description:
      'Getting your Google profile properly set up with the right categories, photos, and local details so people trust you before they even ring.',
    href: '#audit',
  },
  {
    icon: Target,
    title: 'Local Google & Facebook Ads',
    outcome: 'Steady enquiries, no wasted money',
    description:
      'Simple, targeted local ads aimed at bringing in real phone calls and quote requests—not paying for clicks from people miles away.',
    href: '#audit',
  },
  {
    icon: Bot,
    title: '24/7 Missed-Call & Lead Reply',
    outcome: "Never lose a job while you're busy",
    description:
      "Automatic text-back and chat replies that answer enquiries the second you miss a call, so customers don't ring the next number on Google.",
    href: '#ai-automation',
  },
  {
    icon: Star,
    title: 'Automatic 5-Star Google Reviews',
    outcome: 'Build trust on autopilot',
    description:
      'An easy text or WhatsApp message sent after a job is done so happy customers leave you a 5-star review without you having to chase them.',
    href: '#audit',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-teal-600">
            How I Can Help
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Start with a free website. Add Google growth only if you want it.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            No complicated packages or agency buzzwords. Just practical tools to help Liverpool
            businesses look the part online and keep steady enquiries coming in.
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
                {service.title.includes('Missed-Call')
                  ? 'See how it works'
                  : service.title.includes('Free')
                    ? 'Claim a free spot'
                    : 'Ask about this'}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          ))}
        </div>

        <div className="mt-14 text-center">
          <p className="text-slate-600">
            Not sure what you need?{' '}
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