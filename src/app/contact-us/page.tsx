import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { contactCopy, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact Us | In-Home or Office Consultation",
  description:
    "Contact RS2000 Tax Consultants for tax planning and preparation. Telephone (519) 474-7776, Toll-Free 1-800-304-3986, Ontario Head Office in Komoka.",
};

export default function ContactPage() {
  const mapQuery = encodeURIComponent(
    `${site.address.line1}, ${site.address.line2}`,
  );

  return (
    <>
      <section className="bg-ink px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="animate-fade-up font-display text-4xl tracking-tight sm:text-5xl">
            {contactCopy.heading}
          </h1>
          <p className="animate-fade-up-delay mt-5 max-w-3xl text-lg text-white/75">
            {contactCopy.intro}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Contact Info" title="Get in touch" />
            <dl className="mt-8 space-y-5 text-sm">
              <div>
                <dt className="font-semibold text-ink">Telephone</dt>
                <dd>
                  <a
                    className="text-brand-blue hover:text-brand-blue-deep"
                    href={`tel:${site.phone}`}
                  >
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">Toll-Free</dt>
                <dd>
                  <a
                    className="text-brand-blue hover:text-brand-blue-deep"
                    href={`tel:${site.tollFree}`}
                  >
                    {site.tollFree}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">Fax</dt>
                <dd className="text-ink-soft">{site.fax}</dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">Email</dt>
                <dd>
                  <a
                    className="text-brand-blue hover:text-brand-blue-deep"
                    href={`mailto:${site.email}`}
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">{site.address.label}</dt>
                <dd className="text-ink-soft">
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">Business Hours</dt>
                <dd className="font-medium text-ink/70">
                  {site.hoursPlaceholder}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">Service Area</dt>
                <dd className="text-ink-soft">
                  Servicing Windsor to Ottawa since {site.since}!
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-4 text-sm">
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-teal hover:text-brand-teal-deep"
              >
                Facebook
              </a>
              <a
                href={site.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-teal hover:text-brand-teal-deep"
              >
                Twitter
              </a>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-teal hover:text-brand-teal-deep"
              >
                LinkedIn
              </a>
            </div>
          </Reveal>

          <Reveal delay={2}>
            <div className="border border-accent-line bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl text-ink">
                {contactCopy.formHeading}
              </h2>
              <p className="mt-2 text-sm text-ink-soft">
                {contactCopy.formNote}
              </p>
              <div className="mt-6">
                <ContactForm variant="contact" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-accent-line/70 bg-white/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              title="Find our Ontario Head Office"
              description={`${site.address.line1}, ${site.address.line2}`}
            />
          </Reveal>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="overflow-hidden border border-accent-line">
                <Image
                  src="/images/office-map.webp"
                  alt="RS2000 Tax Komoka Office Map"
                  width={800}
                  height={640}
                  className="h-auto w-full object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={2}>
              <div className="min-h-[320px] overflow-hidden border border-accent-line bg-paper">
                <iframe
                  title="RS2000 Tax Consultants location map"
                  src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                  className="h-full min-h-[320px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Careers"
            title={contactCopy.careersHeading}
            description={contactCopy.careersBody}
          />
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent("RS2000 Careers — Resume")}`}
            className="mt-8 inline-flex rounded-md bg-brand-blue px-5 py-3 text-sm font-semibold text-white hover:bg-brand-blue-deep"
          >
            Send your resume
          </a>
        </Reveal>
      </section>
    </>
  );
}
