import { LocalCompanies } from "@/components/seo/LocalCompanies";
import { PumpingCostCalculator } from "@/components/tools/PumpingCostCalculator";
import { directoryFor } from "@/content/local-directories";
import Link from "next/link";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import type { SeoPageContent } from "@/content/seo-pages";
import {
  breadcrumbSchema,
  faqSchema,
  servicePageSchema,
} from "@/lib/seo/schema";

function paragraphs(body: string) {
  return body.split(/\n\n+/).map((p, i) => (
    <p key={i} className="mt-3 text-[15px] leading-relaxed text-slate-700">
      {p}
    </p>
  ));
}

export function SeoPageView({ page }: { page: SeoPageContent }) {
  const directory = directoryFor(page.slug);
  const showEstimator = Boolean(directory) || page.slug === "septic-tank-pumping-cost";
  const quote = (
    <QuoteForm
      presetService={page.service}
      presetCity={page.city?.replace(/-/g, " ").replace(/\b\w/g, (c) =>
        c.toUpperCase(),
      )}
      presetState={(page.state || "AZ").toUpperCase()}
      seoPageId={page.slug}
      compact
    />
  );
  const crumbs = buildCrumbs(page);
  const schemas = [
    breadcrumbSchema(
      crumbs.map((c) => ({
        name: c.label,
        url: `${siteConfig.url}${c.href === "/" ? "" : c.href}`,
      })),
    ),
    servicePageSchema(page),
    faqSchema(page.faqs),
  ].filter(Boolean);

  return (
    <>
      <JsonLd data={schemas as object[]} />
      <div className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
        <div className={directory
          ? "mx-auto max-w-6xl px-4 py-8"
          : "mx-auto grid max-w-6xl items-start gap-8 px-4 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:py-14"}>
          <div>
            <nav className="mb-4 flex flex-wrap gap-1 text-xs text-slate-500">
              {crumbs.map((c, i) => (
                <span key={c.href} className="inline-flex items-center gap-1">
                  {i > 0 && <span>/</span>}
                  <Link href={c.href} className="hover:text-teal-800">
                    {c.label}
                  </Link>
                </span>
              ))}
            </nav>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {page.h1}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              {page.intro}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm font-semibold text-teal-800">
              {page.slug !== "septic-tank-pumping-cost" && (
                <Link href={directory ? "#estimate" : "/septic-tank-pumping-cost"} className="rounded-md border border-teal-200 bg-teal-50 px-3 py-2 hover:border-teal-600">
                  Estimate pumping cost
                </Link>
              )}
              {showEstimator && <a className="rounded-md border border-slate-300 bg-white px-3 py-2" href="#quote">Request a quote</a>}
              {page.slug === "septic-pumping" && <Link href="/service-areas" className="underline">Find local service</Link>}
              {page.pageType === "city-service" && directoryFor(page.slug.split("/").slice(0, 2).join("/")) && (
                <Link className="underline" href={crumbs[1].href + "#companies"}>Call local pumpers</Link>
              )}
            </div>
            {directory && <LocalCompanies directory={directory} slug={page.slug} />}
          </div>
          {!directory && (showEstimator ? <PumpingCostCalculator /> : quote)}
        </div>
      </div>
      {showEstimator && (
        <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 pt-8 lg:grid-cols-[1.1fr_0.9fr]">
          {directory ? <PumpingCostCalculator /> : (
            <section>
              <h2 className="text-2xl font-bold">Ask for a total you can compare</h2>
              <p className="mt-3 text-slate-700">When you call, ask whether the price includes finding the lids, opening both compartments, pumping and disposal. Ask how far the truck can park before an extra hose charge applies.</p>
              <p className="mt-3 text-slate-700">Call a company directly in <Link className="text-teal-800 underline" href="/tn/memphis">Memphis</Link> or <Link className="text-teal-800 underline" href="/tx/san-antonio">San Antonio</Link>, or request a callback for your area.</p>
            </section>
          )}
          <div>
            {directory && <p className="mb-3 text-sm text-slate-600">Prefer a callback? Requests go through our separate matching service and may reach other companies.</p>}
            {quote}
          </div>
        </div>
      )}

      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-12 lg:grid-cols-[1fr_280px]">
          <article>
            {page.sections.map((section) => (
              <section key={section.id} id={section.id} className="mb-10">
                <h2 className="text-2xl font-bold text-slate-900">
                  {section.heading}
                </h2>
                {paragraphs(section.body)}
                {section.id === "how-often" && <Link className="mt-3 inline-block font-semibold text-teal-800 underline" href="/tools/septic-pumping-frequency-calculator">Estimate your pumping interval</Link>}
                {section.id === "access" && <Link className="mt-3 inline-block font-semibold text-teal-800 underline" href="/septic-pumping">What a pumping visit includes</Link>}
              </section>
            ))}

            {page.faqs.length > 0 && (
              <section className="mb-10">
                <h2 className="text-2xl font-bold text-slate-900">
                  Frequently asked questions
                </h2>
                <div className="mt-4 space-y-4">
                  {page.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="rounded-lg border border-slate-200 bg-white p-4"
                    >
                      <summary className="cursor-pointer font-semibold text-slate-900">
                        {faq.question}
                      </summary>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        {faq.answer}
                        {/how often.*pump/i.test(faq.question) && <> <Link className="text-teal-800 underline" href="/tools/septic-pumping-frequency-calculator">Estimate your pumping interval</Link></>}
                        {/know my tank size/i.test(faq.question) && <> <Link className="text-teal-800 underline" href="/tools/septic-tank-size-calculator">Explore tank sizes for planning</Link></>}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <section className="rounded-xl bg-teal-850 bg-slate-900 px-6 py-8 text-white">
              <h2 className="text-2xl font-bold">Ready to request quotes?</h2>
              <p className="mt-2 max-w-xl text-sm text-slate-200">
                Tell us what your septic system needs and request quotes from
                providers serving your area.
              </p>
              <a
                href="#quote"
                className="mt-5 inline-flex rounded-md bg-teal-500 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-400"
              >
                {siteConfig.primaryCta}
              </a>
            </section>
          </article>

          <aside className="space-y-6">
            <nav aria-label="Homeowner tools" className="rounded-xl border border-teal-100 bg-teal-50 p-5">
              <p className="font-semibold text-slate-900">Plan your next service</p>
              <ul className="mt-3 space-y-3 text-sm font-semibold text-teal-800">
                <li><Link className="hover:underline" href="/tools/septic-pumping-frequency-calculator">Pumping frequency calculator</Link></li>
                <li><Link className="hover:underline" href="/tools/septic-tank-size-calculator">Tank size calculator</Link></li>
                <li><Link className="hover:underline" href="/tools/septic-maintenance-schedule">Maintenance checklist and reminder</Link></li>
              </ul>
            </nav>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-900">
                Related pages
              </p>
              <ul className="mt-3 space-y-2 text-sm text-teal-800">
                {page.internalLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

function buildCrumbs(page: SeoPageContent) {
  const crumbs = [{ href: "/", label: "Home" }];
  const parts = page.slug.split("/");
  const isCityPath =
    parts.length >= 2 &&
    parts[0].length === 2 &&
    (page.pageType === "city" || page.pageType === "city-service");

  if (isCityPath) {
    const label =
      (page.city || parts[1]).replace(/-/g, " ").replace(/\b\w/g, (c) =>
        c.toUpperCase(),
      );
    crumbs.push({ href: `/${parts[0]}/${parts[1]}`, label });
    if (parts[2]) {
      crumbs.push({
        href: `/${page.slug}`,
        label: page.service?.replace(/-/g, " ") || parts[2],
      });
    }
  } else {
    crumbs.push({ href: `/${page.slug}`, label: page.h1 });
  }
  return crumbs;
}
