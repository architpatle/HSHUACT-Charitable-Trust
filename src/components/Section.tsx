import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
}: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className={dark ? 'eyebrow-light' : 'eyebrow'}>
        <span className={`h-px w-8 ${dark ? 'bg-terracotta-200' : 'bg-teal-500'}`} />
        {eyebrow}
      </p>
      <h2
        className={`mt-4 font-serif text-3xl font-semibold leading-tight sm:text-4xl ${
          dark ? 'text-white' : 'text-navy-600'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 leading-relaxed ${
            dark ? 'text-navy-100' : 'text-charcoal/75'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, description, image, imageAlt, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-600">
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-navy-700/85 via-navy-600/70 to-teal-700/60" />
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="max-w-3xl">
          <p className="eyebrow-light">
            <span className="h-px w-8 bg-terracotta-200" />
            {eyebrow}
          </p>
          <h1 className="mt-5 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-100">
            {description}
          </p>
          {children && <div className="mt-9 flex flex-wrap gap-4">{children}</div>}
        </div>
      </div>
    </section>
  );
}
