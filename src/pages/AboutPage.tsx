import { Link } from 'react-router-dom';
import { ArrowRight, Eye, HandHeart, HeartPulse, MapPin, Sparkles, Target, UtensilsCrossed } from 'lucide-react';
import { PageHero, SectionHeading } from '@/components/Section';
import { FinancialTransparency } from '@/components/FinancialTransparency';
import { IMAGES, ORG } from '@/data/content';

const facts = [
  { label: 'Official Name', value: ORG.name },
  { label: 'Registration Number', value: ORG.registration },
  { label: 'Organization Type', value: ORG.orgType },
  {
    label: 'Address',
    value: ORG.address,
    icon: MapPin,
  },
];

const focusAreas = [
  {
    icon: UtensilsCrossed,
    title: 'Food Assistance',
    description:
      'Food assistance through food packet distribution to financially disadvantaged families.',
    image: IMAGES.food,
    alt: 'A woman serving food to children in a community setting',
  },
  {
    icon: Sparkles,
    title: 'Community & Urs Mubarak Activities',
    description:
      'Community and Urs Mubarak activities, as recorded in the audited accounts, as part of the trust’s charitable objects.',
    image: IMAGES.community,
    alt: 'Community gathered at a mosque during a religious occasion',
  },
  {
    icon: HeartPulse,
    title: 'Health Checkup Camps',
    description:
      'Community health checkup camps to encourage access to basic health screening and awareness.',
    image: IMAGES.health,
    alt: 'A doctor checking a patient’s blood pressure',
  },
];

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="About Our Trust"
        description="Learn about our identity, charitable purpose, and commitment to community welfare."
        image={IMAGES.aboutHero}
        imageAlt="A community gathering in the hills of India"
      />

      {/* Who We Are */}
      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Who We Are"
                title="A Registered Public Trust Serving the Community"
              />
              <div className="mt-6 space-y-5 leading-relaxed text-charcoal/80">
                <p>
                  <strong className="font-semibold text-navy-600">{ORG.shortName}</strong>{' '}
                  is a public trust registered in Nagpur, Maharashtra. The trust
                  undertakes charitable activities supporting financially
                  disadvantaged families and community welfare.
                </p>
                <p>
                  Its documented activities include food assistance for families in
                  need, community and Urs Mubarak activities, and health checkup
                  camps that encourage access to basic screening and awareness.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-card">
              <div className="border-b border-navy-100/70 bg-navy-600 px-7 py-5">
                <h3 className="font-serif text-lg font-semibold text-white">
                  Organization Details
                </h3>
              </div>
              <dl className="divide-y divide-navy-100/70">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex flex-col gap-1 px-7 py-5 sm:flex-row sm:gap-6">
                    <dt className="w-44 shrink-0 text-xs font-semibold uppercase tracking-wider text-teal-600">
                      {fact.label}
                    </dt>
                    <dd className="text-sm font-medium leading-relaxed text-charcoal">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-3xl bg-navy-600 p-9 shadow-card sm:p-12">
              <Target className="h-9 w-9 text-terracotta-200" />
              <h3 className="mt-6 font-serif text-2xl font-semibold text-white sm:text-3xl">
                Our Mission
              </h3>
              <p className="mt-4 leading-relaxed text-navy-100">
                To extend meaningful support to financially disadvantaged
                individuals and families through food assistance, healthcare
                initiatives, and community welfare activities.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-3xl bg-teal-600 p-9 shadow-card sm:p-12">
              <Eye className="h-9 w-9 text-terracotta-200" />
              <h3 className="mt-6 font-serif text-2xl font-semibold text-white sm:text-3xl">
                Our Vision
              </h3>
              <p className="mt-4 leading-relaxed text-teal-50">
                To encourage a compassionate and supportive society where
                collective responsibility helps communities address essential needs
                and work towards a better future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Areas of Service */}
      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <SectionHeading
            eyebrow="Our Areas of Service"
            title="Documented Charitable Activities"
            description="The trust's charitable work, as reflected in its audited records, spans three areas."
          />
          <div className="mt-14 space-y-10">
            {focusAreas.map((area, index) => (
              <article
                key={area.title}
                className={`grid items-center gap-8 overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-card lg:grid-cols-2 ${
                  index % 2 === 1 ? 'lg:[&>div:first-child]:order-2' : ''
                }`}
              >
                <div className="h-64 overflow-hidden lg:h-80">
                  <img
                    src={area.image}
                    alt={area.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="px-8 pb-8 lg:px-12 lg:py-10">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-terracotta-50">
                      <area.icon className="h-5 w-5 text-terracotta-400" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-600">
                      Area {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-navy-600">
                    {area.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-charcoal/75">
                    {area.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinancialTransparency />

      {/* Contribution CTA */}
      <section className="bg-teal-700">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-24 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold leading-tight text-white sm:text-5xl">
            Be Part of a More Caring Community.
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-teal-50">
            Your support can help sustain meaningful charitable and community
            welfare initiatives.
          </p>
          <Link to="/#contribute" className="btn-primary mt-9">
            <HandHeart className="h-4 w-4" />
            Support Our Work
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
