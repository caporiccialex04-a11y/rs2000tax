import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { industries, services, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services | Tax Planning, Preparation & On-Location Consulting",
  description:
    "RS2000 Tax Consultants offers tax planning, tax preparation, full-service accounting, personal insurance, HST credits, partnership/incorporation tax, and in-home/on-location services.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-ink px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="animate-fade-up text-sm font-semibold uppercase tracking-[0.16em] text-white/65">
            Our Services to You
          </p>
          <h1 className="animate-fade-up-delay mt-3 max-w-3xl font-display text-4xl tracking-tight sm:text-5xl">
            Tax planning, preparation, and on-location consulting
          </h1>
          <p className="animate-fade-up-delay mt-5 max-w-2xl text-lg text-white/75">
            {site.description} Serving {site.serviceArea} since {site.since}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            title="Everything we offer"
            description="Distinct services listed across the RS2000 site — brought together in one place."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={(Math.min(i % 3, 2) + 1) as 1 | 2 | 3}>
              <article className="flex h-full flex-col border border-accent-line bg-white/80 p-7 transition hover:border-brand-teal/45">
                <h2 className="font-display text-2xl text-ink">
                  {service.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                  {service.summary}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="border border-accent-line bg-paper px-2.5 py-1 text-xs font-medium text-ink-soft"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-accent-line/70 bg-white/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              title="Industry-focused solutions"
              description="The same services, tailored to the industries we specialize in."
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {industries.map((industry) => (
              <Reveal key={industry.id}>
                <Link
                  href={industry.href}
                  className="block border border-accent-line bg-paper/50 px-5 py-6 transition hover:border-brand-teal/50 hover:bg-white"
                >
                  <h3 className="font-display text-xl text-ink">
                    {industry.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-soft">{industry.short}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to get started?"
        body="Call 1-800-304-3986 or contact us to book an in-home or on-location appointment."
      />
    </>
  );
}
