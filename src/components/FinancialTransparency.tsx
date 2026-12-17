import { BadgeCheck, Landmark, Leaf, Scale } from 'lucide-react';
import { FINANCE } from '@/data/content';

const fmt = (n: number) =>
  '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 });

export function FinancialTransparency() {
  const maxAmount = Math.max(...FINANCE.breakdown.map((b) => b.amount));
  const charitableShare = Math.round(
    (FINANCE.expenditure.charitable / FINANCE.expenditure.total) * 100
  );

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">
            <span className="h-px w-8 bg-teal-500" />
            Financial Transparency
          </p>
          <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-navy-600 sm:text-4xl">
            Accountability Through Transparency
          </h2>
          <p className="mt-4 leading-relaxed text-charcoal/75">
            A summary of the trust's audited accounts for{' '}
            <strong className="font-semibold text-navy-600">
              FY 2022–23 (historical audited information)
            </strong>
            . These figures are not current financial performance, current funds,
            or an available donation balance.
          </p>
        </div>

        <div className="mt-14 overflow-hidden rounded-3xl border border-navy-100 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-navy-600 px-6 py-5 sm:px-10">
            <div className="flex items-center gap-3">
              <Landmark className="h-5 w-5 text-terracotta-200" />
              <h3 className="font-serif text-lg font-semibold text-white">
                Audited Financial Information – FY 2022–23
              </h3>
            </div>
            <span className="rounded-full bg-navy-500/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-navy-100">
              Historical · Audited · FY 2022–23
            </span>
          </div>

          <div className="grid gap-px bg-navy-100/70 sm:grid-cols-2 lg:grid-cols-4">
            <figure className="bg-white p-6 sm:p-8">
              <figcaption className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                Donations from public & members
              </figcaption>
              <p className="mt-3 font-serif text-2xl font-semibold text-navy-600 sm:text-3xl">
                {fmt(FINANCE.income.publicDonations)}
              </p>
            </figure>
            <figure className="bg-white p-6 sm:p-8">
              <figcaption className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                Membership fees
              </figcaption>
              <p className="mt-3 font-serif text-2xl font-semibold text-navy-600 sm:text-3xl">
                {fmt(FINANCE.income.membershipFees)}
              </p>
            </figure>
            <figure className="bg-white p-6 sm:p-8">
              <figcaption className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                Total income
              </figcaption>
              <p className="mt-3 font-serif text-2xl font-semibold text-navy-600 sm:text-3xl">
                {fmt(FINANCE.income.totalIncome)}
              </p>
            </figure>
            <figure className="bg-white p-6 sm:p-8">
              <figcaption className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                Total expenditure
              </figcaption>
              <p className="mt-3 font-serif text-2xl font-semibold text-navy-600 sm:text-3xl">
                {fmt(FINANCE.expenditure.total)}
              </p>
            </figure>
          </div>

          <div className="grid gap-10 border-t border-navy-100/70 bg-sand/60 px-6 py-10 sm:px-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-navy-600">
                  Charitable expenditure breakdown
                </h4>
                <span className="text-xs font-medium text-charcoal/60">
                  {fmt(FINANCE.expenditure.charitable)} of charitable spend
                </span>
              </div>
              <ul className="mt-6 space-y-6">
                {FINANCE.breakdown.map((item) => (
                  <li key={item.label}>
                    <div className="flex items-baseline justify-between gap-4 text-sm">
                      <span className="font-medium text-charcoal">{item.label}</span>
                      <span className="font-serif text-base font-semibold text-navy-600">
                        {fmt(item.amount)}
                      </span>
                    </div>
                    <div className="mt-2 h-3 overflow-hidden rounded-full bg-navy-50">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${Math.max((item.amount / maxAmount) * 100, 4)}%`,
                          backgroundColor: item.color,
                        }}
                        role="presentation"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-center gap-4">
              <div className="rounded-2xl border border-teal-200 bg-teal-50 p-6">
                <div className="flex items-center gap-2 text-teal-700">
                  <Leaf className="h-4 w-4" />
                  <p className="text-xs font-semibold uppercase tracking-wider">
                    Share towards charitable activities
                  </p>
                </div>
                <p className="mt-2 font-serif text-3xl font-semibold text-navy-600">
                  {charitableShare}%
                </p>
                <p className="mt-1 text-xs text-charcoal/70">
                  of total expenditure went to charitable purposes in FY 2022–23
                </p>
              </div>
              <div className="rounded-2xl border border-navy-100 bg-white p-6">
                <div className="flex items-center gap-2 text-teal-700">
                  <Scale className="h-4 w-4" />
                  <p className="text-xs font-semibold uppercase tracking-wider">
                    Closing cash & bank balance
                  </p>
                </div>
                <p className="mt-2 font-serif text-2xl font-semibold text-navy-600">
                  {fmt(FINANCE.expenditure.closingBalance)}
                </p>
                <p className="mt-1 text-xs text-charcoal/70">as on close of FY 2022–23</p>
              </div>
              <p className="flex items-start gap-2 rounded-2xl bg-navy-50 p-4 text-xs leading-relaxed text-charcoal/70">
                <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                All figures are historical FY 2022–23 audited information and do
                not represent the trust's current funds or donation balance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
