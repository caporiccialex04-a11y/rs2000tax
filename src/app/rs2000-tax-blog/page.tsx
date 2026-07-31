import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import blogPosts from "@/lib/blog-posts.json";

export const metadata: Metadata = {
  title: "RS2000 Tax Blog | Tax Tips and Tricks",
  description:
    "Keeping you informed with Tax Tips/Tricks & Important Updates for truckers, owner-operators, and small business.",
};

function formatDate(pubDate: string) {
  const d = new Date(pubDate);
  if (Number.isNaN(d.getTime())) return pubDate;
  return d.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  return (
    <>
      <section className="bg-ink px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="animate-fade-up font-display text-4xl tracking-tight sm:text-5xl">
            RS2000 &ldquo;Did You Know&rdquo; Tax Blog
          </h1>
          <p className="animate-fade-up-delay mt-5 max-w-3xl text-lg text-white/75">
            Keeping you informed with Tax Tips/Tricks & Important Updates.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            title="Latest posts"
            description="Titles and excerpts from the RS2000 Tax Blog. Full article bodies can be migrated post-by-post as needed."
          />
        </Reveal>
        <ul className="mt-12 space-y-5">
          {blogPosts.map((post, i) => (
            <Reveal key={post.slug} delay={(Math.min(i % 3, 2) + 1) as 1 | 2 | 3}>
              <li className="border border-accent-line bg-white/80 p-6 transition hover:border-brand-teal/40">
                <article>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-teal">
                    {formatDate(post.pubDate)}
                  </p>
                  <h2 className="mt-2 font-display text-2xl text-ink">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    {post.description}
                  </p>
                  <p className="mt-4 text-xs text-ink/55">
                    Source: rs2000tax.com/rs2000-tax-blog/{post.slug}
                  </p>
                </article>
              </li>
            </Reveal>
          ))}
        </ul>
        <Reveal>
          <p className="mt-10 text-sm text-ink-soft">
            <span className="font-medium text-ink/70">
              [ADD FULL BLOG ARTICLE MIGRATION]
            </span>{" "}
            — listings above use RSS titles/excerpts from the live site; full
            post pages were not migrated in this rebuild.
          </p>
        </Reveal>
      </section>
    </>
  );
}
