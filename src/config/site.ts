export const siteConfig = {
  name: "Septic Pumping Quote",
  domain: "septicpumpingquote.com",
  url: "https://www.septicpumpingquote.com",
  tagline: "Plan septic maintenance, estimate costs and request local quotes.",
  description:
    "Estimate septic pumping costs, plan maintenance and find local service. Call listed companies directly in select cities or request a quote.",
  primaryCta: "Get Septic Quotes",
  secondaryCta: "Find Septic Service Near You",
  email: "hello@septicpumpingquote.com",
  brandColor: "#0F766E",
  brandColorDark: "#115E59",
  accentColor: "#1D4ED8",
} as const;

export const adminNav = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/leads", label: "Leads" },
  { href: "/admin/seo", label: "SEO Performance" },
  { href: "/admin/pages", label: "Pages" },
  { href: "/admin/keywords", label: "Keywords" },
  { href: "/admin/locations", label: "Locations" },
  { href: "/admin/providers", label: "Providers" },
  { href: "/admin/routing", label: "Lead Routing" },
  { href: "/admin/analytics", label: "Analytics" },
  { href: "/admin/settings", label: "Settings" },
] as const;
