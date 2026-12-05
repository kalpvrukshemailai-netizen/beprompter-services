import { buildSubService } from "./enrich";
import type { ServiceCategory } from "./types";

export const WEB_DEVELOPMENT_CATEGORY: ServiceCategory = {
  slug: "web-development",
  index: "01",
  title: "Web Development",
  tagline:
    "High-converting WooCommerce, Shopify, and custom web experiences engineered for speed.",
  summary:
    "Bespoke storefronts, custom plugins, and conversion-focused architectures built to turn paid and organic traffic into measurable revenue.",
  overviewBody:
    "We architect fast, scalable web platforms centered around WooCommerce and Shopify—combining clean design systems, custom checkout workflows, ERP/payment integrations, and sub-2-second performance.",
  heroImage:
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1920&q=85",
  accentGradient: "from-blue-600/35 via-indigo-950/60 to-black/85",
  ctaLabel: "Explore Web Development",
  metrics: [
    { stat: "3x", label: "Conversion Lift" },
    { stat: "< 1.4s", label: "Mobile Load Speed" },
    { stat: "99.9%", label: "Store Uptime" },
    { stat: "24/7", label: "Automated Sync" }
  ],
  highlights: [
    "Custom WooCommerce stores, plugins, subscriptions & checkout flows",
    "High-converting Shopify & Shopify Plus themes in Liquid & Hydrogen",
    "Payment gateway, Shiprocket/Delhivery, GST & CRM integrations",
    "Core Web Vitals tuning and mobile-first storefront UX"
  ],
  services: [
    buildSubService({
      slug: "woocommerce-development",
      categorySlug: "web-development",
      title: "WooCommerce Development",
      shortLabel: "WooCommerce Development",
      tagline:
        "Flexible WordPress e-commerce stores engineered for scale and full ownership.",
      headline: "Custom WooCommerce Stores Built for Speed & Revenue",
      description:
        "Launch or upgrade a high-converting WooCommerce storefront with custom themes, lightweight plugins, multi-currency checkout, and automated shipping & CRM sync—without bloated templates slowing down your store.",
      heroImage:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1920&q=85",
      heroBullets: [
        "Custom lightweight WooCommerce themes with zero heavy page-builder bloat",
        "One-page checkout, Razorpay/Stripe/UPI & automated courier integrations",
        "Sub-1.5s cached load speed with full source code & database ownership"
      ],
      metrics: [
        { stat: "< 1.5s", label: "Cached Page Load" },
        { stat: "3.1x", label: "Mobile Checkout Rate" },
        { stat: "100%", label: "Full Code Ownership" },
        { stat: "0", label: "Bloated Page Builders" }
      ],
      whoIsThisFor: [
        "D2C brands wanting complete control over WordPress + WooCommerce without SaaS platform lock-in.",
        "Stores suffering from slow Elementor/Divi bloat and fragile plugin conflicts.",
        "B2B wholesalers needing custom tiered pricing, GST invoicing, and bulk order portals.",
        "Subscription and digital product businesses needing custom WooCommerce workflows."
      ],
      deliverables: [
        {
          title: "Bespoke Storefront Theme",
          desc: "Clean, lightweight custom WooCommerce theme built around your brand identity and mobile shopping flow."
        },
        {
          title: "Custom Plugin & Checkout Engineering",
          desc: "One-page checkout, dynamic upsells, custom shipping rules, and subscription billing without fragile add-ons."
        },
        {
          title: "Payment & Logistics Integration",
          desc: "Verified integrations with Razorpay, Stripe, Cashfree, Shiprocket, Delhivery, and automated GST invoicing."
        },
        {
          title: "Speed & Security Hardening",
          desc: "Object caching, Cloudflare CDN setup, image optimization, and enterprise WordPress security hardening."
        }
      ],
      caseStudy: {
        client: "Veda Naturals D2C",
        tag: "WOOCOMMERCE · CUSTOM CHECKOUT",
        title: "Migrating From Slow Template Bloat to a 1.3s Custom WooCommerce Flagship",
        summary:
          "Replaced 38 heavy plugins with a modular custom WooCommerce theme, sticky upsell cart drawer, and automated Shiprocket + WhatsApp order alerts.",
        stats: [
          { value: "+184%", label: "Mobile Conversion Lift" },
          { value: "1.3s", label: "Average Page Load" }
        ],
        image:
          "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85",
        accentColor: "#2563FF"
      },
      process: [
        {
          step: "01",
          title: "Store Audit & Architecture",
          desc: "Map catalog size, checkout requirements, payment flows, and plugin dependencies."
        },
        {
          step: "02",
          title: "UI/UX & Custom Theme Build",
          desc: "Design conversion-focused product, cart, and category pages mobile-first."
        },
        {
          step: "03",
          title: "Integrations & Testing",
          desc: "Connect payments, shipping, taxes, and run full staging QA across devices."
        },
        {
          step: "04",
          title: "Launch & Speed Tuning",
          desc: "Zero-downtime deployment with Core Web Vitals optimization and monitoring."
        }
      ],
      problems: [
        "Off-the-shelf WooCommerce themes packed with 40+ heavy plugins causing 5-second load times.",
        "Checkout crashes during sale spikes or broken mobile cart drawers.",
        "Manual order copying into spreadsheets, courier dashboards, and accounting tools."
      ],
      solutions: [
        "Clean, modular WooCommerce engineering built for sub-1.5s mobile loads.",
        "Streamlined one-page checkout and sticky cart upsells that raise AOV.",
        "Automated order, shipping, WhatsApp notification, and CRM pipelines."
      ],
      techStack: [
        "WOOCOMMERCE",
        "WORDPRESS",
        "PHP 8",
        "TAILWIND",
        "RAZORPAY / STRIPE",
        "CLOUDFLARE"
      ]
    }),
    buildSubService({
      slug: "shopify-development",
      categorySlug: "web-development",
      title: "Shopify Development",
      shortLabel: "Shopify Development",
      tagline:
        "Conversion-engineered Shopify storefronts, Liquid themes, and custom apps.",
      headline: "High-Converting Shopify Storefronts That Scale Effortlessly",
      description:
        "We design and develop bespoke Shopify stores using clean Liquid code, modular OS 2.0 sections, fast product filtering, and conversion-tested cart drawers so your brand stands out and turns ad clicks into orders.",
      heroImage:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1920&q=85",
      heroBullets: [
        "Bespoke Shopify OS 2.0 Liquid themes engineered for 95+ mobile Lighthouse",
        "Native slide-cart upsells, volume bundles & COD/UPI checkout flows",
        "Zero-SEO-loss migrations from WooCommerce, Magento, or custom stacks"
      ],
      metrics: [
        { stat: "+42%", label: "Average Cart Completion" },
        { stat: "95+", label: "Lighthouse Mobile Score" },
        { stat: "< 1.2s", label: "First Contentful Paint" },
        { stat: "24/7", label: "Global CDN Reliability" }
      ],
      whoIsThisFor: [
        "Fast-growing D2C brands moving off generic Dawn themes into a custom flagship storefront.",
        "Merchants migrating from WooCommerce, Magento, or Wix to Shopify with zero SEO loss.",
        "Brands scaling Meta & Google ads that need landing-page-grade product pages.",
        "Retailers wanting custom bundles, subscriptions, and COD/UPI optimization."
      ],
      deliverables: [
        {
          title: "Custom Liquid Theme Engineering",
          desc: "Modular OS 2.0 sections empowering your marketing team to launch pages without a developer."
        },
        {
          title: "High-AOV Slide Cart & Bundles",
          desc: "In-cart progress bars, one-click cross-sells, and volume bundle builders built natively."
        },
        {
          title: "Shopify App & ERP Sync",
          desc: "Clean integration with Klaviyo, WhatsApp CRM, Meta CAPI, Razorpay/GoKwik, and inventory ERPs."
        },
        {
          title: "Migration & SEO Preservation",
          desc: "Full catalog, customer, order, and 301-redirect migration protecting your search rankings."
        }
      ],
      caseStudy: {
        client: "Aura Activewear",
        tag: "SHOPIFY OS 2.0 · CONVERSION UX",
        title: "Custom Liquid Flagship Driving +46% Higher Average Order Value",
        summary:
          "Replaced 11 paid third-party Shopify apps with native Liquid bundle & slide-cart sections, lifting checkout speed and cutting monthly app costs.",
        stats: [
          { value: "+46%", label: "AOV Growth" },
          { value: "96", label: "Mobile Speed Score" }
        ],
        image:
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85",
        accentColor: "#0ea5e9"
      },
      process: [
        {
          step: "01",
          title: "Conversion Strategy",
          desc: "Analyze shopper drop-off, product story, and merchandising hierarchy."
        },
        {
          step: "02",
          title: "Bespoke Figma Design",
          desc: "Craft custom homepage, collection, PDP, and slide-cart experiences."
        },
        {
          step: "03",
          title: "OS 2.0 Liquid Build",
          desc: "Develop fast, clean Liquid sections without slow third-party page builders."
        },
        {
          step: "04",
          title: "QA & Growth Launch",
          desc: "Test checkout, pixels, and CAPI events end-to-end before going live."
        }
      ],
      problems: [
        "Cookie-cutter Shopify templates making your brand look generic.",
        "Slow third-party apps injecting heavy scripts that tank mobile speed and ad ROAS.",
        "Low average order value due to static carts without smart upsells."
      ],
      solutions: [
        "Custom flagship Shopify design tailored specifically to your product category.",
        "Native Liquid features replacing bloated paid apps to cut monthly fees and speed up load.",
        "Slide-out upsell carts, bundle builders, and verified Meta/Google conversion tracking."
      ],
      techStack: [
        "SHOPIFY OS 2.0",
        "LIQUID",
        "SHOPIFY CLI",
        "META CAPI",
        "KLAVIYO",
        "TYPESCRIPT"
      ]
    }),
    buildSubService({
      slug: "custom-web-platforms",
      categorySlug: "web-development",
      title: "Custom Web Platforms",
      shortLabel: "Custom Web Platforms",
      tagline:
        "Bespoke React, Next.js websites, SaaS portals, and high-speed brand flagships.",
      headline: "Custom Web Engineering Beyond Off-the-Shelf Templates",
      description:
        "When your business needs a tailored web application, booking platform, client portal, or interactive brand site, we engineer modern React & Next.js systems built for reliability and speed.",
      heroImage:
        "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1920&q=85",
      metrics: [
        { stat: "< 1s", label: "Edge Render Time" },
        { stat: "100%", label: "Tailored Architecture" },
        { stat: "WCAG", label: "Accessible UI" },
        { stat: "99.98%", label: "Cloud Uptime" }
      ],
      whoIsThisFor: [
        "Companies building custom SaaS dashboards, booking engines, or client portals.",
        "Service businesses needing interactive calculators, lead magnets, and dynamic landing pages.",
        "Brands outgrowing WordPress or Webflow limitations."
      ],
      deliverables: [
        {
          title: "React & Next.js Frontend",
          desc: "Fluid motion-driven UIs engineered for desktop and mobile responsiveness."
        },
        {
          title: "Secure Backend & Database",
          desc: "PostgreSQL / Supabase / Node APIs with role-based auth and clean data modeling."
        },
        {
          title: "CMS & Admin Controls",
          desc: "Intuitive dashboards so your team updates content, leads, and offers in seconds."
        },
        {
          title: "Cloud Deployment & CI/CD",
          desc: "Automated previews, edge caching, SSL, and zero-downtime releases."
        }
      ],
      process: [
        {
          step: "01",
          title: "Discovery & Specs",
          desc: "Define user roles, data flows, and core conversion journeys."
        },
        {
          step: "02",
          title: "Design System",
          desc: "Establish typography, interactive components, and responsive layouts."
        },
        {
          step: "03",
          title: "Full-Stack Build",
          desc: "Ship clean TypeScript frontend and hardened APIs."
        },
        {
          step: "04",
          title: "Launch & Scale",
          desc: "Deploy to edge infrastructure with analytics and monitoring."
        }
      ],
      problems: [
        "No-code tools hitting performance walls and rigid layout ceilings.",
        "Disconnected landing pages that don't sync leads to your internal workflow."
      ],
      solutions: [
        "Production-grade React/Next.js codebases built for long-term scalability.",
        "Direct CRM, WhatsApp, and payment integrations baked right into the platform."
      ],
      techStack: [
        "REACT",
        "NEXT.JS",
        "TYPESCRIPT",
        "TAILWIND CSS",
        "SUPABASE",
        "VERCEL"
      ]
    }),
    buildSubService({
      slug: "store-speed-cro",
      categorySlug: "web-development",
      title: "Store Speed & Checkout CRO",
      shortLabel: "Store Speed & Checkout CRO",
      tagline:
        "Turn existing traffic into more orders with faster pages and higher-converting UX.",
      headline:
        "Fix Speed Bottlenecks & Double Your Storefront Conversion Rate",
      description:
        "Before spending another dollar on ads, unlock hidden revenue from the visitors already landing on your Shopify or WooCommerce site through Core Web Vitals optimization and checkout CRO.",
      heroImage:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1920&q=85",
      metrics: [
        { stat: "+35%", label: "Avg Checkout Lift" },
        { stat: "-55%", label: "Bounce Rate Drop" },
        { stat: "90+", label: "Core Web Vitals" },
        { stat: "7 Days", label: "Audit-to-Fix Sprint" }
      ],
      whoIsThisFor: [
        "Stores getting paid clicks from Meta/Google ads but struggling with sub-1.5% conversion.",
        "Shopify & WooCommerce sites failing Google Core Web Vitals on mobile.",
        "Brands seeing heavy cart-to-checkout abandonment."
      ],
      deliverables: [
        {
          title: "Core Web Vitals Overhaul",
          desc: "Eliminate render-blocking scripts, bloat apps, and oversized media assets."
        },
        {
          title: "PDP Persuasion Redesign",
          desc: "Above-the-fold clarity, trust badges, sticky ATC bars, and social proof placement."
        },
        {
          title: "Frictionless Cart & Checkout",
          desc: "Express UPI/wallet checkout, delivery ETA clarity, and threshold free-shipping bars."
        },
        {
          title: "Heatmap & Funnel Analytics",
          desc: "Track scroll depth, rage clicks, and step-by-step drop-offs."
        }
      ],
      process: [
        {
          step: "01",
          title: "Funnel & Speed Audit",
          desc: "Benchmark waterfall requests, LCP/CLS, and checkout drop-off points."
        },
        {
          step: "02",
          title: "CRO Hypothesis Plan",
          desc: "Prioritize high-impact UI and speed fixes."
        },
        {
          step: "03",
          title: "Implementation",
          desc: "Refactor scripts, assets, PDP layout, and cart drawer."
        },
        {
          step: "04",
          title: "Before/After Validation",
          desc: "Measure conversion lift, speed scores, and AOV gains."
        }
      ],
      problems: [
        "Paying rising CPMs to send mobile shoppers to 5-second loading product pages.",
        "Confusing variant selectors, hidden shipping costs, and clunky checkout steps."
      ],
      solutions: [
        "Sub-2-second interactive product pages engineered for thumb-friendly mobile buying.",
        "Transparent pricing, instant express checkout, and proven CRO patterns."
      ],
      techStack: [
        "LIGHTHOUSE",
        "CORE WEB VITALS",
        "SHOPIFY LIQUID",
        "WOOCOMMERCE",
        "GA4",
        "CLARITY"
      ]
    }),
    buildSubService({
      slug: "shopify-plus-headless",
      categorySlug: "web-development",
      title: "Shopify Plus & Headless",
      shortLabel: "Shopify Plus & Headless",
      tagline:
        "Enterprise multi-storefront architecture, Checkout Extensibility, and Hydrogen.",
      headline:
        "Enterprise Commerce on Shopify Plus & Headless Architecture",
      description:
        "Scale high-volume brands across regions, currencies, and B2B/D2C channels using Shopify Plus, Checkout Extensibility, and blazing-fast Next.js or Hydrogen storefronts.",
      heroImage:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=85",
      metrics: [
        { stat: "10K+", label: "Orders / Hour Ready" },
        { stat: "Multi", label: "Currency & Markets" },
        { stat: "< 400ms", label: "Edge API Response" },
        { stat: "100%", label: "Checkout Extensibility" }
      ],
      whoIsThisFor: [
        "High-volume D2C brands expanding internationally with localized storefronts.",
        "Businesses running combined B2B wholesale + D2C retail from one Shopify Plus hub.",
        "Brands needing bespoke interactive configurators or sub-second headless UX."
      ],
      deliverables: [
        {
          title: "Headless Storefront (Hydrogen / Next.js)",
          desc: "Instant page transitions and custom brand storytelling powered by Storefront API."
        },
        {
          title: "Checkout Extensibility & Functions",
          desc: "Custom discount logic, tiered shipping rules, and branded checkout UI extensions."
        },
        {
          title: "Shopify Markets & Multi-Currency",
          desc: "Localized pricing, duties, and languages across global regions."
        },
        {
          title: "Automated Flow Workflows",
          desc: "VIP tagging, fraud checks, inventory alerts, and ERP webhooks."
        }
      ],
      process: [
        {
          step: "01",
          title: "Architecture Blueprint",
          desc: "Evaluate Liquid OS 2.0 vs. headless trade-offs for your catalog and team."
        },
        {
          step: "02",
          title: "API & Data Modeling",
          desc: "Design metafields, Storefront GraphQL queries, and ERP sync."
        },
        {
          step: "03",
          title: "Storefront & Checkout Build",
          desc: "Implement custom UI and Shopify Functions."
        },
        {
          step: "04",
          title: "Load Testing & Rollout",
          desc: "Stress-test flash-sale throughput before cutover."
        }
      ],
      problems: [
        "Legacy monolith commerce platforms breaking under flash-sale traffic.",
        "Managing separate regional stores manually with duplicate inventory."
      ],
      solutions: [
        "Unified Shopify Plus core with edge-cached storefronts built for flash-sale scale.",
        "Centralized catalog and automated multi-region inventory & pricing sync."
      ],
      techStack: [
        "SHOPIFY PLUS",
        "HYDROGEN",
        "NEXT.JS",
        "GRAPHQL",
        "SHOPIFY FUNCTIONS",
        "CLOUDFLARE"
      ]
    }),
    buildSubService({
      slug: "payment-erp-integrations",
      categorySlug: "web-development",
      title: "Payment & ERP Integrations",
      shortLabel: "Payment & ERP Integrations",
      tagline:
        "Connect your storefront to payments, shipping, inventory ERPs, and CRMs cleanly.",
      headline: "Seamless Storefront, Payment, Inventory & CRM Synchronization",
      description:
        "Eliminate manual CSV exports and order mistakes. We build reliable two-way bridges between your WooCommerce or Shopify store and your payment gateways, logistics partners, accounting tools, and WhatsApp/CRM workflows.",
      heroImage:
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1920&q=85",
      metrics: [
        { stat: "2-Way", label: "Real-Time Sync" },
        { stat: "0", label: "Manual Order Entry" },
        { stat: "99.9%", label: "Webhook Reliability" },
        { stat: "15 hrs+", label: "Saved Weekly" }
      ],
      whoIsThisFor: [
        "Stores juggling separate POS, warehouse, and online inventory counts.",
        "Teams manually copying orders into Zoho, Tally, HubSpot, or Google Sheets.",
        "Merchants wanting automated WhatsApp order confirmations and COD verification."
      ],
      deliverables: [
        {
          title: "Payment & COD Workflows",
          desc: "UPI, cards, wallets, partial-COD verification, and automated refund sync."
        },
        {
          title: "Inventory & ERP Bridges",
          desc: "Real-time SKU stock sync across warehouses, Zoho Inventory, SAP, or custom ERPs."
        },
        {
          title: "Courier & Tracking Automation",
          desc: "Auto-generate AWB labels and push live tracking updates via WhatsApp/Email."
        },
        {
          title: "CRM & Accounting Sync",
          desc: "Instant customer, order, and GST invoice syncing to HubSpot, Zoho, or Sheets."
        }
      ],
      process: [
        {
          step: "01",
          title: "System Mapping",
          desc: "Audit every tool touching orders, stock, and customer notifications."
        },
        {
          step: "02",
          title: "Middleware Engineering",
          desc: "Build idempotent webhook listeners and retry queues."
        },
        {
          step: "03",
          title: "Sandbox Verification",
          desc: "Simulate edge cases like cancellations, partial refunds, and stockouts."
        },
        {
          step: "04",
          title: "Live Monitoring",
          desc: "Deploy with error alerting and audit logs."
        }
      ],
      problems: [
        "Overselling out-of-stock SKUs because warehouse and online store aren't synced.",
        "Support teams flooded with 'Where is my order?' messages."
      ],
      solutions: [
        "Real-time inventory synchronization preventing oversells automatically.",
        "Proactive automated WhatsApp & SMS shipping milestone updates."
      ],
      techStack: [
        "REST / GRAPHQL",
        "WEBHOOKS",
        "RAZORPAY / STRIPE",
        "SHIPROCKET",
        "ZOHO / HUBSPOT",
        "NODE.JS"
      ]
    })
  ]
};
