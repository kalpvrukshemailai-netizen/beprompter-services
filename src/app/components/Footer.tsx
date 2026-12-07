import React from "react";
import { MessageSquare } from "lucide-react";
import beLogo from "@/imports/BE-logo.jpeg";
import {
  Footer02,
  type FooterColumn,
  type FooterLinkItem,
} from "@/app/components/ui/footer-02";

interface FooterProps {
  onNavigate: (page: string) => void;
}

const COLUMNS: readonly FooterColumn[] = [
  {
    title: "Services",
    href: "#services",
    page: "services",
    links: [
      { label: "Web Development", href: "#services/web-development", page: "services/web-development" },
      { label: "App Development", href: "#services/app-development", page: "services/app-development" },
      { label: "Marketing & AI Video", href: "#services/marketing", page: "services/marketing" },
      { label: "SEO Services", href: "#services/seo-services", page: "services/seo-services" },
      { label: "All Services", href: "#services", page: "services" },
      { label: "Industries", href: "#industries", page: "industries" },
    ],
  },
  {
    title: "Specialties",
    href: "#services",
    page: "services",
    links: [
      { label: "Shopify Plus & Headless", href: "#services/shopify-plus-headless", page: "services/shopify-plus-headless" },
      { label: "WooCommerce Engineering", href: "#services/woocommerce-development", page: "services/woocommerce-development" },
      { label: "Custom Web Platforms", href: "#services/custom-web-platforms", page: "services/custom-web-platforms" },
      { label: "React Native & Flutter", href: "#services/react-native-development", page: "services/react-native-development" },
      { label: "Meta Ads & Pixel CAPI", href: "#services/meta-ad-marketing", page: "services/meta-ad-marketing" },
      { label: "Technical SEO Audits", href: "#services/technical-seo-audits", page: "services/technical-seo-audits" },
    ],
  },
  {
    title: "Company",
    href: "#about",
    page: "about",
    links: [
      { label: "About", href: "#about", page: "about" },
      { label: "Portfolio", href: "#portfolio", page: "portfolio" },
      { label: "Industries", href: "#industries", page: "industries" },
      { label: "Trust & Guarantees", href: "#trust", page: "trust" },
      { label: "Security & Compliance", href: "#security", page: "security" },
      { label: "Contact", href: "#contact", page: "contact" },
    ],
  },
];

const META_LINKS: readonly FooterLinkItem[] = [
  { label: "Sitemap", href: "#sitemap", page: "sitemap" },
  { label: "Terms", href: "#terms", page: "terms" },
  { label: "Privacy", href: "#privacy-policy", page: "privacy-policy" },
  { label: "Security", href: "#security", page: "security" },
];

export function Footer({ onNavigate }: FooterProps) {
  const go = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Footer02
        brandName="BEPROMPTER"
        brandMark={
          <img
            src={beLogo}
            alt="BePrompter"
            className="size-6 rounded-md object-cover border border-white/15"
          />
        }
        description="Full-stack web platforms, mobile apps, and performance marketing built for high-growth teams."
        brandExtra={
          <div className="flex items-center gap-2 pt-1">
            <a
              href="https://www.instagram.com/beprompter.ai/"
              target="_blank"
              rel="noopener noreferrer"
              title="Instagram"
              className="w-8 h-8 rounded-lg border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>

            <a
              href="https://in.linkedin.com/company/beprompter"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
              className="w-8 h-8 rounded-lg border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>

            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              title="X"
              className="w-8 h-8 rounded-lg border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        }
        columns={COLUMNS}
        metaLinks={META_LINKS}
        copyright="© 2026 BePrompter Technology. All rights reserved."
        onNavigate={onNavigate}
      />

      <button
        onClick={() => go("contact")}
        title="Consultation"
        aria-label="Open consultation contact page"
        className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-white text-blue-600 shadow-xl flex items-center justify-center cursor-pointer border border-black/10 transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      >
        <MessageSquare size={20} className="fill-current text-blue-600" aria-hidden="true" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white motion-safe:animate-pulse" />
      </button>
    </>
  );
}
