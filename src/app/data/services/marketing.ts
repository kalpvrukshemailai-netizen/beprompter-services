import { buildSubService } from "./enrich";
import type { ServiceCategory } from "./types";

export const MARKETING_CATEGORY: ServiceCategory = {
  slug: "marketing",
  index: "03",
  title: "Marketing",
  tagline:
    "Meta & paid ad acquisition paired with studio-grade AI video generation.",
  summary:
    "Full-funnel performance marketing on Meta and Google fueled by high-converting AI commercial videos, UGC reels, and server-side conversion tracking.",
  overviewBody:
    "Paid ads fail when creatives go stale. We combine rapid AI video generation with structured Meta and Google ad buying—delivering endless fresh creative hooks, clean CAPI tracking, and measurable ROAS.",
  heroImage:
    "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1920&q=85",
  accentGradient: "from-violet-600/35 via-slate-950/65 to-black/85",
  ctaLabel: "Explore Marketing",
  metrics: [
    { stat: "3.5x", label: "Creative Output Speed" },
    { stat: "24/7", label: "Funnel Optimization" },
    { stat: "100%", label: "CAPI Attribution" },
    { stat: "Lower", label: "Cost Per Lead / Sale" }
  ],
  highlights: [
    "Meta (Facebook & Instagram) ad campaigns built for leads and e-commerce ROAS",
    "AI video generation: commercial reels, spokesperson explainers & product promos",
    "Weekly hook & creative A/B testing to eliminate ad fatigue",
    "Server-side Meta Pixel, CAPI & Google Analytics 4 conversion tracking"
  ],
  services: [
    buildSubService({
      slug: "meta-ad-marketing",
      categorySlug: "marketing",
      title: "Meta & Ad Marketing",
      shortLabel: "Meta & Ad Marketing",
      tagline:
        "Full-funnel Facebook, Instagram, and paid ad campaigns built for real ROI.",
      headline:
        "Meta & Paid Ad Campaigns Engineered for Predictable Leads & Sales",
      description:
        "Stop burning budget on boosted posts. We structure high-intent prospecting, retargeting, and Advantage+ shopping campaigns across Meta and paid social with daily optimization and transparent ROAS reporting.",
      heroImage:
        "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1920&q=85",
      heroBullets: [
        "Structured cold prospecting, Advantage+ shopping & dynamic retargeting",
        "Weekly fresh creative hook testing to beat ad fatigue",
        "Verified Meta Pixel + server-side CAPI conversion tracking"
      ],
      metrics: [
        { stat: "3x+", label: "Target ROAS Focus" },
        { stat: "Weekly", label: "Creative Refreshes" },
        { stat: "100%", label: "Pixel + CAPI Sync" },
        { stat: "Full", label: "Funnel Coverage" }
      ],
      whoIsThisFor: [
        "D2C Shopify & WooCommerce brands scaling daily ad spend profitably.",
        "Service businesses, clinics, and real estate teams needing consistent qualified WhatsApp & form leads.",
        "Founders tired of agencies running generic static banners with zero creative testing."
      ],
      deliverables: [
        {
          title: "Full-Funnel Campaign Architecture",
          desc: "Clean cold prospecting, dynamic catalog retargeting, and lookalike scaling structures."
        },
        {
          title: "Copywriting & Offer Positioning",
          desc: "Direct-response ad copy, headlines, and landing-page alignment."
        },
        {
          title: "Daily Bid & Budget Optimization",
          desc: "Cut wasted spend quickly and scale winning ad sets systematically."
        },
        {
          title: "Transparent Weekly Dashboards",
          desc: "Clear breakdown of CPA, CPL, ROAS, and creative winners."
        }
      ],
      process: [
        {
          step: "01",
          title: "Account & Tracking Audit",
          desc: "Fix broken pixels, domain verification, and historical campaign waste."
        },
        {
          step: "02",
          title: "Creative & Angle Matrix",
          desc: "Map customer pain points into testable ad hooks."
        },
        {
          step: "03",
          title: "Launch & Split-Testing",
          desc: "Run structured creative tests across Reels, Stories, and Feeds."
        },
        {
          step: "04",
          title: "Scale Winners",
          desc: "Reallocate budget to top-ROAS creatives while refreshing fatigued ads."
        }
      ],
      problems: [
        "Boosting posts and getting vanity likes instead of actual purchases or booked calls.",
        "Ad fatigue causing CPA to double after 2 weeks with no new creatives ready."
      ],
      solutions: [
        "Data-backed Meta Ads Manager architecture tied directly to revenue and qualified leads.",
        "Continuous creative testing pipeline powered by AI video and high-converting visuals."
      ],
      techStack: [
        "META ADS MANAGER",
        "ADVANTAGE+",
        "META CAPI",
        "WHATSAPP ADS",
        "GA4",
        "LOOKER STUDIO"
      ]
    }),
    buildSubService({
      slug: "ai-video-generation",
      categorySlug: "marketing",
      title: "AI Video Generation",
      shortLabel: "AI Video Generation",
      tagline:
        "Studio-quality AI commercials, product reels, and brand explainers produced fast.",
      headline:
        "Scroll-Stopping AI Video Creatives Without Traditional Shoot Costs",
      description:
        "Produce cinematic product promos, mascot-led brand reels, AI spokesperson ads, and multi-language video variations in days instead of months—designed specifically for Instagram Reels, Meta Ads, and landing pages.",
      heroImage:
        "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1920&q=85",
      heroBullets: [
        "Cinematic AI commercials, product reveals & mascot reels in days",
        "Multiple 3-second opening hooks per video for paid ad A/B testing",
        "Broadcast-ready 9:16 Reels, 4:5 Feed & 16:9 widescreen masters"
      ],
      metrics: [
        { stat: "5x", label: "Faster Production" },
        { stat: "80%", label: "Lower Shoot Cost" },
        { stat: "4K/9:16", label: "Reels & Widescreen" },
        { stat: "10+", label: "Hook Variations" }
      ],
      whoIsThisFor: [
        "Performance marketers needing 5–10 fresh video hooks per week for Meta & YouTube ads.",
        "E-commerce brands wanting studio-level product showcase videos for every SKU.",
        "Businesses using brand mascots (like Avi) or AI presenters for reels, onboarding, and explainers."
      ],
      deliverables: [
        {
          title: "AI Commercial & Product Reels",
          desc: "Photorealistic lighting, dynamic product reveals, and high-retention pacing."
        },
        {
          title: "Mascot & AI Presenter Videos",
          desc: "Consistent brand-character storytelling across ads, landing pages, and socials."
        },
        {
          title: "Multi-Hook Ad Variants",
          desc: "1 core video delivered with multiple 3-second opening hooks for ad testing."
        },
        {
          title: "Captions, SFX & Color Grade",
          desc: "Broadcast-ready sound design, kinetic subtitles, and platform-native aspect ratios."
        }
      ],
      process: [
        {
          step: "01",
          title: "Script & Hook Writing",
          desc: "Craft 3-second scroll-stoppers and clear call-to-action scripts."
        },
        {
          step: "02",
          title: "Storyboard & Brand Lock",
          desc: "Align visuals, mascot/product consistency, and tone."
        },
        {
          step: "03",
          title: "AI Generation & Editing",
          desc: "Produce scenes, lip-sync/voiceover, motion graphics, and sound."
        },
        {
          step: "04",
          title: "Multi-Format Delivery",
          desc: "Export 9:16 Reels, 4:5 Feed, and 16:9 YouTube masters."
        }
      ],
      problems: [
        "Studio video shoots costing thousands and taking 4 weeks for a single cut.",
        "Inconsistent brand visuals across ads and social reels."
      ],
      solutions: [
        "On-demand AI video studio delivering ad-ready reels in days at a fraction of the cost.",
        "Consistent visual identity and rapid variation testing for paid campaigns."
      ],
      techStack: [
        "AI VIDEO GEN",
        "VOICE SYNTHESIS",
        "MOTION GRAPHICS",
        "9:16 REELS",
        "AD HOOKS"
      ]
    }),
    buildSubService({
      slug: "performance-ad-creatives",
      categorySlug: "marketing",
      title: "Performance Ad Creatives",
      shortLabel: "Performance Ad Creatives",
      tagline:
        "High-converting static carousels, UGC scripts, and motion ad packs.",
      headline: "Creative That Actually Converts Cold Social Traffic",
      description:
        "On modern ad platforms, creative is targeting. We design direct-response static ads, comparison graphics, carousel stories, and motion snippets engineered to raise CTR and lower acquisition cost.",
      heroImage:
        "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1920&q=85",
      metrics: [
        { stat: "+2.1x", label: "Avg CTR Improvement" },
        { stat: "Weekly", label: "Creative Batches" },
        { stat: "Multi", label: "Ad Formats" },
        { stat: "A/B", label: "Hook Tested" }
      ],
      whoIsThisFor: [
        "Ad accounts stuck with rising CPMs and stagnant click-through rates.",
        "Brands wanting cohesive, high-trust ad visuals matching their website."
      ],
      deliverables: [
        {
          title: "Direct-Response Static Ads",
          desc: "Us-vs-Them, founder note, review highlight, and benefit callout graphics."
        },
        {
          title: "Carousel & Story Flows",
          desc: "Swipeable product breakdowns and step-by-step offer narratives."
        },
        {
          title: "Motion & Video Cutdowns",
          desc: "Snappy animated overlays and caption treatments for feeds and stories."
        },
        {
          title: "Creative Performance Review",
          desc: "Monthly breakdown of thumbstop ratio, hold rate, and winning angles."
        }
      ],
      process: [
        {
          step: "01",
          title: "Research & Angles",
          desc: "Extract top objections and desires from customer reviews."
        },
        {
          step: "02",
          title: "Concept Batching",
          desc: "Design varied visual styles across static and motion."
        },
        {
          step: "03",
          title: "Live Ad Testing",
          desc: "Deploy cleanly into structured test campaigns."
        },
        {
          step: "04",
          title: "Iterate Winners",
          desc: "Double down on winning hooks and visuals."
        }
      ],
      problems: [
        "Pretty brand graphics that get ignored in fast-scrolling social feeds.",
        "Running the same 2 ads for months until performance collapses."
      ],
      solutions: [
        "Conversion-first visual hierarchy designed for mobile feed attention.",
        "Predictable creative refresh cadence keeping CTR high."
      ],
      techStack: [
        "META CREATIVE",
        "FIGMA",
        "MOTION",
        "DIRECT RESPONSE",
        "A/B TESTING"
      ]
    }),
    buildSubService({
      slug: "google-paid-search-ads",
      categorySlug: "marketing",
      title: "Google & Paid Search Ads",
      shortLabel: "Google & Paid Search Ads",
      tagline:
        "Capture high-intent buyers actively searching on Google Search, Shopping, and YouTube.",
      headline:
        "High-Intent Google Search & Shopping Campaigns Built for Profit",
      description:
        "Reach customers the exact moment they search for your products or services. We structure tight keyword campaigns, Google Shopping feeds, and negative keyword shields that eliminate wasted clicks.",
      heroImage:
        "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1920&q=85",
      metrics: [
        { stat: "High", label: "Buyer Search Intent" },
        { stat: "Clean", label: "Merchant Center Feed" },
        { stat: "-35%", label: "Wasted Click Spend" },
        { stat: "GA4", label: "Enhanced Conversions" }
      ],
      whoIsThisFor: [
        "Shopify & WooCommerce stores scaling Google Shopping and Performance Max.",
        "Service companies wanting phone calls and quote requests from high-intent local/national searches."
      ],
      deliverables: [
        {
          title: "Search Campaign Architecture",
          desc: "Exact & phrase match ad groups with negative keyword lists blocking junk traffic."
        },
        {
          title: "Google Shopping & PMax Feeds",
          desc: "Optimized Merchant Center titles, GTINs, and margin-segmented product groups."
        },
        {
          title: "Landing Page Alignment",
          desc: "Message-matched landing sections driving higher Quality Score and lower CPC."
        },
        {
          title: "Call & Form Conversion Tracking",
          desc: "Enhanced conversions tracking real booked leads and purchases."
        }
      ],
      process: [
        {
          step: "01",
          title: "Keyword & Feed Audit",
          desc: "Identify profitable search terms and waste areas."
        },
        {
          step: "02",
          title: "Campaign Build",
          desc: "Launch clean ad groups, extensions, and Shopping feeds."
        },
        {
          step: "03",
          title: "Search Term Pruning",
          desc: "Weekly negative keyword sculpting and bid tuning."
        },
        {
          step: "04",
          title: "Scale Profitable SKUs",
          desc: "Shift spend toward highest-margin keywords and products."
        }
      ],
      problems: [
        "Broad match keywords burning thousands on irrelevant searches.",
        "Disapproved Merchant Center feeds or unoptimized PMax black boxes."
      ],
      solutions: [
        "Tight keyword governance, negative lists, and transparent search term control.",
        "Clean Shopping feed optimization paired with verified conversion tracking."
      ],
      techStack: [
        "GOOGLE ADS",
        "MERCHANT CENTER",
        "PERFORMANCE MAX",
        "GA4",
        "GTM"
      ]
    }),
    buildSubService({
      slug: "retargeting-lead-funnels",
      categorySlug: "marketing",
      title: "Retargeting & Lead Funnels",
      shortLabel: "Retargeting & Lead Funnels",
      tagline:
        "Turn bouncing visitors and warm leads into booked calls and repeat orders.",
      headline:
        "Automated Retargeting & Conversion Funnels That Close Warm Traffic",
      description:
        "Most visitors don't buy on their first click. We build multi-step retargeting sequences across Meta, WhatsApp, and landing pages that handle objections and bring warm prospects back to convert.",
      heroImage:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1920&q=85",
      metrics: [
        { stat: "2.4x", label: "Recovered Conversions" },
        { stat: "< 60s", label: "Lead Follow-Up" },
        { stat: "360°", label: "Multi-Touch Funnel" },
        { stat: "Auto", label: "CRM Nurture" }
      ],
      whoIsThisFor: [
        "Brands losing 97% of website visitors after their first visit.",
        "High-ticket services needing trust-building sequences before a prospect books."
      ],
      deliverables: [
        {
          title: "Segmented Retargeting Audiences",
          desc: "Separate offers for product viewers, cart abandoners, and video engagers."
        },
        {
          title: "Conversion Landing Pages",
          desc: "Fast, focused pages with clear social proof, FAQs, and frictionless CTAs."
        },
        {
          title: "WhatsApp & Email Follow-Ups",
          desc: "Instant automated lead nurture triggered the moment a form or cart is submitted."
        },
        {
          title: "Objection-Busting Ad Sequence",
          desc: "Reviews, demos, guarantees, and urgency ads tailored to warm users."
        }
      ],
      process: [
        {
          step: "01",
          title: "Drop-Off Mapping",
          desc: "Find where warm visitors stall before buying or booking."
        },
        {
          step: "02",
          title: "Audience & Offer Setup",
          desc: "Segment 7-day, 14-day, and 30-day retargeting pools."
        },
        {
          step: "03",
          title: "Funnel & Automation Build",
          desc: "Connect ads, landing pages, and instant WhatsApp/CRM alerts."
        },
        {
          step: "04",
          title: "Frequency & ROAS Tuning",
          desc: "Keep frequency healthy while maximizing recovery ROI."
        }
      ],
      problems: [
        "Showing the exact same cold ad repeatedly to people who already visited your checkout.",
        "Leads filling a form and waiting hours for a response."
      ],
      solutions: [
        "Dynamic proof-driven retargeting ads tailored to user intent.",
        "Instant automated lead capture and follow-up flows."
      ],
      techStack: [
        "META RETARGETING",
        "WHATSAPP FLOWS",
        "CRM SYNC",
        "LANDING PAGES",
        "GA4"
      ]
    }),
    buildSubService({
      slug: "meta-pixel-capi-tracking",
      categorySlug: "marketing",
      title: "Meta Pixel & CAPI Tracking",
      shortLabel: "Meta Pixel & CAPI Tracking",
      tagline:
        "Server-side conversion tracking so ad algorithms optimize on real purchases.",
      headline:
        "Accurate Server-Side Attribution Across Meta CAPI & GA4",
      description:
        "Browser ad blockers and iOS privacy restrictions hide up to 30% of conversions from standard pixels. We configure clean server-side Meta Conversions API (CAPI), GTM, and deduplicated events so your ads learn faster.",
      heroImage:
        "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1920&q=85",
      metrics: [
        { stat: "9.0+", label: "Event Match Quality" },
        { stat: "0", label: "Duplicate Events" },
        { stat: "+25%", label: "Tracked Conversions" },
        { stat: "100%", label: "Server-Side CAPI" }
      ],
      whoIsThisFor: [
        "Shopify, WooCommerce, and custom sites seeing mismatched sales between Ads Manager and backend.",
        "Advertisers with low Event Match Quality scores hurting Meta's optimization."
      ],
      deliverables: [
        {
          title: "Meta Pixel + Server-Side CAPI",
          desc: "Clean event deduplication across ViewContent, AddToCart, InitiateCheckout, Lead, and Purchase."
        },
        {
          title: "Google Tag Manager & GA4",
          desc: "Structured dataLayer implementation and Enhanced Conversions."
        },
        {
          title: "Event Match Quality Tuning",
          desc: "Properly hashed email, phone, and click ID parameters for higher match scores."
        },
        {
          title: "Live QA & Verification",
          desc: "Full end-to-end event payload testing before any ad spend scales."
        }
      ],
      process: [
        {
          step: "01",
          title: "Tracking Audit",
          desc: "Inspect missing parameters, duplicate fires, and dataLayer gaps."
        },
        {
          step: "02",
          title: "Server Container Setup",
          desc: "Configure CAPI and GTM server/native integrations."
        },
        {
          step: "03",
          title: "Event Deduplication",
          desc: "Match event_id pairs across browser and server cleanly."
        },
        {
          step: "04",
          title: "Payload Verification",
          desc: "Validate live test events inside Meta Events Manager & GA4 DebugView."
        }
      ],
      problems: [
        "Ad platforms optimizing blind because purchases aren't firing accurately.",
        "Double-counted purchase values inflating fake ROAS numbers."
      ],
      solutions: [
        "Clean, deduplicated browser + server tracking for true attribution.",
        "Higher Event Match Quality feeding Meta better buyer signals."
      ],
      techStack: [
        "META CAPI",
        "GOOGLE TAG MANAGER",
        "GA4",
        "DATALAYER",
        "SHOPIFY / WOO"
      ]
    })
  ]
};
