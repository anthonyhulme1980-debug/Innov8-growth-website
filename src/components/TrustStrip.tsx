import { MessageSquare, Briefcase, Zap, FileText } from 'lucide-react';

const reasons = [
  {
    icon: MessageSquare,
    title: 'Plain-English reporting',
    description:
      'No confusing jargon or vanity metrics. You always know exactly what I did and what it earned you.',
  },
  {
    icon: Briefcase,
    title: 'Built for busy local business owners',
    description:
      'I have run a hands-on local business myself. I know your time is money, so nothing lands on your desk that needs a meeting to explain.',
  },
  {
    icon: Zap,
    title: 'Fast turnaround',
    description:
      'Websites launched in days, not months. Joined-up Google and AI tools go live fast so enquiries start flowing sooner.',
  },
  {
    icon: FileText,
    title: 'No long-term lock-in contracts',
    description:
      'I earn your business every month. If I am not delivering, you are free to walk away—no strings.',
  },
];

export default function TrustStrip() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-teal-600">
            Why Choose Innov8 Growth
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Marketing run by someone who has run a business
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            No aggressive sales pitches, and not just another &ldquo;web guy&rdquo; or &ldquo;social
            media guy.&rdquo; Just practical, joined-up growth from someone who has been on your
            side of the fence.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-all duration-300 hover:border-teal-300 hover:shadow-lg hover:shadow-slate-900/5 hover:-translate-y-1"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-100 text-teal-600">
                <reason.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-slate-900">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}