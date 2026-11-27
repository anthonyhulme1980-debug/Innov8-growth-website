import { PhoneMissed, MessageSquare, CalendarCheck, ArrowRight } from 'lucide-react';

const steps = [
  {
    icon: PhoneMissed,
    title: '1. You miss a call while on the job',
    description:
      'When your hands are full, with a client, or driving, a missed call normally means that customer rings the next number on Google.',
  },
  {
    icon: MessageSquare,
    title: '2. Instant text reply goes out in seconds',
    description:
      'Before they can move on, an automatic message lets them know you got their call and asks what they need help with.',
  },
  {
    icon: CalendarCheck,
    title: '3. Details land straight on your phone',
    description:
      'Their name, number, and job details are captured for you so you can ring them back when you have a free minute.',
  },
];

export default function AiAutomation() {
  return (
    <section id="ai-automation" className="py-20 lg:py-28 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-teal-400">
            Optional Add-On
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Stop losing jobs when you can&apos;t get to the phone
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Once your website is bringing enquiries in, I can also set up simple missed-call text
            replies so potential customers don&apos;t slip through the cracks while you&apos;re
            grafting.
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
            Start With a Free Website First
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}