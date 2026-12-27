import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Phone } from "lucide-react";

import { Skeleton } from "@/components/site/Decor";
import { courses, site } from "@/lib/site-data";

const description =
  "Chemistry courses at Vishnoi Chemistry Classes, Lucknow: NEET-UG, IIT-JEE, Class XI–XII boards and the GSV Combined Objective Test series.";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses — Vishnoi Chemistry Classes, Lucknow" },
      { name: "description", content: description },
      { property: "og:title", content: "Courses — Vishnoi Chemistry Classes" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CoursesPage,
});

function CoursesPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="hex-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <Skeleton className="pointer-events-none absolute -right-10 top-8 hidden w-96 text-primary/15 md:block" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
          <p className="eyebrow">Courses</p>
          <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-[1.05] sm:text-6xl">
            Find the Chemistry track that fits your <span className="italic text-primary">goal</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Every course is taught at our Hazratganj centre under {site.mentor}. For batch details
            and admissions, please call us.
          </p>
          <nav aria-label="Courses on this page" className="mt-8 flex flex-wrap gap-2">
            {courses.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="rounded-full border-2 border-ink bg-card px-4 py-2 text-sm font-bold transition-colors hover:bg-sun"
              >
                {c.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="space-y-8">
          {courses.map((c, i) => (
            <article
              key={c.id}
              id={c.id}
              className="grid gap-8 rounded-[2rem] border border-border bg-card p-7 shadow-card sm:p-10 lg:grid-cols-[1fr_1fr] lg:gap-14"
            >
              <div>
                <div className="flex items-center gap-4">
                  <span className="font-display text-5xl font-semibold text-primary/25" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full bg-sun px-3 py-1 text-xs font-extrabold tracking-wider text-accent-foreground">
                    {c.audience}
                  </span>
                </div>
                <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">{c.title}</h2>
                <p className="mt-3 text-lg font-semibold">{c.summary}</p>
                <p className="mt-4 text-muted-foreground">{c.description}</p>
              </div>
              <div className="rounded-2xl bg-background p-6">
                <h3 className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-primary">
                  What you'll work on
                </h3>
                <ul className="mt-4 space-y-3">
                  {c.focus.map((f) => (
                    <li key={f} className="flex gap-3">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                        <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>

      <section className="bg-sun">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 py-16 sm:px-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-4xl font-semibold text-accent-foreground sm:text-5xl">
              Not sure which course to choose?
            </h2>
            <p className="mt-3 text-lg text-accent-foreground/80">
              Call us and we'll help you pick the right track.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {site.phones.map((p) => (
              <a
                key={p.href}
                href={p.href}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3.5 font-bold text-ink-foreground transition-transform hover:-translate-y-0.5"
              >
                <Phone className="size-4" aria-hidden="true" />
                {p.label}
              </a>
            ))}
            <Link
              to="/"
              hash="admissions"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3.5 font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Admission enquiry <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
