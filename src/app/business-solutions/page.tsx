import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { businessCopy, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Business Solutions | Help Save Businesses Tax Dollars",
  description:
    "Business tax planning and preparation. HST credits, partnerships, incorporation advice, audits, and on-location service for Ontario small-to-medium businesses.",
};

export default function BusinessPage() {
  return (
    <>
      <section className="relative min-h-[55vh] overflow-hidden bg-ink text-white">
        <Image
          src="/images/industries/autobody.webp"
          alt="Small business owner — Business Tax Solutions"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/35" />
        <div className="relative mx-auto flex min-h-[55vh] max-w-7xl items-end px-4 pb-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl animate-fade-up">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/65">
              {businessCopy.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl tracking-tight sm:text-5xl">
              {businessCopy.heading}
            </h1>
            <p className="mt-4 text-xl text-white/85">{businessCopy.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact-us"
                className="rounded-md bg-brand-teal px-5 py-3 text-sm font-semibold text-white hover:bg-brand-teal-deep"
              >
                Email Us
              </Link>
              <a
                href={`tel:${site.tollFree}`}
                className="rounded-md border border-white/35 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Call {site.tollFree}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="space-y-4 text-base leading-relaxed text-ink-soft sm:text-lg">
              {businessCopy.body.map((p) => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={2}>
            <div className="grid gap-4">
              <Image
                src="/images/industries/small-business.webp"
                alt="Small flowershop owner — Business Tax Solutions"
                width={700}
                height={470}
                className="h-auto w-full object-cover"
              />
              <Image
                src="/images/industries/renovation.webp"
                alt="Home renovation team — Business Tax Solutions"
                width={700}
                height={470}
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-accent-line/70 bg-white/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading title={businessCopy.howHeading} />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {businessCopy.features.map((f, i) => (
              <Reveal key={f.title} delay={(Math.min(i % 3, 2) + 1) as 1 | 2 | 3}>
                <article className="h-full border border-accent-line bg-white p-6">
                  <h2 className="font-display text-xl text-ink">{f.title}</h2>
                  <p className="mt-3 text-sm text-ink-soft">{f.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={businessCopy.cta} />
    </>
  );
}
