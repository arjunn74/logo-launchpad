import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpenCheck,
  ClipboardCheck,
  FlaskConical,
  MapPin,
  MessagesSquare,
  NotebookPen,
  Phone,
  Quote,
  Snowflake,
  Star,
  UserRound,
} from "lucide-react";

import { Benzene, Skeleton, Sunburst } from "@/components/site/Decor";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { rating, reviews, site } from "@/lib/site-data";

const description =
  "Chemistry coaching in Hazratganj, Lucknow since 1999 with Dr. R.K. Vishnoi — NEET-UG, IIT-JEE, Class XI–XII boards and the GSV COT test series.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vishnoi Chemistry Classes, Lucknow — NEET, IIT-JEE & Board Chemistry" },
      { name: "description", content: description },
      { property: "og:title", content: "Vishnoi Chemistry Classes, Lucknow" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const programmes = [
  {
    id: "neet-ug",
    code: "NEET",
    title: "NEET-UG Chemistry",
    text: "NCERT-driven Inorganic, Organic and Physical Chemistry, from the basics to NTA exam level.",
  },
  {
    id: "iit-jee",
    code: "JEE",
    title: "IIT-JEE Chemistry",
    text: "In-depth Chemistry for JEE Main and Advanced, with problem-solving sessions and mock assessments.",
  },
  {
    id: "boards",
    code: "XI–XII",
    title: "Class XI–XII Boards",
    text: "Structured syllabus coverage and exam-oriented practice for CBSE, ICSE/ISC and other boards.",
  },
] as const;

const support = [
  {
    icon: BookOpenCheck,
    title: "NCERT line-by-line mastery",
    text: "Physical, Organic and Inorganic Chemistry taught in step with the NCERT text.",
  },
  {
    icon: MessagesSquare,
    title: "Dedicated doubt clearing",
    text: "Sessions set aside for doubts, so no question is left behind.",
  },
  {
    icon: ClipboardCheck,
    title: "Regular mock tests",
    text: "Frequent assessments that keep preparation honest and exam-ready.",
  },
  {
    icon: NotebookPen,
    title: "Comprehensive study material",
    text: "Updated study material, with access to a reference library.",
  },
  {
    icon: UserRound,
    title: "Personal attention",
    text: "Counselling for stress and career choices, and periodic parent-teacher meetings.",
  },
  {
    icon: Snowflake,
    title: "AC classrooms",
    text: "Air-conditioned classrooms, centrally located in Hazratganj.",
  },
] as const;

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="hex-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:pb-28 lg:pt-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-sun px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-accent-foreground">
              Trusted since 1999 • Hazratganj, Lucknow
            </p>
            <h1 className="mt-5 text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
              Master{" "}
              <span className="relative inline-block italic text-primary">
                Chemistry
                <span className="absolute inset-x-0 -bottom-1 -z-10 h-3 rounded-full bg-sun" aria-hidden="true" />
              </span>{" "}
              for NEET, JEE &amp; Boards in Lucknow
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Deep conceptual clarity in Physical, Organic and Inorganic Chemistry — taught from the
              bottom to the top by {site.mentor}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#admissions"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-bold text-primary-foreground shadow-lift transition-transform hover:-translate-y-0.5"
              >
                Admission enquiry <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-sun px-6 py-3.5 text-base font-bold text-accent-foreground transition-transform hover:-translate-y-0.5"
              >
                Explore courses
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
              {site.phones.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className="inline-flex items-center gap-2 hover:text-primary">
                    <Phone className="size-4 text-primary" aria-hidden="true" />
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-md" aria-hidden="true">
            <Sunburst className="spin-slow absolute inset-0 size-full text-primary" />
            <div className="absolute inset-[17%] grid place-items-center rounded-full border-4 border-ink bg-sun">
              <div className="text-center">
                <Benzene className="mx-auto size-24 text-ink sm:size-28" />
                <p className="mt-2 font-display text-2xl font-semibold italic text-ink sm:text-3xl">
                  C<sub>6</sub>H<sub>6</sub>
                </p>
              </div>
            </div>
            <span className="absolute -left-2 top-8 rotate-[-8deg] rounded-full border-2 border-ink bg-card px-4 py-2 text-sm font-extrabold shadow-card">
              NEET-UG
            </span>
            <span className="absolute -right-1 top-1/3 rotate-[6deg] rounded-full border-2 border-ink bg-card px-4 py-2 text-sm font-extrabold shadow-card">
              IIT-JEE
            </span>
            <span className="absolute bottom-6 left-6 rotate-[4deg] rounded-full border-2 border-ink bg-card px-4 py-2 text-sm font-extrabold shadow-card">
              XI–XII Boards
            </span>
          </div>
        </div>
      </section>

      {/* Institute */}
      <section id="about" className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">The institute</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              Chemistry, and only Chemistry, since 1999.
            </h2>
          </div>
          <div className="space-y-5 text-lg text-muted-foreground">
            <p>
              {site.name} is a long-standing Chemistry coaching institute in Hazratganj, Lucknow.
              Established in 1999, it is among the most experienced Chemistry tutorials in the city.
            </p>
            <p>
              The institute focuses exclusively on building deep conceptual clarity in Chemistry —
              Physical, Organic and Inorganic, with line-by-line NCERT alignment — for both board
              examinations and national entrance tests.
            </p>
          </div>
        </div>
      </section>

      {/* Mentor */}
      <section id="mentor" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink p-8 text-ink-foreground sm:p-14">
          <Skeleton className="pointer-events-none absolute -right-6 -top-4 w-72 text-ink-foreground/10" />
          <Skeleton className="pointer-events-none absolute -bottom-6 left-1/3 w-56 rotate-12 text-ink-foreground/10" />
          <div className="relative grid gap-10 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-14">
            <div className="relative size-36 shrink-0 sm:size-44" aria-hidden="true">
              <Sunburst className="absolute inset-0 size-full text-primary" />
              <div className="absolute inset-[18%] grid place-items-center rounded-full bg-sun font-display text-4xl font-bold text-ink sm:text-5xl">
                RKV
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-sun">Your teacher</p>
              <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">{site.mentor}</h2>
              <p className="mt-5 max-w-2xl text-lg text-ink-foreground/75">
                Dr. Rishi Kumar Vishnoi brings more than 25 years of teaching experience to every
                class. Affiliated with the Department of Chemistry, University of Lucknow, he is
                also an active researcher in organic and medicinal chemistry.
              </p>
              <p className="mt-4 max-w-2xl text-lg text-ink-foreground/75">
                His teaching philosophy is simple: take each concept from the bottom to the top,
                in step with NCERT, until it is crystal clear. He is also a core Chemistry faculty
                member of GSV Coaching Institute, at the same Pratap Bhawan centre.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2 text-sm font-bold">
                {["25+ years teaching", "University of Lucknow", "GSV Coaching Institute faculty"].map((t) => (
                  <li key={t} className="rounded-full border border-ink-foreground/25 px-4 py-1.5">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Programmes */}
      <section id="programmes" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">What we teach</p>
            <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">Three goals, one subject</h2>
          </div>
          <Link to="/courses" className="inline-flex items-center gap-2 font-bold text-primary hover:underline">
            All course details <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {programmes.map((p) => (
            <Link
              key={p.id}
              to="/courses"
              hash={p.id}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-card transition-transform hover:-translate-y-1"
            >
              <span className="inline-flex w-fit rounded-full bg-sun px-3 py-1 text-xs font-extrabold tracking-wider text-accent-foreground">
                {p.code}
              </span>
              <h3 className="mt-5 text-2xl font-semibold">{p.title}</h3>
              <p className="mt-3 flex-1 text-muted-foreground">{p.text}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary">
                Read more
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Test series */}
      <section id="test-series" className="bg-sun">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="eyebrow">Test series</p>
            <h2 className="mt-4 text-4xl font-semibold text-accent-foreground sm:text-5xl">
              GSV Combined Objective Test (COT) Series
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-accent-foreground/80">
              A joint test series for NEET-UG aspirants, offered in both CBT (computer-based) and
              pen-paper modes — complete with question paper solutions and rank analysis.
            </p>
            <Link
              to="/courses"
              hash="gsv-cot"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-bold text-ink-foreground transition-transform hover:-translate-y-0.5"
            >
              About the test series <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid size-40 place-items-center rounded-full border-4 border-ink bg-card sm:size-52" aria-hidden="true">
            <FlaskConical className="size-20 text-primary sm:size-24" strokeWidth={1.5} />
          </div>
        </div>
      </section>

      {/* Teaching support */}
      <section id="support" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <p className="eyebrow">Why choose us</p>
        <h2 className="mt-4 max-w-2xl text-4xl font-semibold sm:text-5xl">
          Everything a Chemistry student needs
        </h2>
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {support.map((s) => (
            <div key={s.title} className="flex gap-5 border-t-2 border-ink pt-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                <s.icon className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="border-y border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Student reviews</p>
              <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">In our students' words</h2>
            </div>
            <div className="flex items-center gap-4 rounded-2xl border-2 border-ink bg-sun px-5 py-3">
              <span className="font-display text-5xl font-semibold leading-none text-accent-foreground">
                {rating.score}
              </span>
              <span className="text-sm font-semibold text-accent-foreground">
                <span className="flex gap-0.5 text-primary" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((n) => (
                    <Star key={n} className="size-4 fill-current" />
                  ))}
                </span>
                <span className="mt-1 block">
                  out of {rating.outOf} · {rating.count} ratings on {rating.source}
                </span>
              </span>
            </div>
          </div>
          <ul className="mt-10 columns-1 gap-6 md:columns-2 lg:columns-3">
            {reviews.map((r) => (
              <li
                key={r.name}
                className="mb-6 break-inside-avoid rounded-3xl border border-border bg-background p-7"
              >
                <Quote className="size-7 text-primary" aria-hidden="true" />
                <blockquote className="mt-4 font-display text-xl leading-snug">“{r.text}”</blockquote>
                <p className="mt-5 text-sm font-bold">
                  {r.name} <span className="font-medium text-muted-foreground">· 5.0 / 5 on Justdial</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Admissions */}
      <section id="admissions" className="relative overflow-hidden">
        <div className="hex-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Admissions &amp; contact</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              Come and see a class for yourself.
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Call us to ask about admissions, or visit the institute in Hazratganj.
            </p>
            <ul className="mt-8 space-y-3">
              {site.phones.map((p) => (
                <li key={p.href}>
                  <a
                    href={p.href}
                    className="group flex items-center gap-4 rounded-2xl border-2 border-ink bg-card px-5 py-4 transition-colors hover:bg-sun"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                      <Phone className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Call for enquiry
                      </span>
                      <span className="block font-display text-2xl font-semibold">{p.label}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <address className="mt-6 flex gap-4 rounded-2xl bg-sun-soft p-5 not-italic">
              <MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
              <span className="font-medium">
                {site.addressLines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </span>
            </address>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
