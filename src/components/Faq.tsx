import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Why are you building 3 websites for free—what is the catch?',
    answer:
      'There is no catch, and I am not pretending I do this out of charity. Building these sites costs me real time plus paid software and AI tools I fund myself to run Innov8 Growth properly. I am taking that upfront hit on 3 local businesses so I have real Merseyside results to point to—after these 3 spots are filled, website builds become a paid service. All I hope for in return, if you are genuinely pleased with the site, is a quick review or word-of-mouth mention.',
  },
  {
    question: 'Do I have to pay anything at all for the free website?',
    answer:
      'You pay me £0 for the build. The only cost on your end is registering your own domain name (like yourbusiness.co.uk), which is around £10 a year directly with a domain provider so you own it outright from day one—no hidden fees and no lock-in contracts.',
  },
  {
    question: 'How do your other services fit together after the website?',
    answer:
      'Everything works hand-in-hand rather than as disconnected gimmicks. Once your website is live, the natural next steps are optimising your Google Business Profile, setting up automated 5-star review management to lift your local Maps ranking, and adding a 24/7 AI receptionist so missed calls turn into booked jobs.',
  },
  {
    question: 'What do you need from me to get started, and how fast is it?',
    answer:
      'Just your business name, what you offer, the areas of Liverpool or Merseyside you cover, your contact details, and a few photos of your work, salon, studio, or team. Once you send those over, I can normally have your site built and live within 7 to 14 days.',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faqs" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-teal-600">
            FAQs
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Straight answers to common questions
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`rounded-xl border bg-white transition-colors ${
                  isOpen ? 'border-teal-300 shadow-md shadow-slate-900/5' : 'border-slate-200'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-semibold text-slate-900">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-teal-600 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
