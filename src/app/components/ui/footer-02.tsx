"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/app/components/ui/utils";

export interface FooterLinkItem {
  label: string;
  href: string;
  page?: string;
}

export interface FooterColumn {
  title: string;
  href: string;
  page?: string;
  links: readonly FooterLinkItem[];
}

export interface Footer02Props {
  brandName?: string;
  brandMark?: React.ReactNode;
  description?: string;
  brandExtra?: React.ReactNode;
  columns?: readonly FooterColumn[];
  metaLinks?: readonly FooterLinkItem[];
  copyright?: string;
  onNavigate?: (page: string) => void;
  className?: string;
}

const MAX_LINKS = 5;

const DEFAULT_COLUMNS: readonly FooterColumn[] = [
  {
    title: "Product",
    href: "#services",
    links: [
      { label: "Overview", href: "#" },
      { label: "Components", href: "#" },
      { label: "Templates", href: "#" },
      { label: "Pricing", href: "#" },
      { label: "Roadmap", href: "#" },
      { label: "Status", href: "#" },
    ],
  },
  {
    title: "Resources",
    href: "#resources",
    links: [
      { label: "Documentation", href: "#" },
      { label: "Guides", href: "#" },
      { label: "Tutorials", href: "#" },
      { label: "API reference", href: "#" },
      { label: "Examples", href: "#" },
    ],
  },
  {
    title: "Company",
    href: "#about",
    links: [
      { label: "About", href: "#" },
      { label: "Changelog", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#" },
      { label: "Privacy", href: "#" },
    ],
  },
];

const DEFAULT_META_LINKS: readonly FooterLinkItem[] = [
  { label: "Terms", href: "#terms" },
  { label: "Privacy", href: "#privacy-policy" },
  { label: "Status", href: "#security" },
];

export const BrandMark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <path d="M2.3 12h2.4v10.95h6.2V14.6h4.6v8.35h6.2V12h-2.4V1.05h-6.2V9.4H8.5V1.05H2.3Z" />
  </svg>
);

export const Footer02 = ({
  brandName = "BePrompter",
  brandMark,
  description = "Full-stack web platforms, mobile apps, and growth systems engineered with production discipline.",
  brandExtra,
  columns = DEFAULT_COLUMNS,
  metaLinks = DEFAULT_META_LINKS,
  copyright = "© 2026 BePrompter Technology. All rights reserved.",
  onNavigate,
  className,
}: Footer02Props) => {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page?: string
  ) => {
    if (page && onNavigate) {
      e.preventDefault();
      onNavigate(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="w-full bg-[#070A10] pt-3">
      <footer
        data-slot="footer"
        className={cn(
          "relative mx-2 rounded-t-3xl border-t border-x border-white/12 bg-black text-white shadow-[0_-12px_40px_rgba(0,0,0,0.55)] xl:mx-4",
          className
        )}
      >
        <div
          data-slot="footer-inner"
          className="relative mx-auto w-full max-w-[1480px] px-6 py-12 lg:px-10 lg:py-16"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-32 rounded-t-3xl"
            style={{
              background:
                "radial-gradient(38% 128px at 50% 0%, rgba(59, 130, 246, 0.18), transparent)",
            }}
          />

          <div className="relative flex flex-col gap-10 lg:flex-row">
            <motion.div
              data-slot="footer-brand"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-3.5 lg:w-1/3"
            >
              <span className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-[-0.02em] text-white">
                {brandMark ?? <BrandMark className="size-5 text-white" />}
                <span>{brandName}</span>
              </span>
              <p className="max-w-xs text-sm leading-relaxed text-neutral-400">
                {description}
              </p>
              {brandExtra}
            </motion.div>

            <nav
              data-slot="footer-nav"
              aria-label="Footer"
              className="grid flex-1 grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3"
            >
              {columns.map((col, index) => (
                <motion.div
                  data-slot="footer-column"
                  key={col.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: (index + 1) * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <a
                    href={col.href}
                    onClick={(e) => handleLinkClick(e, col.page)}
                    className="text-sm font-semibold text-white transition-colors duration-150 hover:text-neutral-300"
                  >
                    {col.title}
                  </a>
                  <ul className="mt-3.5 space-y-2.5">
                    {col.links.slice(0, MAX_LINKS).map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          onClick={(e) => handleLinkClick(e, link.page)}
                          className="text-sm text-neutral-400 transition-colors hover:text-white"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                    {col.links.length > MAX_LINKS && (
                      <li>
                        <a
                          href={col.href}
                          onClick={(e) => handleLinkClick(e, col.page)}
                          className="group inline-flex items-center gap-1 text-sm font-medium text-neutral-300 transition-colors hover:text-white"
                        >
                          View all
                          <ArrowRight className="size-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                        </a>
                      </li>
                    )}
                  </ul>
                </motion.div>
              ))}
            </nav>
          </div>

          <motion.div
            data-slot="footer-meta"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.45,
              delay: 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
              "relative mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6",
              "sm:flex-row sm:items-center"
            )}
          >
            <p className="text-xs text-neutral-400">{copyright}</p>
            <div className="flex flex-wrap items-center gap-5">
              {metaLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.page)}
                  className="text-xs text-neutral-400 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
};

export default Footer02;
