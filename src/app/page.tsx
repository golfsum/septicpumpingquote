import type { Metadata } from "next";
import Link from "next/link";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { SERVICE_OPTIONS } from "@/config/services";
import { getPublishedLocations } from "@/config/locations";
import { organizationSchema, websiteSchema } from "@/lib/seo/schema";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: siteConfig.url, siteName: siteConfig.name, type: "website" },
};

const howItWorks = [
  {
    title: "Start with your ZIP code",
    body: "Tell us where the job is, what septic service you need, and how soon you need help.",
  },
  {
    title: "Share the job details once",
    body: "Add the details that can help independent septic professionals serving your area evaluate the request.",
  },
  {
    title: "Compare provider responses",
    body: "Providers may contact you with availability and pricing so you can compare options before choosing who to hire.",
  },
];

const problems = [
  "Sewage backing up into drains",
  "Alarm sounding on the control panel",
  "Standing water near the drain field",
  "Strong odors around the tank or yard",
  "Overdue pumping or unknown tank history",
  "Home sale inspection requirements",
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={[organizationSchema(), websiteSchema()]} />
      <section className="relative overflow-hidden border-b border-slate-200">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 10% 0%, #ccfbf1 0%, transparent 55%), radial-gradient(ellipse 60% 50% at 90% 10%, #dbeafe 0%, transparent 50%), linear-gradient(180deg, #f8fafc 0%, #ffffff 70%)",
          }}
        />
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:py-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-teal-800">
              {siteConfig.name}
            </p>
            <h1 className="mt-3 max-w-xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Find septic service and estimate pumping costs
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600">
              Check a pumping price range without sharing your phone number. For a local quote, start with your ZIP code.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
              <Link className="rounded-md bg-teal-700 px-4 py-3 text-white hover:bg-teal-800" href="/septic-tank-pumping-cost">Estimate pumping cost</Link>
              <Link className="rounded-md border border-teal-800 bg-white px-4 py-3 text-teal-800" href="/service-areas">Browse service areas</Link>
            </div>
            <p className="mt-5 text-slate-700">
              Call local companies directly in <Link className="font-semibold text-teal-800 underline" href="/tn/memphis">Memphis, TN</Link> or <Link className="font-semibold text-teal-800 underline" href="/tx/san-antonio">San Antonio, TX</Link>.
            </p>
          </div>
          <QuoteForm seoPageId="home" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-bold text-slate-900">Choose the septic service you need</h2>
        <p className="mt-2 max-w-2xl text-slate-600">
          Start with the job you need. Each service page explains what can affect the work and includes the same quote request process.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_OPTIONS.slice(0, 6).map((s) => (
            <Link
              key={s.slug}
              href={`/${s.slug}`}
              className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-teal-600"
            >
              <h3 className="font-semibold text-slate-900">{s.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {s.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-bold text-slate-900">How the quote request works</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {howItWorks.map((item, i) => (
              <div key={item.title}>
                <p className="text-sm font-bold text-teal-700">Step {i + 1}</p>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Why compare septic service options
            </h2>
            <p className="mt-3 text-slate-600 leading-relaxed">
              Septic work varies by tank access, system type, urgency, soil conditions, and the exact service required. Comparing responses can help you understand availability and pricing before choosing a provider.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-slate-700">
              <li>• Submit the job details once</li>
              <li>• Independent providers, not our employees</li>
              <li>• Useful for routine pumping and urgent septic problems</li>
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Common septic problems
            </h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {problems.map((p) => (
                <li
                  key={p}
                  className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"
                >
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-teal-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-bold">Popular service areas</h2>
          <p className="mt-2 max-w-2xl text-teal-100">
            Browse location-specific septic service information and start a quote request for your area.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {getPublishedLocations().map((loc) => (
              <Link
                key={loc.slug}
                href={`/${loc.stateSlug}/${loc.slug}`}
                className="rounded-md bg-white/10 px-4 py-2 text-sm font-medium hover:bg-white/20"
              >
                {loc.name}, {loc.state}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-bold text-slate-900">
          Cost & maintenance resources
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Link
            href="/septic-tank-pumping-cost"
            className="rounded-xl border border-slate-200 p-5 hover:border-teal-600"
          >
            <h3 className="font-semibold">Septic tank pumping cost</h3>
            <p className="mt-2 text-sm text-slate-600">
              Estimate a national range based on capacity and any extra charges.
            </p>
          </Link>
          {[
            ["/tools/septic-pumping-frequency-calculator", "Pumping frequency calculator", "See how tank size and household use affect service timing."],
            ["/tools/septic-tank-size-calculator", "Tank size calculator", "Explore a capacity range for your household."],
            ["/tools/septic-maintenance-schedule", "Maintenance schedule", "Save a service reminder to your calendar."],
            ["/septic-pumping", "Septic pumping guide", "Check what a visit includes and how to prepare."],
          ].map(([href, title, summary]) => (
            <Link key={href} href={href} className="rounded-xl border border-slate-200 p-5 hover:border-teal-600">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-slate-600">{summary}</p>
            </Link>
          ))}
          <Link
            href="/signs-septic-tank-is-full"
            className="rounded-xl border border-slate-200 p-5 hover:border-teal-600"
          >
            <h3 className="font-semibold">Signs your septic tank is full</h3>
            <p className="mt-2 text-sm text-slate-600">
              Warning signs homeowners should not ignore.
            </p>
          </Link>
        </div>
      </section>

      <section className="bg-slate-50 border-t border-slate-200">
        <div className="mx-auto max-w-3xl px-4 py-14 text-center">
          <h2 className="text-2xl font-bold text-slate-900">
            Ready to request septic service quotes?
          </h2>
          <p className="mt-2 text-slate-600">
            Start with your ZIP code and service need. There is no obligation to hire a provider.
          </p>
          <a
            href="#quote"
            className="mt-6 inline-flex rounded-md bg-teal-700 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-800"
          >
            {siteConfig.primaryCta}
          </a>
        </div>
      </section>
    </>
  );
}
