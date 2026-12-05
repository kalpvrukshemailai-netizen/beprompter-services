import { buildSubService } from "./enrich";
import type { ServiceCategory } from "./types";

export const SEO_SERVICES_CATEGORY: ServiceCategory = {
  slug: "seo-services",
  index: "04",
  title: "SEO Services",
  tagline:
    "Technical, on-page, and e-commerce SEO built for compounding organic traffic.",
  summary:
    "Rank your Shopify, WooCommerce, and service websites higher on Google with clean technical foundations, high-intent keyword pages, and rich schema.",
  overviewBody:
    "Paid ads stop the second you pause spend. Our SEO Services turn Google Search into a compounding asset—combining technical crawl fixes, Shopify & WooCommerce SEO, on-page content optimization, and local authority.",
  heroImage:
    "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=1920&q=85",
  accentGradient: "from-emerald-600/30 via-slate-950/65 to-black/85",
  ctaLabel: "Explore SEO Services",
  metrics: [
    { stat: "Top 3", label: "High-Intent Rankings" },
    { stat: "100%", label: "Crawl & Schema Health" },
    { stat: "Compounding", label: "Organic Traffic ROI" },
    { stat: "Lower", label: "Blended CAC" }
  ],
  highlights: [
    "Full-site SEO optimization targeting commercial & buyer-intent keywords",
    "Specialized Shopify & WooCommerce product/collection SEO architecture",
    "Technical SEO audits: Core Web Vitals, canonicals, sitemaps & indexing",
    "Rich JSON-LD Schema markup & Local Google Business Profile growth"
  ],
  services: [
    buildSubService({
      slug: "seo-optimization",
      categorySlug: "seo-services",
      title: "SEO Optimization",
      shortLabel: "SEO Optimization",
      tagline:
        "End-to-end search growth strategy turning Google into a steady lead & sales channel.",
      headline:
        "Comprehensive SEO Optimization Built for Buyers, Not Vanity Clicks",
      description:
        "We research high-intent keywords your actual customers search before buying, fix technical roadblocks holding your domain back, and optimize every key landing, collection, and service page to climb Google rankings.",
      heroImage:
        "https://images.unsplash.com/photo-1571786256017-aee7a0c009b6?auto=format&fit=crop&w=1920&q=85",
      heroBullets: [
        "Commercial buyer-intent keyword mapping directly to revenue pages",
        "Code-level technical fixes + on-page copy & internal link upgrades",
        "Transparent Search Console & keyword ranking growth reporting"
      ],
      metrics: [
        { stat: "Buyer", label: "Intent Keywords" },
        { stat: "100%", label: "White-Hat SEO" },
        { stat: "Monthly", label: "Rank & Traffic Reports" },
        { stat: "3–6 mo", label: "Compounding Momentum" }
      ],
      whoIsThisFor: [
        "Businesses relying 100% on paid Meta/Google ads and wanting free compounding organic traffic.",
        "Websites stuck on page 2–5 for their highest-value service or product keywords.",
        "Brands launching new sites or redesigns that need a proper SEO foundation."
      ],
      deliverables: [
        {
          title: "Commercial Keyword Blueprint",
          desc: "Map high-intent buyer keywords directly to revenue pages instead of fluff blogs."
        },
        {
          title: "Technical + On-Page Fixes",
          desc: "Metadata, H1–H3 hierarchy, internal linking, canonicals, and broken link cleanup."
        },
        {
          title: "Content & Landing Optimization",
          desc: "Search-optimized copy structured to satisfy Google Helpful Content & user intent."
        },
        {
          title: "Search Console & Rank Tracking",
          desc: "Clear monthly tracking of impressions, clicks, rankings, and organic conversions."
        }
      ],
      process: [
        {
          step: "01",
          title: "Full SEO & Competitor Audit",
          desc: "Benchmark where competitors outrank you and uncover quick-win gaps."
        },
        {
          step: "02",
          title: "Keyword-to-Page Mapping",
          desc: "Assign unique primary & secondary keywords to every URL without cannibalization."
        },
        {
          step: "03",
          title: "On-Page & Technical Sprint",
          desc: "Deploy title/meta, schema, speed, and content upgrades."
        },
        {
          step: "04",
          title: "Authority & Monthly Growth",
          desc: "Expand high-intent pages and track organic revenue lift."
        }
      ],
      problems: [
        "Zero organic search presence forcing you to rent every visitor from ad platforms.",
        "Keyword cannibalization where multiple pages compete against each other."
      ],
      solutions: [
        "Clean site architecture where every commercial keyword has a clear winning page.",
        "Sustainable white-hat SEO engineered for long-term ranking stability."
      ],
      techStack: [
        "SEARCH CONSOLE",
        "AHREFS / SEMRUSH",
        "SCREAMING FROG",
        "JSON-LD",
        "GA4"
      ]
    }),
    buildSubService({
      slug: "shopify-woocommerce-seo",
      categorySlug: "seo-services",
      title: "Shopify & WooCommerce SEO",
      shortLabel: "Shopify & WooCommerce SEO",
      tagline:
        "Rank your product and collection pages for high-intent shopping searches.",
      headline: "E-Commerce SEO Tailored for Shopify & WooCommerce Stores",
      description:
        "E-commerce sites face unique SEO traps like duplicate collection URLs, thin product descriptions, and missing Product schema. We structure your Shopify or WooCommerce catalog so buyers find your products organically.",
      heroImage:
        "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1920&q=85",
      metrics: [
        { stat: "Rich", label: "Product Snippets" },
        { stat: "0", label: "Duplicate Filter URLs" },
        { stat: "Clean", label: "Collection Hierarchy" },
        { stat: "Higher", label: "Organic AOV" }
      ],
      whoIsThisFor: [
        "Shopify & WooCommerce merchants losing shopping searches to marketplaces and competitors.",
        "Stores with hundreds of SKUs needing scalable SEO templates and structured data."
      ],
      deliverables: [
        {
          title: "Collection & Category Architecture",
          desc: "Target high-volume category keywords with clean URLs and internal breadcrumb links."
        },
        {
          title: "Product Schema & Merchant Sync",
          desc: "Price, availability, review stars, and SKU JSON-LD for rich Google results."
        },
        {
          title: "Duplicate URL & Facet Cleanup",
          desc: "Fix Shopify `/collections/.../products/...` canonicals and WooCommerce filter index bloat."
        },
        {
          title: "PDP Copy & Image Alt Templates",
          desc: "Search-optimized product descriptions, FAQs, and compressed alt-tagged images."
        }
      ],
      process: [
        {
          step: "01",
          title: "Catalog Crawl",
          desc: "Audit index bloat, duplicate URLs, and missing product schema."
        },
        {
          step: "02",
          title: "Category Keyword Plan",
          desc: "Identify high-buying-intent collection opportunities."
        },
        {
          step: "03",
          title: "Template & Schema Updates",
          desc: "Upgrade Liquid/Woo templates globally."
        },
        {
          step: "04",
          title: "Organic Sales Tracking",
          desc: "Track non-branded organic clicks and revenue."
        }
      ],
      problems: [
        "Google indexing thousands of useless `/tag/` or `?filter=` URLs instead of money pages.",
        "Product pages missing review stars, pricing, and availability in Google search."
      ],
      solutions: [
        "Clean canonical governance focusing crawl budget strictly on revenue pages.",
        "Valid Product & Offer JSON-LD unlocking rich shopping snippets."
      ],
      techStack: [
        "SHOPIFY SEO",
        "WOOCOMMERCE SEO",
        "PRODUCT SCHEMA",
        "MERCHANT CENTER",
        "CANONICALS"
      ]
    }),
    buildSubService({
      slug: "technical-seo-audits",
      categorySlug: "seo-services",
      title: "Technical SEO Audits",
      shortLabel: "Technical SEO Audits",
      tagline:
        "Fix crawl errors, Core Web Vitals, redirects, and indexing bottlenecks.",
      headline:
        "Make Every Important Page Fast, Crawlable & Index-Ready",
      description:
        "Great content won't rank if search engines struggle to crawl or render your site. We run deep technical audits and directly implement the code-level fixes for speed, indexing, and site migrations.",
      heroImage:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1920&q=85",
      metrics: [
        { stat: "100%", label: "Sitemap & Robots Clean" },
        { stat: "90+", label: "Core Web Vitals" },
        { stat: "0", label: "404 / Redirect Chains" },
        { stat: "Safe", label: "Site Migrations" }
      ],
      whoIsThisFor: [
        "Websites suffering sudden traffic drops after a theme change or domain migration.",
        "Single-page apps (React) or large stores with indexing and rendering issues."
      ],
      deliverables: [
        {
          title: "Full Site Crawl & Log Analysis",
          desc: "Pinpoint 404s, redirect loops, orphan pages, and blocked resources."
        },
        {
          title: "Core Web Vitals Engineering",
          desc: "Improve LCP, INP, and CLS at the template and asset level."
        },
        {
          title: "XML Sitemaps & Robots.txt",
          desc: "Ensure crawlers prioritize high-value URLs cleanly."
        },
        {
          title: "301 Migration Protection",
          desc: "Preserve link equity during URL changes or platform moves."
        }
      ],
      process: [
        {
          step: "01",
          title: "Deep Crawl & Diagnostics",
          desc: "Run Screaming Frog + Search Console inspection."
        },
        {
          step: "02",
          title: "Severity Roadmap",
          desc: "Prioritize critical indexing and speed blockers first."
        },
        {
          step: "03",
          title: "Code Implementation",
          desc: "Apply technical fixes directly—not just a PDF checklist."
        },
        {
          step: "04",
          title: "Re-Crawl Verification",
          desc: "Confirm zero critical errors and faster indexing."
        }
      ],
      problems: [
        "Receiving a generic 80-page PDF audit that nobody on your team knows how to implement.",
        "Losing years of SEO rankings during a website redesign."
      ],
      solutions: [
        "Hands-on technical SEO fixes shipped directly into your codebase.",
        "Complete URL-by-URL redirect mapping protecting every ranked page."
      ],
      techStack: [
        "SCREAMING FROG",
        "SEARCH CONSOLE",
        "LIGHTHOUSE",
        "301 REDIRECTS",
        "SSR / PRERENDER"
      ]
    }),
    buildSubService({
      slug: "on-page-content-seo",
      categorySlug: "seo-services",
      title: "On-Page & Content SEO",
      shortLabel: "On-Page & Content SEO",
      tagline:
        "Search-optimized service pages, buyer guides, and internal link architecture.",
      headline:
        "High-Intent Pages Written for Humans & Structured for Google",
      description:
        "Turn thin pages into authoritative ranking assets. We optimize titles, headings, semantic coverage, FAQs, and internal links so your pages rank higher and convert readers into inquiries.",
      heroImage:
        "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1920&q=85",
      metrics: [
        { stat: "+CTR", label: "Compelling Titles" },
        { stat: "Clear", label: "Heading Hierarchy" },
        { stat: "Topic", label: "Cluster Authority" },
        { stat: "CRO", label: "Conversion Copy" }
      ],
      whoIsThisFor: [
        "Service and SaaS sites whose core service pages lack depth and keyword clarity.",
        "Brands publishing blog posts that get impressions but zero leads."
      ],
      deliverables: [
        {
          title: "Title Tag & Meta CTR Optimization",
          desc: "Boost organic click-through rates directly from Google results."
        },
        {
          title: "Service & Landing Page Copy",
          desc: "Structured H1–H3 copy answering buyer questions and objections clearly."
        },
        {
          title: "Internal Linking Architecture",
          desc: "Pass authority from informational hubs to commercial conversion pages."
        },
        {
          title: "Topic Cluster Roadmap",
          desc: "High-ROI content briefs aligned with what your buyers actually search."
        }
      ],
      process: [
        {
          step: "01",
          title: "SERP Intent Analysis",
          desc: "Study top-ranking competitors and People Also Ask queries."
        },
        {
          step: "02",
          title: "Page Structuring",
          desc: "Craft clear outlines, semantic sections, and FAQs."
        },
        {
          step: "03",
          title: "Publish & Link",
          desc: "Update metadata, copy, and internal anchor links."
        },
        {
          step: "04",
          title: "Monitor & Refresh",
          desc: "Track impressions and refine pages climbing toward Top 3."
        }
      ],
      problems: [
        "Stuffing keywords awkwardly or publishing thin AI spam that fails to rank.",
        "Informational articles with no clear path to book or buy."
      ],
      solutions: [
        "Natural, authoritative, conversion-focused copy built around real search intent.",
        "Strategic internal links and CTAs turning organic readers into leads."
      ],
      techStack: [
        "SEMANTIC SEO",
        "SERP ANALYSIS",
        "CONTENT CLUSTERS",
        "INTERNAL LINKING",
        "COPYWRITING"
      ]
    }),
    buildSubService({
      slug: "local-seo-gbp",
      categorySlug: "seo-services",
      title: "Local SEO & Google Business",
      shortLabel: "Local SEO & Google Business",
      tagline:
        "Dominate Google Maps Pack and 'near me' searches in your target cities.",
      headline:
        "Capture High-Intent Local Calls & Visits From Google Maps",
      description:
        "When local customers search for services near them, the top 3 Map Pack results win most of the calls. We optimize your Google Business Profile, local landing pages, citations, and review velocity.",
      heroImage:
        "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1920&q=85",
      metrics: [
        { stat: "Top 3", label: "Map Pack Focus" },
        { stat: "GBP", label: "Profile Optimization" },
        { stat: "NAP", label: "Citation Consistency" },
        { stat: "Calls+", label: "Direction & Lead Lift" }
      ],
      whoIsThisFor: [
        "Clinics, agencies, real estate firms, retail stores, and regional service providers.",
        "Multi-location businesses wanting dedicated city/area ranking pages."
      ],
      deliverables: [
        {
          title: "Google Business Profile Optimization",
          desc: "Primary/secondary categories, service listings, geo-tagged media, and weekly updates."
        },
        {
          title: "City & Service Area Landing Pages",
          desc: "Unique, localized pages built to rank across surrounding cities without thin duplication."
        },
        {
          title: "Local Citations & NAP Cleanup",
          desc: "Consistent Name, Address, and Phone listings across trusted directories."
        },
        {
          title: "LocalBusiness Schema & Reviews",
          desc: "Automated review request workflows and structured address schema."
        }
      ],
      process: [
        {
          step: "01",
          title: "Local Grid Audit",
          desc: "Measure current Map Pack visibility across target neighborhoods."
        },
        {
          step: "02",
          title: "GBP & Citation Fix",
          desc: "Align categories, descriptions, and directory consistency."
        },
        {
          step: "03",
          title: "Local Page Rollout",
          desc: "Launch optimized location & service landing pages."
        },
        {
          step: "04",
          title: "Review & Post Cadence",
          desc: "Build steady review velocity and monthly call tracking."
        }
      ],
      problems: [
        "Competitors showing up in the Google Maps top 3 while your business sits buried below.",
        "Incomplete or inconsistent Google Business listings losing trust."
      ],
      solutions: [
        "Complete GBP optimization paired with localized website landing pages.",
        "Steady review generation and clean LocalBusiness schema."
      ],
      techStack: [
        "GOOGLE BUSINESS PROFILE",
        "LOCAL SEO",
        "LOCALBUSINESS SCHEMA",
        "MAPS PACK",
        "CITATIONS"
      ]
    }),
    buildSubService({
      slug: "schema-rich-snippets",
      categorySlug: "seo-services",
      title: "Schema Markup & Rich Snippets",
      shortLabel: "Schema Markup & Rich Snippets",
      tagline:
        "Structured JSON-LD data for Product, FAQ, Organization, and Review snippets.",
      headline:
        "Stand Out in Search Results With Clean Structured Data",
      description:
        "Help search engines and AI answer engines understand your brand, products, pricing, and FAQs unambiguously using validated schema.org JSON-LD markup.",
      heroImage:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1920&q=85",
      metrics: [
        { stat: "100%", label: "Rich Results Valid" },
        { stat: "JSON-LD", label: "Clean Markup" },
        { stat: "AI-Ready", label: "Entity Clarity" },
        { stat: "+CTR", label: "Enhanced Listings" }
      ],
      whoIsThisFor: [
        "Stores and service websites missing rich stars, prices, breadcrumbs, or FAQ dropdowns.",
        "Brands preparing for AI search citations alongside traditional Google Search."
      ],
      deliverables: [
        {
          title: "Organization & Service Schema",
          desc: "Establish clear brand entity signals, social links, and service offerings."
        },
        {
          title: "Product, Offer & AggregateRating",
          desc: "Dynamic product price, stock status, and review markup for e-commerce."
        },
        {
          title: "Breadcrumb & FAQPage Schema",
          desc: "Clean SERP hierarchy and expandable FAQ answers."
        },
        {
          title: "Rich Results Validation",
          desc: "Zero-warning testing in Google Rich Results Test and Search Console."
        }
      ],
      process: [
        {
          step: "01",
          title: "Entity & Schema Audit",
          desc: "Inspect existing markup and Search Console enhancement errors."
        },
        {
          step: "02",
          title: "JSON-LD Architecture",
          desc: "Design nested, page-specific structured data templates."
        },
        {
          step: "03",
          title: "Dynamic Integration",
          desc: "Inject clean JSON-LD dynamically per product/service route."
        },
        {
          step: "04",
          title: "Console Monitoring",
          desc: "Verify valid enhancements across all indexed pages."
        }
      ],
      problems: [
        "Broken or conflicting SEO plugin schemas causing Search Console errors.",
        "Plain blue search links losing clicks to competitors with rich star/price snippets."
      ],
      solutions: [
        "Unified, error-free JSON-LD aligned with your visible page content.",
        "Clear entity signals for both Google Search and AI discovery."
      ],
      techStack: [
        "SCHEMA.ORG",
        "JSON-LD",
        "RICH RESULTS",
        "SEARCH CONSOLE",
        "ENTITY SEO"
      ]
    })
  ]
};
