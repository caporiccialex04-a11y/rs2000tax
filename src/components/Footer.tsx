import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="mt-auto bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <Image
            src="/images/logo.webp"
            alt={`${site.name} logo`}
            width={180}
            height={68}
            className="h-14 w-auto"
          />
          <p className="mt-4 max-w-sm font-display text-lg leading-snug text-white/90">
            {site.tagline}
          </p>
          <p className="mt-3 text-sm text-white/65">
            Servicing {site.serviceArea} since {site.since}!
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-white/55">
            Explore
          </h2>
          <ul className="mt-4 space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-white/80 transition hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-white/55">
            {site.address.label}
          </h2>
          <address className="mt-4 not-italic text-sm leading-relaxed text-white/80">
            {site.address.line1}
            <br />
            {site.address.line2}
          </address>
          <p className="mt-4 space-y-1 text-sm text-white/80">
            <a className="block hover:text-white" href={`tel:${site.tollFree}`}>
              Toll-Free: {site.tollFree}
            </a>
            <a className="block hover:text-white" href={`tel:${site.phone}`}>
              Telephone: {site.phone}
            </a>
            <a className="block hover:text-white" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
          <p className="mt-3 text-xs text-white/45">
            Hours: {site.hoursPlaceholder}
          </p>
          <div className="mt-5 flex gap-4 text-sm">
            <a
              href={site.social.facebook}
              className="text-white/70 hover:text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
            <a
              href={site.social.twitter}
              className="text-white/70 hover:text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              Twitter
            </a>
            <a
              href={site.social.linkedin}
              className="text-white/70 hover:text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            All rights reserved © {new Date().getFullYear()} {site.legalName}
          </p>
          <p>Fax: {site.fax}</p>
        </div>
      </div>
    </footer>
  );
}
