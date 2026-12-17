import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { HandHeart, IndianRupee, Mail, X } from 'lucide-react';
import { SectionHeading } from '@/components/Section';

const PRESETS = [100, 250, 500, 1000];

interface Errors {
  email?: string;
  amount?: string;
}

export function Contribute() {
  const [preset, setPreset] = useState<number>(500);
  const [customMode, setCustomMode] = useState(false);
  const [customAmount, setCustomAmount] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [showModal, setShowModal] = useState(false);

  const amount = customMode ? Number(customAmount || 0) : preset;

  useEffect(() => {
    if (!showModal) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setShowModal(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [showModal]);

  const selectPreset = (value: number) => {
    setPreset(value);
    setCustomMode(false);
    setCustomAmount('');
    setErrors((prev) => ({ ...prev, amount: undefined }));
  };

  const enableCustom = () => {
    setCustomMode(true);
    setErrors((prev) => ({ ...prev, amount: undefined }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (customMode) {
      const value = Number(customAmount);
      if (!customAmount.trim() || Number.isNaN(value) || value <= 0) {
        next.amount = 'Please enter a valid amount greater than zero.';
      }
    }

    setErrors(next);
    if (Object.keys(next).length === 0) {
      setShowModal(true);
    }
  };

  const close = () => {
    setShowModal(false);
  };

  return (
    <section id="contribute" className="scroll-mt-24 bg-sand-deep">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Contribute"
              title="Your Support Can Make a Difference."
              description="Your contribution can help support food assistance, healthcare initiatives, and community welfare activities. Every contribution represents an opportunity to extend care and support to those who need it."
            />
            <ul className="mt-8 space-y-4 text-sm text-charcoal/80">
              {[
                'Food packet distribution to financially disadvantaged families',
                'Community and Urs Mubarak charitable activities',
                'Community health checkup camps',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <HandHeart className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-3xl border border-navy-100 bg-white p-6 shadow-card sm:p-10"
          >
            <p className="text-sm font-semibold text-navy-600">Choose an amount</p>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {PRESETS.map((value) => {
                const active = !customMode && preset === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => selectPreset(value)}
                    aria-pressed={active}
                    className={`rounded-xl border px-3 py-3 text-sm font-semibold transition-all duration-200 ${
                      active
                        ? 'border-terracotta-400 bg-terracotta-400 text-white shadow-card'
                        : 'border-navy-100 bg-white text-navy-600 hover:border-terracotta-300 hover:bg-terracotta-50'
                    }`}
                  >
                    ₹{value.toLocaleString('en-IN')}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={enableCustom}
                aria-pressed={customMode}
                className={`rounded-xl border px-3 py-3 text-sm font-semibold transition-all duration-200 ${
                  customMode
                    ? 'border-terracotta-400 bg-terracotta-400 text-white shadow-card'
                    : 'border-navy-100 bg-white text-navy-600 hover:border-terracotta-300 hover:bg-terracotta-50'
                }`}
              >
                Custom
              </button>
            </div>

            {customMode && (
              <div className="mt-4">
                <label htmlFor="custom-amount" className="text-sm font-medium text-charcoal">
                  Enter your amount (₹)
                </label>
                <div className="relative mt-2">
                  <IndianRupee className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-200" />
                  <input
                    id="custom-amount"
                    type="number"
                    min={1}
                    inputMode="numeric"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder="e.g. 750"
                    className={`input-field pl-11 ${errors.amount ? 'input-error' : ''}`}
                  />
                </div>
                {errors.amount && (
                  <p className="mt-2 text-sm text-terracotta-500">{errors.amount}</p>
                )}
              </div>
            )}

            <div className="mt-6 rounded-2xl bg-navy-50 px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                Selected contribution
              </p>
              <p className="mt-1 font-serif text-3xl font-semibold text-navy-600">
                ₹{amount > 0 ? amount.toLocaleString('en-IN') : '0'}
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="donor-name" className="text-sm font-medium text-charcoal">
                  Your name <span className="text-charcoal/50">(optional)</span>
                </label>
                <input
                  id="donor-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="input-field mt-2"
                />
              </div>
              <div>
                <label htmlFor="donor-email" className="text-sm font-medium text-charcoal">
                  Email <span className="text-charcoal/50">(optional)</span>
                </label>
                <input
                  id="donor-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`input-field mt-2 ${errors.email ? 'input-error' : ''}`}
                />
                {errors.email && (
                  <p className="mt-2 text-sm text-terracotta-500">{errors.email}</p>
                )}
              </div>
            </div>

            <button type="submit" className="btn-primary mt-8 w-full">
              <HandHeart className="h-4 w-4" />
              Continue to Contribute
            </button>
            <p className="mt-4 text-center text-xs leading-relaxed text-charcoal/60">
              This is a demonstration interface. No payment is processed and no
              payment details are collected.
            </p>
          </form>
        </div>
      </div>

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/60 p-4 backdrop-blur-sm"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contribute-modal-title"
        >
          <div
            className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-lift"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-sand text-navy-600 transition-colors hover:bg-sand-dark"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-terracotta-50">
              <Mail className="h-6 w-6 text-terracotta-400" />
            </div>
            <h3
              id="contribute-modal-title"
              className="mt-5 font-serif text-2xl font-semibold text-navy-600"
            >
              Thank You for Your Willingness to Help
            </h3>
            <p className="mt-3 leading-relaxed text-charcoal/80">
              Thank you for your willingness to support our charitable
              activities. Online contribution facilities are being prepared.
              Please contact the organization for further information.
            </p>
            {name.trim() && (
              <p className="mt-4 text-sm text-teal-700">With gratitude, {name.trim()}.</p>
            )}
            <button onClick={close} className="btn-outline mt-7 w-full">
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
