import Link from "next/link";
import { siteConfig } from "@/config/site";

const nav = [
  { href: "/septic-pumping", label: "Pumping" },
  { href: "/septic-repair", label: "Repair" },
  { href: "/emergency-septic-service", label: "Emergency" },
  { href: "/septic-inspection", label: "Inspection" },
  { href: "/service-areas", label: "Service areas" },
  { href: "/tools", label: "Free tools" },
];

export function Header({ quoteHref }: { quoteHref: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="min-w-0">
          <span className="block text-lg font-bold tracking-tight text-slate-900">
            {siteConfig.name}
          </span>
          <span className="hidden text-xs text-slate-500 sm:block">
            Costs, maintenance & local service
          </span>
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-medium text-slate-700 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-teal-800"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href={quoteHref}
          className="shrink-0 rounded-md bg-teal-700 px-3 py-2 text-sm font-semibold text-white hover:bg-teal-800"
        >
          {siteConfig.primaryCta}
        </Link>
      </div>
      <nav aria-label="Quick links" className="flex justify-center gap-5 border-t border-slate-100 py-2 text-sm font-semibold text-teal-800 lg:hidden">
        <Link href="/septic-tank-pumping-cost">Pumping costs</Link>
        <Link href="/service-areas">Service areas</Link>
        <Link href="/tools">Free tools</Link>
      </nav>
    </header>
  );
}
