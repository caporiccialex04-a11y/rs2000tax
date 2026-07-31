import Link from "next/link";
import { site } from "@/lib/content";

type Props = {
  title: string;
  body?: string;
};

export function CtaBand({ title, body }: Props) {
  return (
    <section className="relative overflow-hidden bg-brand-blue-deep text-white">
      <div className="texture-grain absolute inset-0 opacity-40" aria-hidden />
      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl tracking-tight sm:text-4xl">
            {title}
          </h2>
          {body ? <p className="mt-3 text-white/80">{body}</p> : null}
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={`tel:${site.tollFree}`}
            className="rounded-md bg-white px-5 py-3 text-sm font-semibold text-brand-blue-deep transition hover:bg-paper"
          >
            Call {site.tollFree}
          </a>
          <Link
            href="/contact-us"
            className="rounded-md border border-white/40 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
