import { Link } from 'react-router-dom';
import { ArrowRight, HandHeart, HeartPulse, Sparkles, UtensilsCrossed } from 'lucide-react';
import { PageHero, SectionHeading } from '@/components/Section';
import { FinancialTransparency } from '@/components/FinancialTransparency';
import { Contribute } from '@/components/Contribute';
import { IMAGES, ORG } from '@/data/content';

const initiatives = [
  {
    icon: UtensilsCrossed,
    title: 'Food Assistance',
    description:
      'Supporting financially disadvantaged families through the distribution of food packets.',
    image: IMAGES.food,
    alt: 'A woman serving food to children in a community setting',
  },
  {
    icon: Sparkles,
    title: 'Community & Urs Mubarak Activities',
    description:
      "The trust's audited records document expenditure towards Urs Mubarak as part of its charitable-object activities.",
    image: IMAGES.community,
    alt: 'Community gathered at a mosque during a religious occasion',
  },
  {
    icon: HeartPulse,
    title: 'Healthcare Support',
    description:
      'Organizing community health checkup camps to encourage access to basic health screening and awareness.',
    image: IMAGES.health,
    alt: 'A doctor checking a patient’s blood pressure',
  },
];

export function HomePage() {
  return (
    <>
      <PageHero
        eyebrow="A Registered Public Trust · Kamptee, Nagpur"
        title={
          <>
            Compassion in Action.
            <span className="block text-terracotta-200">Support for Every Community.</span>
          </>
        }
        description="Every community grows stronger when people come together to support those facing difficulties. Through food assistance, community welfare activities, and health checkup initiatives, we strive to make meaningful support accessible to those who need it."
        image={IMAGES.hero}
        imageAlt="Community members gathered together under a tree"
      >
        <Link to="/#contribute" className="btn-primary">
          <HandHeart className="h-4 w-4" />
          Support Our Work
        </Link>
        <Link to="/#initiatives" className="btn-light">
          Explore Our Initiatives
          <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>

      {/* Introduction */}
      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="relative order-2 lg:order-1">
              <div className="overflow-hidden rounded-[2rem] shadow-lift">
                <img
                  src={IMAGES.intro}
                  alt="Women and children in traditional attire at a community gathering"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 rounded-2xl bg-terracotta-400 px-6 py-4 shadow-lift sm:-right-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-terracotta-100">
                  Registered Public Trust
                </p>
                <p className="font-serif text-lg font-semibold text-white">
                  Reg. No. {ORG.registration}
                </p>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <SectionHeading
                eyebrow="Who We Are"
                title="Rooted in Service. Guided by Compassion."
              />
              <div className="mt-6 space-y-5 leading-relaxed text-charcoal/80">
                <p>
                  <strong className="font-semibold text-navy-600">{ORG.shortName}</strong>{' '}
                  is a registered public trust (Registration No. {ORG.registration},
                  Nagpur), based in Kamptee, District Nagpur, Maharashtra.
                </p>
                <p>
                  The trust undertakes charitable and community welfare activities
                  with a documented commitment to supporting financially
                  disadvantaged families — through food assistance, community and
                  Urs Mubarak activities, and health checkup initiatives.
                </p>
                <p>
                  Our approach is simple: notice the needs around us, respond with
                  care, and keep our work accountable to the community we serve.
                </p>
              </div>
              <Link to="/about" className="btn-outline mt-8">
                Learn More About Us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Initiatives */}
      <section id="initiatives" className="scroll-mt-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <SectionHeading
            eyebrow="What We Do"
            title="Our Areas of Service"
            description="Three documented areas of charitable activity, carried out for the wellbeing of the community in and around Kamptee."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {initiatives.map((item, index) => (
              <article
                key={item.title}
                className={`group overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift ${
                  index === 1 ? 'lg:translate-y-10' : ''
                }`}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/50 to-transparent" />
                  <div className="absolute bottom-4 left-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 shadow-card">
                    <item.icon className="h-5 w-5 text-terracotta-400" />
                  </div>
                </div>
                <div className="p-7">
                  <h3 className="font-serif text-xl font-semibold text-navy-600">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Purpose */}
      <section className="relative overflow-hidden bg-navy-600">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Our Purpose"
                title="Care That Brings Communities Together."
                description="Meaningful social change begins with compassion and collective responsibility. By supporting families facing financial difficulties and contributing towards community welfare and healthcare initiatives, we aim to encourage a more caring and supportive society."
                dark
              />
              <div className="mt-8 grid max-w-lg grid-cols-2 gap-4">
                {['Compassion', 'Collective responsibility', 'Community welfare', 'Transparency'].map(
                  (value) => (
                    <div
                      key={value}
                      className="rounded-2xl border border-navy-500/70 bg-navy-500/30 px-5 py-4 text-sm font-medium text-sand"
                    >
                      {value}
                    </div>
                  ),
                )}
              </div>
            </div>
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] shadow-lift">
                <img
                  src={IMAGES.purpose}
                  alt="Women in colorful sarees walking together through a field"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute -left-4 -top-4 hidden h-24 w-24 rounded-2xl border-2 border-terracotta-300/60 sm:block" />
            </div>
          </div>
        </div>
      </section>

      <FinancialTransparency />

      <Contribute />

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-teal-700">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-teal-600/60 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-navy-600/50 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-24 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold leading-tight text-white sm:text-5xl">
            Together, We Can Strengthen Our Community.
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-teal-50">
            Join hands with a registered community trust working for families and
            neighbourhoods across Kamptee, Nagpur.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link to="/#contribute" className="btn-primary">
              <HandHeart className="h-4 w-4" />
              Support Our Work
            </Link>
            <Link to="/contact" className="btn-light">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
