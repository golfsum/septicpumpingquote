"use client";

import { usePathname } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StickyMobileCta } from "@/components/layout/StickyMobileCta";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  const standalone = ["/about", "/contact", "/privacy", "/terms", "/providers", "/service-areas"];
  const quoteHref = pathname.startsWith("/tools") || standalone.includes(pathname)
    ? "/#quote"
    : "#quote";

  return (
    <div className="flex min-h-full flex-col pb-20 md:pb-0">
      <Header quoteHref={quoteHref} />
      <main className="flex-1">{children}</main>
      <Footer />
      <StickyMobileCta quoteHref={quoteHref} />
    </div>
  );
}
