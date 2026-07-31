import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { farmingCopy, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Farming Solutions | Farmer Tax Savings",
  description:
    "Representation for agriculture tax matters. HST credits, Agri-Invest & Agri-Stability, income splitting, and on-location service for Ontario farmers.",
};

export default function FarmingPage() {
  return (
    <>
      <section className="relative min-h-[55vh] overflow-hidden bg-ink text-white">
        <Image
          src="/images/industries/tractor.webp"
          alt="Farmer with tractor — Farming Tax Solutions"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/35" />
        <div className="relative mx-auto flex min-h-[55vh] max-w-7xl items-end px-4 pb-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl animate-fade-up">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/65">
              {farmingCopy.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl tracking-tight sm:text-5xl">
              {farmingCopy.heading}
            </h1>
            <p className="mt-4 text-xl text-white/85">{farmingCopy.lead}</p>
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
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading title={farmingCopy.howHeading} />
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-soft">
              {farmingCopy.body.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
              {farmingCopy.howBody.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={2}>
            <div className="grid gap-4">
              <Image
                src="/images/industries/farmers-field.webp"
                alt="Farmers in field — Farming Tax Solutions"
                width={700}
                height={470}
                className="h-auto w-full object-cover"
              />
              <Image
                src="/images/industries/produce.webp"
                alt="Farmer with produce in field — Farming Tax Solutions"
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
            <SectionHeading
              title="Peace of mind for farmers"
              description="Appointments around your long hours and busy schedules — in your home or place of business."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {farmingCopy.features.map((f, i) => (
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

      <CtaBand title={farmingCopy.cta} />
    </>
  );
}
