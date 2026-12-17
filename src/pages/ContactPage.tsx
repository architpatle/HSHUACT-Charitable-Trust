import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { CheckCircle2, Info, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PageHero, SectionHeading } from '@/components/Section';
import { IMAGES, ORG } from '@/data/content';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (e.g. name@example.com).';
  }
  if (values.phone.trim() && !/^[+\d][\d\s\-()]{6,17}$/.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number, or leave this field empty.';
  }
  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.';
  }
  if (!values.message.trim()) {
    errors.message = 'Please enter your message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Your message should be at least 10 characters long.';
  }

  return errors;
}

export function ContactPage() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange =
    (field: keyof FormValues) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((prev) => ({ ...prev, [field]: e.target.value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next = validate(values);
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSubmitted(true);
    }
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Connect and Make a Difference."
        description="For enquiries, collaboration, or information about our charitable activities, feel free to get in touch."
        image={IMAGES.contactHero}
        imageAlt="A vibrant community market in India"
      />

      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            {/* Details + location */}
            <div className="space-y-8">
              <div className="overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-card">
                <div className="border-b border-navy-100/70 bg-navy-600 px-7 py-5">
                  <h2 className="font-serif text-lg font-semibold text-white">
                    {ORG.name}
                  </h2>
                </div>
                <ul className="divide-y divide-navy-100/70">
                  <li className="flex gap-4 px-7 py-5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-terracotta-400" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                        Address
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-charcoal">
                        {ORG.address}
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4 px-7 py-5">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-terracotta-400" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                        Email
                      </p>
                      <p className="mt-1 inline-block rounded-lg bg-sand-deep px-2.5 py-1 text-xs font-medium uppercase tracking-wider text-charcoal/60">
                        Official email — to be added
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4 px-7 py-5">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-terracotta-400" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                        Telephone
                      </p>
                      <p className="mt-1 inline-block rounded-lg bg-sand-deep px-2.5 py-1 text-xs font-medium uppercase tracking-wider text-charcoal/60">
                        Official telephone — to be added
                      </p>
                    </div>
                  </li>
                </ul>
                <div className="flex items-start gap-2 border-t border-navy-100/70 bg-sand/70 px-7 py-4 text-xs leading-relaxed text-charcoal/70">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  These contact placeholders will be completed once official
                  details are confirmed by the trust.
                </div>
              </div>

              <div className="overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-card">
                <div className="relative flex h-56 items-center justify-center bg-gradient-to-br from-teal-600 to-navy-600">
                  <svg
                    className="absolute inset-0 h-full w-full opacity-20"
                    aria-hidden="true"
                  >
                    <defs>
                      <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
                        <path
                          d="M 36 0 L 0 0 0 36"
                          fill="none"
                          stroke="white"
                          strokeWidth="1"
                        />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>
                  <div className="relative flex flex-col items-center text-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-lift">
                      <MapPin className="h-6 w-6 text-terracotta-400" />
                    </span>
                    <p className="mt-4 font-serif text-lg font-semibold text-white">
                      Kamptee, Nagpur, Maharashtra, India.
                    </p>
                    <p className="mt-1 text-xs text-teal-100">
                      Map to be added once official coordinates are confirmed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="rounded-3xl border border-navy-100 bg-white p-7 shadow-card sm:p-10">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-50">
                    <CheckCircle2 className="h-8 w-8 text-teal-600" />
                  </span>
                  <h2 className="mt-6 font-serif text-2xl font-semibold text-navy-600">
                    Thank You for Reaching Out
                  </h2>
                  <p className="mt-4 max-w-md leading-relaxed text-charcoal/80">
                    Your message has been recorded in this preview. This is a
                    frontend demonstration only — the form is not connected to an
                    email or backend service, so your message has not actually
                    been delivered to the trust.
                  </p>
                  <button onClick={reset} className="btn-outline mt-8">
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <SectionHeading
                    eyebrow="Write to Us"
                    title="Send Us a Message"
                    description="Share your enquiry and we will get back to you."
                  />
                  <div className="mt-4 flex items-start gap-2 rounded-2xl bg-sand-deep/70 px-4 py-3 text-xs leading-relaxed text-charcoal/70">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-400" />
                    Demonstration form: submissions are not sent to the trust, as
                    email and backend services are not yet connected.
                  </div>

                  <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="text-sm font-medium text-charcoal">
                          Full name <span className="text-terracotta-400">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={values.name}
                          onChange={handleChange('name')}
                          placeholder="Your full name"
                          className={`input-field mt-2 ${errors.name ? 'input-error' : ''}`}
                        />
                        {errors.name && (
                          <p className="mt-2 text-sm text-terracotta-500">{errors.name}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="text-sm font-medium text-charcoal">
                          Email address <span className="text-terracotta-400">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={values.email}
                          onChange={handleChange('email')}
                          placeholder="name@example.com"
                          className={`input-field mt-2 ${errors.email ? 'input-error' : ''}`}
                        />
                        {errors.email && (
                          <p className="mt-2 text-sm text-terracotta-500">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-phone" className="text-sm font-medium text-charcoal">
                          Phone number{' '}
                          <span className="text-charcoal/50">(optional)</span>
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={values.phone}
                          onChange={handleChange('phone')}
                          placeholder="+91 ..."
                          className={`input-field mt-2 ${errors.phone ? 'input-error' : ''}`}
                        />
                        {errors.phone && (
                          <p className="mt-2 text-sm text-terracotta-500">{errors.phone}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="contact-subject" className="text-sm font-medium text-charcoal">
                          Subject <span className="text-terracotta-400">*</span>
                        </label>
                        <input
                          id="contact-subject"
                          type="text"
                          value={values.subject}
                          onChange={handleChange('subject')}
                          placeholder="How can we help?"
                          className={`input-field mt-2 ${errors.subject ? 'input-error' : ''}`}
                        />
                        {errors.subject && (
                          <p className="mt-2 text-sm text-terracotta-500">{errors.subject}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="text-sm font-medium text-charcoal">
                        Message <span className="text-terracotta-400">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={values.message}
                        onChange={handleChange('message')}
                        placeholder="Write your message here..."
                        className={`input-field mt-2 resize-y ${errors.message ? 'input-error' : ''}`}
                      />
                      {errors.message && (
                        <p className="mt-2 text-sm text-terracotta-500">{errors.message}</p>
                      )}
                    </div>

                    <button type="submit" className="btn-primary w-full sm:w-auto">
                      <Send className="h-4 w-4" />
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Contribution enquiry CTA */}
      <section className="bg-navy-600">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-24 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Interested in Supporting Our Work?
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-navy-100">
            Connect with us to learn more about our charitable activities and
            contribution process.
          </p>
          <a href="#top" className="btn-primary mt-9" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <Mail className="h-4 w-4" />
            Make an Enquiry
          </a>
        </div>
      </section>
    </>
  );
}
