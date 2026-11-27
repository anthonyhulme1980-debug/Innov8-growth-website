import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Why are you building 3 websites for free—what is the catch?',
    answer:
      'There is no catch. I am building 3 clean, 1-page websites free of charge to build up my local Merseyside portfolio and prove the quality of my work upfront. All I ask is that if you are happy with the finished site, you leave me a genuine Google review and give me first shout if you ever want help getting found on Google.',
  },
  {
    question: 'Do I have to pay anything at all for the free website?',
    answer:
      'You pay me £0 to build and launch the site. The only cost on your side is registering your own domain name (like yourbusiness.co.uk), which costs around £10 a year directly with a domain provider. That way the website and domain belong 100% to you from day one—no monthly hosting fees or lock-ins.',
  },
  {
    question: 'What do you need from me to get started, and how fast is it?',
    answer:
      'Just your business name, a few details about what you do and the areas of Liverpool or Merseyside you cover, your contact details, and any photos of your work or premises. Once you send those over, I can usually have your site built and live within a few days.',
  },
  {
    question: 'What happens if I want help getting found on Google later on?',
    answer:
      'Once your site is live, there is zero pressure to buy anything else. If you decide you want help ranking higher on Google Maps, setting up local ads, or adding automatic missed-call text replies, we can chat through simple month-to-month options with no long-term contracts.',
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