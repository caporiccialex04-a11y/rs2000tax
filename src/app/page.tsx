import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { CtaBand } from "@/components/CtaBand";
import { HeroCarousel } from "@/components/HeroCarousel";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import {
  homeCopy,
  industries,
  services,
  site,
  testimonials,
} from "@/lib/content";

const heroSlides = [
  {
    src: "/images/hero/consult-handshake.webp",
    alt: "Professionals shaking hands over financial documents during a consultation",
  },
  {
    src: "/images/hero/farm-tax-desk.webp",
    alt: "Farm tax desk with calculator, forms, receipts, and tractor in the background",
  },
  {
    src: "/images/hero/woodworker.webp",
    alt: "Small business owner working at a table saw in a woodworking shop",
  },
  {
    src: "/images/hero/red-semi-truck.webp",
    alt: "Red semi-truck hauling freight on a mountain highway",
  },
  {
    src: "/images/hero/tractor-harvest.webp",
    alt: "Red tractor pulling grain wagons through a harvested field at sunrise",
  },
] as const;

export default function HomePage() {
  const featuredServices = services.slice(0, 4);

  return (
    <>
      {/* Hero — brand taglines + auto-rotating industry imagery */}
      <section className="relative min-h-[88vh] overflow-hidden bg-ink text-white">
        <HeroCarousel slides={[...heroSlides]} />
        {/* Base wash — keeps imagery visible while lifting midtones */}
        <div
          className="absolute inset-0 z-[1] bg-ink/55"
          aria-hidden
        />
        {/* Left-weighted scrim — guarantees copy contrast on bright slides / dim displays */}
        <div
          className="absolute inset-0 z-[1] bg-gradient-to-r from-ink via-ink/88 to-ink/35 sm:via-ink/80 sm:to-ink/25"
          aria-hidden
        />
        <div
          className="absolute inset-0 z-[1] bg-gradient-to-b from-ink/50 via-transparent to-ink/75"
          aria-hidden
        />
        <div
          className="texture-grain absolute inset-0 z-[1] opacity-25"
          aria-hidden
        />

        <div className="relative z-[2] mx-auto flex min-h-[88vh] max-w-7xl flex-col items-start justify-center px-4 py-24 sm:px-6 lg:px-8">
          <div className="hero-copy max-w-2xl">
            <h1 className="font-display tracking-tight">
              <span className="block text-sm font-semibold uppercase tracking-[0.18em] text-white/90 sm:text-base">
                RS 2000 Tax Consultants Inc.
              </span>
              <span className="mt-4 block text-4xl leading-[1.1] text-white sm:text-5xl lg:text-6xl">
                Stress Less.
              </span>
              <span className="mt-1 block text-4xl leading-[1.1] text-white sm:text-5xl lg:text-6xl">
                File with Confidence.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/95">
              Tax planning and preparation for trucking, small-to-medium
              business, and farming — servicing {site.serviceArea} since{" "}
              {site.since}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact-us"
                className="rounded-md bg-brand-teal px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-teal-deep"
              >
                Contact Us Today
              </Link>
              <a
                href={`tel:${site.tollFree}`}
                className="rounded-md border border-white/55 bg-ink/45 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-ink/60"
              >
                Call {site.tollFree}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="Since 1994"
              title={homeCopy.welcomeHeading}
              description={homeCopy.welcomeBody[0]}
            />
            <div className="mt-5 space-y-4 text-ink-soft">
              <p>{homeCopy.welcomeBody[1]}</p>
              <p>{homeCopy.welcomeBody[2]}</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/about-us"
                className="rounded-md bg-brand-blue px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-blue-deep"
              >
                About Us
              </Link>
              <Link
                href="/services"
                className="rounded-md border border-accent-line bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:border-brand-teal/40"
              >
                Our Services
              </Link>
            </div>
          </Reveal>
          <Reveal delay={2}>
            <div className="relative overflow-hidden rounded-sm">
              <Image
                src="/images/home-consult.webp"
                alt="In-home tax consultation with RS2000"
                width={900}
                height={600}
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services overview */}
      <section className="border-y border-accent-line/70 bg-white/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Our Services to You"
              title={homeCopy.helpHeading}
              description="Tax preparation, planning, accounting, and on-location consulting for the industries we know best."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {featuredServices.map((service, i) => (
              <Reveal key={service.id} delay={(Math.min(i, 2) + 1) as 1 | 2 | 3}>
                <article className="flex h-full flex-col border border-accent-line bg-paper/60 p-6 transition hover:border-brand-teal/50 hover:bg-white">
                  <h3 className="font-display text-2xl text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                    {service.summary}
                  </p>
                  <ul className="mt-5 space-y-1 text-sm font-medium text-brand-teal-deep">
                    {service.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-10">
              <Link
                href="/services"
                className="text-sm font-semibold text-brand-blue hover:text-brand-blue-deep"
              >
                View all services →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Trust / about blurb */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={site.tagline}
            title={`Servicing ${site.serviceArea} since ${site.since}!`}
            description={homeCopy.aboutBlurb}
          />
        </Reveal>
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {[
            {
              title: "Trucking",
              body: homeCopy.truckingBlurb,
              href: "/trucking-solutions",
            },
            {
              title: "Business",
              body: homeCopy.businessBlurb,
              href: "/business-solutions",
            },
            {
              title: "Farming",
              body: homeCopy.farmingBlurb,
              href: "/farming-solutions",
            },
          ].map((block, i) => (
            <Reveal key={block.title} delay={(Math.min(i, 2) + 1) as 1 | 2 | 3}>
              <article className="h-full border-t-2 border-brand-teal pt-6">
                <h3 className="font-display text-2xl text-ink">{block.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                  {block.body}
                </p>
                <Link
                  href={block.href}
                  className="mt-5 inline-block text-sm font-semibold text-brand-blue hover:text-brand-blue-deep"
                >
                  Learn more →
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Industries */}
      <section className="bg-ink py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              light
              eyebrow="Industries We Serve"
              title="Trucking, business, and farming tax specialists"
              description={`With ${site.truckersPerYear} truckers each year — plus small-to-medium businesses and farming operations across Southern Ontario.`}
            />
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {industries.map((industry, i) => (
              <Reveal key={industry.id} delay={(Math.min(i, 2) + 1) as 1 | 2 | 3}>
                <Link
                  href={industry.href}
                  className="group relative block min-h-[320px] overflow-hidden"
                >
                  <Image
                    src={industry.image}
                    alt={industry.imageAlt}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-display text-2xl">{industry.title}</h3>
                    <p className="mt-2 text-sm text-white/80">{industry.short}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Did you know */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="border border-accent-line bg-white/80 px-6 py-8 sm:px-10">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-teal">
              Did You Know
            </p>
            <p className="mt-3 max-w-3xl text-lg text-ink-soft">
              {homeCopy.didYouKnow}
            </p>
            <a
              href={site.craFilingDatesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-sm font-semibold text-brand-blue hover:text-brand-blue-deep"
            >
              Canada Revenue | Business Filing Dates →
            </a>
          </div>
        </Reveal>
      </section>

      {/* Testimonials */}
      <section className="border-y border-accent-line/70 bg-white/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              title="Reviews / Testimonials"
              description="Word-for-word feedback from clients across Ontario."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={(Math.min(i % 3, 2) + 1) as 1 | 2 | 3}>
                <blockquote className="flex h-full flex-col border border-accent-line bg-paper/50 p-6">
                  <p className="flex-1 text-base leading-relaxed text-ink-soft">
                    “{t.quote}”
                  </p>
                  <footer className="mt-6 border-t border-accent-line pt-4">
                    <cite className="not-italic">
                      <span className="font-semibold text-ink">{t.name}</span>
                      <span className="block text-sm text-ink-soft">
                        {t.location}
                      </span>
                    </cite>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Hire form */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              title={homeCopy.hireHeading}
              description={homeCopy.hireBody}
            />
            <ul className="mt-8 space-y-3 text-sm text-ink-soft">
              <li>
                Toll-Free:{" "}
                <a
                  className="font-semibold text-brand-blue"
                  href={`tel:${site.tollFree}`}
                >
                  {site.tollFree}
                </a>
              </li>
              <li>
                Email:{" "}
                <a
                  className="font-semibold text-brand-blue"
                  href={`mailto:${site.email}`}
                >
                  {site.email}
                </a>
              </li>
              <li>
                {site.address.label}: {site.address.line1},{" "}
                {site.address.line2}
              </li>
            </ul>
          </Reveal>
          <Reveal delay={2}>
            <div className="border border-accent-line bg-white p-6 sm:p-8">
              <ContactForm variant="hire" />
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Don't wait until tax season!"
        body="Book an in-home or on-location consultation with an RS2000 Tax Consultant near you."
      />
    </>
  );
}
