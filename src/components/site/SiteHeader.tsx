import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";

import logo from "@/assets/vchem-classes-logo.png.asset.json";
import { site } from "@/lib/site-data";

const navLink =
  "rounded-full px-3 py-2 text-sm font-semibold text-foreground/75 transition-colors hover:text-foreground data-[status=active]:bg-accent data-[status=active]:text-accent-foreground";

export function SiteHeader() {
  const phone = site.phones[0];
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label={`${site.name} home`}>
          <img
            src={logo.url}
            alt="V Chem Classes — A Motivator Institute"
            width={140}
            height={64}
            fetchPriority="high"
            className="h-12 w-auto shrink-0 rounded-md bg-card p-1 shadow-xs sm:h-14"
          />
          <span className="hidden min-w-0 flex-col leading-tight md:flex">
            <span className="font-display text-lg font-semibold">{site.name}</span>
            <span className="text-xs text-muted-foreground">Hazratganj, Lucknow</span>
          </span>
        </Link>
        <nav className="flex shrink-0 items-center gap-1" aria-label="Main">
          <Link to="/" activeOptions={{ exact: true, includeHash: false }} className={navLink}>
            Home
          </Link>
          <Link to="/courses" className={navLink}>
            Courses
          </Link>
          <a
            href={phone.href}
            className="ml-1 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground shadow-lift transition-transform hover:-translate-y-0.5"
          >
            <Phone className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">{phone.label}</span>
            <span className="sm:hidden">Call</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
