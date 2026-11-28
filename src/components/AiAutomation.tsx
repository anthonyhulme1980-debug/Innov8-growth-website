import { PhoneMissed, Bot, CalendarCheck, ArrowRight } from 'lucide-react';

const steps = [
  {
    icon: PhoneMissed,
    title: '1. A call comes in while your hands are full',
    description:
      'Whether you are with a client in the chair, mid-session, driving, or on a job, missed calls normally ring the next business on Google.',
  },
  {
    icon: Bot,
    title: '2. Your AI Receptionist & instant reply step in',
    description:
      'Trained on your prices, services, and hours, your AI receptionist or instant text-back greets them right away, answers common questions, and captures what they need.',
  },
  {
    icon: CalendarCheck,
    title: '3. Bookings & details land straight on your phone',
    description:
      'You get their name, number, and enquiry—or a confirmed appointment slot—ready for when you finish up.',
  },
];

export default function AiAutomation() {
  return (
    <section id="ai-automation" className="py-20 lg:py-28 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-teal-400">
            Natural Next Step
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            24/7 AI Receptionist &amp; missed-call capture
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Once your website, Google profile, and reviews start bringing enquiries in, I can plug
            in an AI receptionist and instant text-back so busy hours never cost you new customers.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/80 p-7 transition-all duration-300 hover:border-teal-500/40"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400">
                <step.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#audit"
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-teal-500 px-7 py-4 text-base font-semibold text-white shadow-lg shadow-teal-500/30 transition-all hover:bg-teal-600 hover:-translate-y-0.5"
          >
            Start With 1 of 3 Free Websites First
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}