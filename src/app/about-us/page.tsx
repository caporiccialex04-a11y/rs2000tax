import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { aboutCopy, site, team } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us | Tax Preparation Servicing Southern Ontario",
  description:
    "Founded by Stan Wlodarek & Ron Steeper, RS2000 Tax Consultants Inc. has been serving most of Ontario since 1994 with on-location tax consulting.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative min-h-[50vh] overflow-hidden bg-ink text-white">
        <Image
          src="/images/about-consult.webp"
          alt="Business owners meeting with an RS2000 tax consultant"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-ink/75" aria-hidden />
        <div className="relative mx-auto flex min-h-[50vh] max-w-7xl items-end px-4 pb-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-up">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/65">
              Since {site.since}
            </p>
            <h1 className="mt-3 font-display text-4xl tracking-tight sm:text-5xl">
              {aboutCopy.heading}
            </h1>
            <p className="mt-4 text-lg text-white/80">{site.tagline}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl space-y-5 text-base leading-relaxed text-ink-soft sm:text-lg">
            {aboutCopy.body.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="border-y border-accent-line/70 bg-white/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              title="Meet the Team"
              description="Our dedicated Consultants and Administration — a distributed network of Tax Professionals in select regions of the province."
            />
          </Reveal>
          <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {team.map((member, i) => (
              <Reveal
                key={`${member.name}-${member.role}`}
                delay={(Math.min(i % 3, 2) + 1) as 1 | 2 | 3}
              >
                <li className="text-center">
                  <div className="relative mx-auto aspect-square w-full max-w-[160px] overflow-hidden rounded-full bg-paper-deep">
                    <Image
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      fill
                      className="object-cover"
                      sizes="160px"
                    />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-ink">
                    {member.name}
                  </p>
                  <p className="text-xs text-ink-soft">{member.role}</p>
                  <a
                    href={`tel:${site.tollFree}`}
                    className="mt-1 block text-xs text-brand-teal hover:text-brand-teal-deep"
                  >
                    {site.tollFree}
                  </a>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Let RS2000 help save you time & money"
        body="Call 1-800-304-3986 or email sales@rs2000tax.com to book an appointment."
      />
    </>
  );
}
