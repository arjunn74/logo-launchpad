import { Link } from "@tanstack/react-router";
import { MapPin, Phone } from "lucide-react";

import logo from "@/assets/vchem-classes-logo.png.asset.json";
import { site } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <img
            src={logo.url}
            alt="V Chem Classes — A Motivator Institute"
            width={180}
            height={84}
            loading="lazy"
            className="h-20 w-auto rounded-lg bg-card p-1.5"
          />
          <p className="mt-5 max-w-xs text-sm text-ink-foreground/70">
            Chemistry coaching in Lucknow since 1999 — NEET-UG, IIT-JEE and Class XI–XII boards with {site.mentor}.
          </p>
        </div>
        <div>
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-sun">Visit</h2>
          <address className="mt-4 flex gap-3 text-sm not-italic text-ink-foreground/85">
            <MapPin className="mt-0.5 size-4 shrink-0 text-sun" aria-hidden="true" />
            <span>
              {site.addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </span>
          </address>
        </div>
        <div>
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-sun">Enquiries</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {site.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="inline-flex items-center gap-3 font-semibold hover:text-sun">
                  <Phone className="size-4 text-sun" aria-hidden="true" />
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-4 text-sm text-ink-foreground/70">
            <Link to="/" className="hover:text-sun">
              Home
            </Link>
            <Link to="/courses" className="hover:text-sun">
              Courses
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10 py-5 text-center text-xs text-ink-foreground/55">
        © {site.name}, Lucknow
      </div>
    </footer>
  );
}
