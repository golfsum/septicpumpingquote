"use client";

import type { LocalDirectory } from "@/content/local-directories";
import { trackClientEvent } from "@/lib/attribution/client";

export function LocalCompanies({ directory, slug }: { directory: LocalDirectory; slug: string }) {
  return (
    <section aria-label="Local pumping companies" id="companies" className="mt-6">
      <div className="grid gap-4 md:grid-cols-2">
        {directory.companies.map((company) => {
          const context = { market: slug, company: company.name };
          return (
            <article key={company.url} className="flex flex-col rounded-xl border border-teal-900/15 bg-white p-5 shadow-sm">
              <p className="text-sm font-semibold text-teal-800">{company.area}</p>
              <h2 className="mt-1 text-xl font-bold text-slate-900">{company.name}</h2>
              <p className="mt-2 mb-5 grow text-sm leading-relaxed text-slate-600">{company.services}</p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a href={"tel:+1" + company.phone.replace(/\D/g, "")}
                  onClick={() => trackClientEvent("directory_call_click", context)}
                  aria-label={"Call " + company.name + " at " + company.phone}
                  className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-3 text-sm font-bold text-white hover:bg-teal-800">
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                    <path d="M4 3h4l2 5-3 2a16 16 0 0 0 7 7l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 2 5q0-2 2-2Z"/>
                  </svg>
                  {company.phone}
                </a>
                <a href={company.url} onClick={() => trackClientEvent("directory_website_click", context)}
                  aria-label={"Visit " + company.name}
                  className="py-2 text-sm font-semibold text-teal-800 underline underline-offset-4">Company website</a>
              </div>
            </article>
          );
        })}
      </div>
      <p className="mt-3 text-sm text-slate-600">
        Public listings from company websites, checked December 12, 2026. Confirm your ZIP, current permits, price and availability directly.
        Listings do not imply a partnership or endorsement.
      </p>
      <div className="mt-5 rounded-lg border-l-4 border-teal-600 bg-teal-50 px-4 py-3 text-sm text-teal-950">
        <a className="font-bold underline underline-offset-4" href={directory.county.url}>{directory.county.label}</a>
        <p className="mt-1">{directory.county.note}</p>
      </div>
    </section>
  );
}
