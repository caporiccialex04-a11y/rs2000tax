import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { site, truckingCopy } from "@/lib/content";

export const metadata: Metadata = {
  title: "Trucking Solutions | Maximize Your Tax Savings",
  description:
    "Tax consultant to thousands of truckers every year. Specialized tax planning and preparation for Owner/Operators and company drivers across Ontario.",
};

export default function TruckingPage() {
  return (
    <>
      <section className="relative min-h-[55vh] overflow-hidden bg-ink text-white">
        <Image
          src="/images/industries/yellow-truck.webp"
          alt="Transport truck — Trucking Tax Solutions"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/40" />
        <div className="relative mx-auto flex min-h-[55vh] max-w-7xl items-end px-4 pb-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl animate-fade-up">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/65">
              {truckingCopy.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl tracking-tight sm:text-5xl">
              {truckingCopy.heading}
            </h1>
            <p className="mt-4 text-xl text-white/85">{truckingCopy.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact-us"
                className="rounded-md bg-brand-teal px-5 py-3 text-sm font-semibold text-white hover:bg-brand-teal-deep"
              >
                Contact Us Today
              </Link>
              <a
                href={`tel:${site.tollFree}`}
                className="rounded-md border border-white/35 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                {site.tollFree}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="space-y-4 text-base leading-relaxed text-ink-soft sm:text-lg">
              {truckingCopy.body.map((p) => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={2}>
            <Image
              src="/images/industries/handshake.webp"
              alt="Trucker shaking hands with tax consultant"
              width={700}
              height={640}
              className="h-auto w-full object-cover"
            />
          </Reveal>
        </div>
      </section>

      <section className="border-y border-accent-line/70 bg-white/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-2">
            <Reveal>
              <SectionHeading title={truckingCopy.driverHeading} />
              <p className="mt-4 text-ink-soft">
                Tax credits can include:
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-2">
                {truckingCopy.driverCredits.map((c) => (
                  <li
                    key={c}
                    className="border border-accent-line bg-paper px-3 py-2 text-sm font-medium capitalize text-ink"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={2}>
              <SectionHeading title={truckingCopy.ownerHeading} />
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-soft">
                {truckingCopy.ownerBody.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
              <p className="mt-5 text-sm font-medium text-ink">
                Tax credits can include:
              </p>
              <ul className="mt-3 grid grid-cols-2 gap-2">
                {truckingCopy.ownerCredits.map((c) => (
                  <li
                    key={c}
                    className="border border-accent-line bg-paper px-3 py-2 text-sm font-medium capitalize text-ink"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            title="How we support trucking clients"
            description="Tax Planning, Tax Preparation, Review of Past Returns, Tax Arrears help, toll-free support, and protection."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {truckingCopy.features.map((f, i) => (
            <Reveal key={f.title} delay={(Math.min(i % 3, 2) + 1) as 1 | 2 | 3}>
              <article className="h-full border border-accent-line bg-white/80 p-6">
                <h3 className="font-display text-xl text-ink">{f.title}</h3>
                <p className="mt-3 text-sm text-ink-soft">{f.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-10 text-lg font-medium text-ink">
            Want to be an Owner/Operator? {truckingCopy.cta}
          </p>
        </Reveal>
      </section>

      <CtaBand title={truckingCopy.cta} />
    </>
  );
}
