import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  Gift,
  CheckCircle2,
  Loader2,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Clock,
  Globe,
} from 'lucide-react';

const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/innov8media88@gmail.com';
type Status = 'idle' | 'submitting' | 'success' | 'error';

const serviceOptions = [
  'Free 1-Page Website Build (1 of 3 Spots)',
  'Google Maps & Local Search',
  'Google Business Profile Setup',
  'Local Google / Facebook Ads',
  '24/7 Missed-Call Text Reply',
];

const buildIncludes = [
  'A clean, fast, mobile-ready 1-page website built for £0',
  'Click-to-call buttons and an enquiry form wired to your email',
  'You register and own your domain name 100%',
  'Zero monthly fees, zero contracts, zero sales pressure',
];

const inputClasses =
  'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20';

const labelClasses = 'block text-sm font-medium text-slate-700 mb-1.5';

export default function AuditForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus('submitting');
    setErrorMsg('');

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: 'New Free Website Build Request — Innov8 Growth',
          _template: 'table',
          Business: String(data.get('business_name') || '').trim(),
          'Current Website / Socials': String(data.get('website_or_gbp') || '').trim() || 'None yet',
          Name: String(data.get('contact_name') || '').trim(),
          'Phone / Email': String(data.get('phone_or_email') || '').trim(),
          Interest: String(data.get('service_interest') || ''),
        }),
      });

      if (!response.ok) {
        throw new Error(`Form submission failed (${response.status})`);
      }

      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
      setErrorMsg(
        'Something went wrong sending your request. Please call me on 07572 494942 instead.'
      );
    }
  }

  return (
    <section id="audit" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-4 py-1.5 text-sm font-semibold text-teal-700">
              <Gift className="h-4 w-4" />
              3 Free Website Spots Available
            </span>
            <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Claim one of 3 free websites for Merseyside businesses
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Your business is your livelihood, so I would rather prove the quality of my work
              first than ask you to take a punt. Fill in your details and I will get straight back
              to you for a quick, no-nonsense chat about your site.
            </p>

            <ul className="mt-8 space-y-4">
              {buildIncludes.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 mt-0.5 shrink-0 text-teal-600" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Clock, text: 'Built & live in days' },
                { icon: Globe, text: 'You own your domain' },
                { icon: ShieldCheck, text: 'Zero catch, zero tie-ins' },
              ].map((badge) => (
                <div
                  key={badge.text}
                  className="flex items-center gap-2.5 rounded-lg bg-white border border-slate-200 px-4 py-3"
                >
                  <badge.icon className="h-4 w-4 shrink-0 text-teal-600" />
                  <span className="text-xs font-medium text-slate-600">{badge.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xl shadow-slate-900/5">
            {status === 'success' ? (
              <div className="text-center py-10">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-100">
                  <CheckCircle2 className="h-8 w-8 text-teal-600" />
                </span>
                <h3 className="mt-5 text-2xl font-bold text-slate-900">Details received</h3>
                <p className="mt-3 text-slate-600 leading-relaxed">
                  Thanks—I will get back to you within one working day to kick things off. Prefer
                  to have a quick chat now? Give me a ring on{' '}
                  <a href="tel:07572494942" className="font-semibold text-teal-600 hover:text-teal-700">
                    07572 494942
                  </a>
                  .
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-6 text-sm font-semibold text-slate-500 hover:text-slate-700 underline underline-offset-4"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate={false}>
                <h3 className="text-xl font-bold text-slate-900">Claim your free website build</h3>
                <p className="mt-1.5 text-sm text-slate-500">
                  Takes 30 seconds. I reply within one working day.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="business_name" className={labelClasses}>
                      Business Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="business_name"
                      name="business_name"
                      type="text"
                      required
                      placeholder="e.g. Smith Plumbing & Heating"
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label htmlFor="website_or_gbp" className={labelClasses}>
                      Current Website or Facebook/Google Page (if you have one)
                    </label>
                    <input
                      id="website_or_gbp"
                      name="website_or_gbp"
                      type="text"
                      placeholder="e.g. smithplumbing.co.uk or leave blank"
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact_name" className={labelClasses}>
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact_name"
                      name="contact_name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="e.g. John Smith"
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label htmlFor="phone_or_email" className={labelClasses}>
                      Phone or Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="phone_or_email"
                      name="phone_or_email"
                      type="text"
                      required
                      placeholder="Best number or email to reach you"
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label htmlFor="service_interest" className={labelClasses}>
                      What are you interested in? <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="service_interest"
                      name="service_interest"
                      required
                      defaultValue="Free 1-Page Website Build (1 of 3 Spots)"
                      className={inputClasses}
                    >
                      {serviceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {status === 'error' && (
                  <div className="mt-4 flex items-start gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                    <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-500 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-teal-500/25 transition-all hover:bg-teal-600 hover:shadow-xl hover:shadow-teal-500/30 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Claim 1 of 3 Free Website Builds
                      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>

                <p className="mt-3 text-center text-xs text-slate-400">
                  No obligation. No spam. I will only contact you about your enquiry.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}