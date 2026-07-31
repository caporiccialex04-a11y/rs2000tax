import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { industryLinks } from "@/lib/content";

export const metadata: Metadata = {
  title: "Industry Links & Organizations",
  description:
    "RS2000 Tax Consultants industry and partnership links for the trucking community and related organizations.",
};

export default function IndustryLinksPage() {
  return (
    <>
      <section className="bg-ink px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="animate-fade-up font-display text-4xl tracking-tight sm:text-5xl">
            Industry Links & Organizations
          </h1>
          <p className="animate-fade-up-delay mt-5 max-w-3xl text-lg text-white/75">
            {industryLinks.intro}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            title="Partners & organizations"
            description={industryLinks.note}
          />
        </Reveal>
        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {industryLinks.partners.map((partner, i) => (
            <Reveal
              key={partner.name}
              delay={(Math.min(i % 3, 2) + 1) as 1 | 2 | 3}
            >
              <li className="flex h-full flex-col items-center justify-center border border-accent-line bg-white px-3 py-6 text-center">
                <div className="relative mb-3 flex h-16 w-full items-center justify-center">
                  <Image
                    src={partner.image}
                    alt={`${partner.name} logo`}
                    width={180}
                    height={80}
                    className="max-h-16 w-auto object-contain"
                  />
                </div>
                <p className="text-xs font-medium text-ink-soft">
                  {partner.name}
                </p>
              </li>
            </Reveal>
          ))}
        </ul>
        <Reveal>
          <p className="mt-12 text-sm text-ink-soft">
            Trucking Industry Tax Tips/Tricks downloads from the original site
            are not reproduced here.{" "}
            <span className="font-medium text-ink/70">
              [ADD DOWNLOADABLE RESOURCES]
            </span>
          </p>
        </Reveal>
      </section>

      <CtaBand title="Interested in partnering with RS2000?" />
    </>
  );
}
