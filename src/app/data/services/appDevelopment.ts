import { buildSubService } from "./enrich";
import type { ServiceCategory } from "./types";

export const APP_DEVELOPMENT_CATEGORY: ServiceCategory = {
  slug: "app-development",
  index: "02",
  title: "App Development",
  tagline:
    "Native-feel iOS and Android apps engineered with Flutter and React Native.",
  summary:
    "Ship fast across both App Store and Google Play from a single unified codebase—complete with smooth 60fps UI, real-time APIs, payments, and push notifications.",
  overviewBody:
    "We engineer mobile apps in Flutter and React Native built for consumer retention and operational reliability—taking your product from interactive Figma prototypes to App Store and Play Store launch.",
  heroImage:
    "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1920&q=85",
  accentGradient: "from-cyan-600/30 via-slate-900/70 to-black/85",
  ctaLabel: "Explore App Development",
  metrics: [
    { stat: "2x", label: "Faster Time-to-Market" },
    { stat: "60fps", label: "Smooth Native UI" },
    { stat: "iOS+And", label: "Unified Codebase" },
    { stat: "40%", label: "Cost Efficiency" }
  ],
  highlights: [
    "Flutter cross-platform engineering with custom animations & state management",
    "React Native apps sharing TypeScript logic with your web platform",
    "End-to-end backend APIs, OTP auth, payments, maps & push notifications",
    "Full App Store & Google Play compliance, builds & release management"
  ],
  services: [
    buildSubService({
      slug: "flutter-app-development",
      categorySlug: "app-development",
      title: "Flutter App Development",
      shortLabel: "Flutter App Development",
      tagline:
        "Pixel-perfect, 60fps iOS and Android mobile apps from one Dart codebase.",
      headline: "High-Performance Flutter Apps Built for iOS & Android",
      description:
        "Build expressive, ultra-smooth consumer and enterprise mobile apps with Flutter. We deliver consistent design, offline caching, native device features, and rapid release cycles across both iOS and Android.",
      heroImage:
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1920&q=85",
      heroBullets: [
        "Single Dart codebase rendering 60fps across both iOS and Android",
        "Clean Riverpod/Bloc architecture, offline sync & Firebase push notifications",
        "Automated TestFlight & Google Play pipelines from day one"
      ],
      metrics: [
        { stat: "60fps", label: "Fluid Rendering" },
        { stat: "1 Code", label: "iOS & Android" },
        { stat: "50%", label: "Faster Feature Cycles" },
        { stat: "99.9%", label: "Crash-Free Sessions" }
      ],
      whoIsThisFor: [
        "Founders building consumer apps, marketplaces, or booking platforms targeting iOS and Android simultaneously.",
        "Brands wanting custom, fluid UI animations that feel identical on every screen size.",
        "Teams needing offline-first field ops, delivery, or service partner apps."
      ],
      deliverables: [
        {
          title: "Custom Flutter Architecture",
          desc: "Clean Riverpod/Bloc state management structured for effortless long-term feature growth."
        },
        {
          title: "Pixel-Perfect Adaptive UI",
          desc: "Responsive layouts adhering to iOS Cupertino and Android Material standards."
        },
        {
          title: "Native Integrations & Payments",
          desc: "Camera, GPS, biometrics, Razorpay/Stripe, and Firebase Cloud Messaging."
        },
        {
          title: "Store Submission & CI/CD",
          desc: "Automated TestFlight & Play Console pipelines plus full store approval support."
        }
      ],
      caseStudy: {
        client: "QuickServe Booking App",
        tag: "FLUTTER · REAL-TIME MAPS",
        title: "Cross-Platform Flutter Booking App Scaling to 120K+ Monthly Orders",
        summary:
          "Engineered customer and partner Flutter apps sharing one backend, featuring live driver tracking, UPI payments, and instant push notifications.",
        stats: [
          { value: "4.8★", label: "Store Rating" },
          { value: "42%", label: "Lower Dev Spend" }
        ],
        image:
          "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=85",
        accentColor: "#06b6d4"
      },
      process: [
        {
          step: "01",
          title: "Product Scoping",
          desc: "Define user journeys, screens, and offline/API requirements."
        },
        {
          step: "02",
          title: "Interactive Prototype",
          desc: "Validate mobile UX and navigation flows in Figma."
        },
        {
          step: "03",
          title: "Flutter Sprint Delivery",
          desc: "Weekly builds via TestFlight and Firebase App Distribution."
        },
        {
          step: "04",
          title: "Store Launch & Telemetry",
          desc: "Ship to both stores with Crashlytics and analytics active."
        }
      ],
      problems: [
        "Maintaining two separate Swift and Kotlin codebases draining time and budget.",
        "Inconsistent UI bugs between Android devices and iPhones."
      ],
      solutions: [
        "Single Flutter codebase delivering crisp, consistent 60fps UI everywhere.",
        "Shared automated tests, clean architecture, and faster feature shipping."
      ],
      techStack: [
        "FLUTTER",
        "DART",
        "RIVERPOD / BLOC",
        "FIREBASE",
        "SUPABASE",
        "FASTLANE"
      ]
    }),
    buildSubService({
      slug: "react-native-development",
      categorySlug: "app-development",
      title: "React Native Development",
      shortLabel: "React Native Development",
      tagline:
        "Scalable TypeScript mobile apps powered by React Native and native modules.",
      headline: "Production React Native Apps Built on Modern TypeScript",
      description:
        "Leverage the React ecosystem to ship reliable native iOS and Android apps with React Native & Expo—sharing types, API clients, and business logic seamlessly with your web platform.",
      heroImage:
        "https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=1920&q=85",
      heroBullets: [
        "TypeScript + Expo New Architecture sharing business logic with React web",
        "Instant Over-The-Air (OTA) updates for bugfixes without store wait times",
        "Native Apple Pay, Google Pay, UPI & Shopify/WooCommerce store sync"
      ],
      metrics: [
        { stat: "OTA", label: "Instant JS Updates" },
        { stat: "100%", label: "TypeScript Safety" },
        { stat: "2x", label: "Web-to-Mobile Velocity" },
        { stat: "Native", label: "Bridge Performance" }
      ],
      whoIsThisFor: [
        "SaaS and web platforms with existing React teams expanding to mobile apps.",
        "E-commerce brands launching native shopping apps tied to Shopify or WooCommerce.",
        "Startups wanting rapid iteration with Over-The-Air (OTA) bugfix deployments."
      ],
      deliverables: [
        {
          title: "React Native / Expo Codebase",
          desc: "Modern New Architecture builds with smooth Reanimated gestures and navigation."
        },
        {
          title: "Web & API Code Sharing",
          desc: "Unified TypeScript schemas and real-time API syncing with your web backend."
        },
        {
          title: "In-App Purchases & Subscriptions",
          desc: "RevenueCat, Apple Pay, Google Pay, and UPI/Stripe checkout flows."
        },
        {
          title: "EAS Build & OTA Releases",
          desc: "Streamlined cloud builds and instant patch updates without waiting on store queues."
        }
      ],
      process: [
        {
          step: "01",
          title: "Stack & API Audit",
          desc: "Align mobile screens with your existing backend or build fresh APIs."
        },
        {
          step: "02",
          title: "Mobile UI System",
          desc: "Design native tab bars, sheets, gestures, and dark/light modes."
        },
        {
          step: "03",
          title: "Agile Implementation",
          desc: "Deliver testable iOS and Android builds every sprint."
        },
        {
          step: "04",
          title: "Store Release",
          desc: "Configure deep links, push notifications, and publish to both stores."
        }
      ],
      problems: [
        "Web wrappers (WebViews) getting rejected by Apple App Store or feeling clunky.",
        "Mobile apps falling out of sync with web features and pricing."
      ],
      solutions: [
        "True native components via React Native that pass App Store review smoothly.",
        "Shared API contracts keeping web and mobile features synchronized."
      ],
      techStack: [
        "REACT NATIVE",
        "EXPO",
        "TYPESCRIPT",
        "REANIMATED",
        "REVENUECAT",
        "SUPABASE"
      ]
    }),
    buildSubService({
      slug: "cross-platform-ios-android",
      categorySlug: "app-development",
      title: "Cross-Platform iOS & Android",
      shortLabel: "Cross-Platform iOS & Android",
      tagline:
        "End-to-end mobile strategy, store apps, and e-commerce mobile companions.",
      headline: "One Unified Engineering Workflow for iOS & Android",
      description:
        "Not sure whether Flutter or React Native fits your product better? We match the right framework to your roadmap and deliver complete iOS + Android mobile products from concept to scale.",
      heroImage:
        "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?auto=format&fit=crop&w=1920&q=85",
      metrics: [
        { stat: "40%", label: "Budget Saved" },
        { stat: "2 Stores", label: "Simultaneous Launch" },
        { stat: "1 Team", label: "Unified Ownership" },
        { stat: "24/7", label: "Crash Telemetry" }
      ],
      whoIsThisFor: [
        "Businesses turning service workflows or Shopify/Woo stores into dedicated mobile apps.",
        "Founders wanting unbiased technical guidance between Flutter and React Native."
      ],
      deliverables: [
        {
          title: "Architecture & Stack Selection",
          desc: "Clear technical recommendation based on team, animations, and integrations."
        },
        {
          title: "Dual-Platform UI Implementation",
          desc: "Consistent polish across small phones, tablets, and notch/Dynamic Island layouts."
        },
        {
          title: "Deep Linking & Push Retention",
          desc: "Universal links and segmented push campaigns to drive daily active users."
        },
        {
          title: "Ongoing Maintenance & Upgrades",
          desc: "OS version updates, SDK upgrades, and feature iterations."
        }
      ],
      process: [
        {
          step: "01",
          title: "Technical Discovery",
          desc: "Choose Flutter vs. React Native based on product goals."
        },
        {
          step: "02",
          title: "UX & Design",
          desc: "Craft intuitive mobile navigation and micro-interactions."
        },
        {
          step: "03",
          title: "Dual-Platform Build",
          desc: "Verify on physical iOS and Android devices."
        },
        {
          step: "04",
          title: "Launch & Retain",
          desc: "Monitor analytics, crash rates, and store ratings."
        }
      ],
      problems: [
        "Fragmented freelance teams producing mismatched iOS and Android experiences.",
        "Apps launched without push notifications or analytics to retain users."
      ],
      solutions: [
        "One cohesive engineering pod owning design, code, backend, and store launch.",
        "Retention loops and analytics instrumented from day one."
      ],
      techStack: [
        "FLUTTER",
        "REACT NATIVE",
        "IOS",
        "ANDROID",
        "FIREBASE",
        "ONESIGNAL"
      ]
    }),
    buildSubService({
      slug: "mobile-ui-ux-prototyping",
      categorySlug: "app-development",
      title: "Mobile UI/UX & Prototyping",
      shortLabel: "Mobile UI/UX & Prototyping",
      tagline:
        "Thumb-friendly Figma prototypes, design systems, and micro-interactions.",
      headline:
        "Intuitive Mobile Experiences Designed Before Writing a Line of Code",
      description:
        "Great mobile apps win on clarity and speed of interaction. We design complete mobile UI systems, interactive Figma flows, and motion specs ready for Flutter or React Native engineering.",
      heroImage:
        "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1920&q=85",
      metrics: [
        { stat: "10 Days", label: "Clickable Prototype" },
        { stat: "100%", label: "Component System" },
        { stat: "+45%", label: "Onboarding Completion" },
        { stat: "0", label: "Dev Guesswork" }
      ],
      whoIsThisFor: [
        "Founders validating an app idea with investors or early users before full development.",
        "Existing apps with clunky navigation or high onboarding drop-off."
      ],
      deliverables: [
        {
          title: "User Flows & Wireframes",
          desc: "Frictionless onboarding, auth, and core task loops."
        },
        {
          title: "High-Fidelity Figma UI Kit",
          desc: "Reusable tokens, typography, icons, and dark/light theme components."
        },
        {
          title: "Clickable Tap-Through Prototype",
          desc: "Test the exact feel on a real phone before engineering begins."
        },
        {
          title: "Developer Handoff Specs",
          desc: "Clean spacing, states, empty/error screens, and motion specs."
        }
      ],
      process: [
        {
          step: "01",
          title: "UX Audit & Flows",
          desc: "Map every screen and eliminate unnecessary taps."
        },
        {
          step: "02",
          title: "Wireframing",
          desc: "Validate layout hierarchy rapidly."
        },
        {
          step: "03",
          title: "Visual Polish",
          desc: "Apply brand system, typography, and micro-states."
        },
        {
          step: "04",
          title: "Prototype Testing",
          desc: "Walk through on device and finalize dev handoff."
        }
      ],
      problems: [
        "Jumping straight into code without finalized UX causing expensive mid-build rewrites.",
        "Confusing multi-step onboarding driving users to uninstall within 60 seconds."
      ],
      solutions: [
        "Interactive Figma validation before engineering starts.",
        "Clean, progressive onboarding designed for instant first-minute value."
      ],
      techStack: [
        "FIGMA",
        "DESIGN SYSTEMS",
        "PROTOTYPING",
        "LOTTIE",
        "ACCESSIBILITY"
      ]
    }),
    buildSubService({
      slug: "app-backend-apis",
      categorySlug: "app-development",
      title: "App Backend & Real-Time APIs",
      shortLabel: "App Backend & Real-Time APIs",
      tagline:
        "Scalable auth, databases, webhooks, and real-time sync powering your mobile app.",
      headline: "Reliable Cloud Backends Engineered for Mobile Scale",
      description:
        "Every fast mobile app depends on a rock-solid backend. We architect secure REST/GraphQL APIs, OTP & OAuth authentication, real-time chat/status sync, and cloud storage.",
      heroImage:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1920&q=85",
      metrics: [
        { stat: "< 80ms", label: "API Latency" },
        { stat: "RLS", label: "Row-Level Security" },
        { stat: "Real-Time", label: "Live Sync" },
        { stat: "99.98%", label: "Cloud Uptime" }
      ],
      whoIsThisFor: [
        "Mobile apps needing real-time order tracking, chat, or booking availability.",
        "Store apps connecting directly to Shopify, WooCommerce, or custom databases."
      ],
      deliverables: [
        {
          title: "Database & Auth Architecture",
          desc: "PostgreSQL / Supabase / Firebase auth with phone OTP, Google, and Apple Sign-In."
        },
        {
          title: "REST & Real-Time APIs",
          desc: "Fast endpoints with pagination, caching, and WebSocket updates."
        },
        {
          title: "Payment & Webhook Security",
          desc: "Server-verified payment signatures, receipts, and subscription status."
        },
        {
          title: "Admin Panel & Analytics",
          desc: "Web control center to manage users, orders, and push broadcasts."
        }
      ],
      process: [
        {
          step: "01",
          title: "Schema Design",
          desc: "Model entities, permissions, and indexes for fast mobile queries."
        },
        {
          step: "02",
          title: "API Implementation",
          desc: "Build typed endpoints and automated tests."
        },
        {
          step: "03",
          title: "Security Hardening",
          desc: "Enforce token validation, rate limits, and row-level security."
        },
        {
          step: "04",
          title: "Monitoring",
          desc: "Enable error logging, uptime checks, and backups."
        }
      ],
      problems: [
        "Slow API calls making mobile screens freeze on cellular connections.",
        "Insecure client-side payment or permission checks."
      ],
      solutions: [
        "Lean payloads, edge caching, and optimistic UI updates.",
        "Strict server-side validation and encrypted user data storage."
      ],
      techStack: [
        "SUPABASE",
        "POSTGRESQL",
        "NODE.JS",
        "FASTAPI",
        "REDIS",
        "AWS / CLOUDFLARE"
      ]
    }),
    buildSubService({
      slug: "app-store-publishing",
      categorySlug: "app-development",
      title: "App Store & Play Store Launch",
      shortLabel: "App Store & Play Store Launch",
      tagline:
        "End-to-end compliance, TestFlight, ASO screenshots, and release automation.",
      headline: "Stress-Free Apple App Store & Google Play Deployment",
      description:
        "Avoid weeks of review rejections. We configure signing certificates, privacy manifests, store screenshots, ASO metadata, and automated release pipelines so your app ships smoothly.",
      heroImage:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1920&q=85",
      metrics: [
        { stat: "1st Pass", label: "Review Readiness" },
        { stat: "ASO", label: "Store Listing Setup" },
        { stat: "CI/CD", label: "Auto Build Pipeline" },
        { stat: "Both", label: "iOS & Android" }
      ],
      whoIsThisFor: [
        "Teams stuck in Apple App Store or Google Play rejection loops.",
        "Businesses preparing for their first mobile app launch."
      ],
      deliverables: [
        {
          title: "Guideline & Privacy Audit",
          desc: "Verify Apple Privacy Manifests, account deletion flows, and Play Data Safety forms."
        },
        {
          title: "Store Visuals & ASO Copy",
          desc: "High-converting screenshots, feature graphics, and keyword-tuned descriptions."
        },
        {
          title: "Automated Release Pipelines",
          desc: "Fastlane / EAS workflows for repeatable beta and production releases."
        },
        {
          title: "Post-Launch Hotfix Support",
          desc: "Rapid response for crash alerts or policy updates."
        }
      ],
      process: [
        {
          step: "01",
          title: "Compliance Check",
          desc: "Audit permissions, IAP rules, and privacy disclosures."
        },
        {
          step: "02",
          title: "Store Assets Prep",
          desc: "Create screenshots and metadata for all required device sizes."
        },
        {
          step: "03",
          title: "Beta & Submission",
          desc: "Run internal TestFlight / closed track verification before review."
        },
        {
          step: "04",
          title: "Phased Rollout",
          desc: "Launch smoothly and monitor user reviews and stability."
        }
      ],
      problems: [
        "Repeated App Store rejections stalling launch dates by weeks.",
        "Manual signing and build errors every time an update is needed."
      ],
      solutions: [
        "Pre-submission compliance checklist built from real store review experience.",
        "One-command automated builds and deployments."
      ],
      techStack: [
        "APP STORE CONNECT",
        "GOOGLE PLAY CONSOLE",
        "TESTFLIGHT",
        "FASTLANE",
        "EAS"
      ]
    })
  ]
};
