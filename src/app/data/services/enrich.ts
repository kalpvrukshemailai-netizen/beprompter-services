import type {
  ServiceCapability,
  ServiceCaseStudy,
  ServiceFAQ,
  ServiceTestimonial,
  SubServiceItem
} from "./types";

export interface BaseSubServiceInput
  extends Omit<
    SubServiceItem,
    | "heroBullets"
    | "capabilities"
    | "caseStudy"
    | "testimonial"
    | "whyChoose"
    | "faqs"
  > {
  heroBullets?: string[];
  capabilities?: ServiceCapability[];
  caseStudy?: ServiceCaseStudy;
  testimonial?: ServiceTestimonial;
  whyChoose?: string[];
  faqs?: ServiceFAQ[];
}

const CAPABILITY_FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1600&q=85",
];

export function buildSubService(input: BaseSubServiceInput): SubServiceItem {
  const deliverables = input.deliverables;

  const fallbackPool = CAPABILITY_FALLBACK_IMAGES.filter(
    (img) => img !== input.heroImage
  );

  const capabilities: ServiceCapability[] =
    input.capabilities ??
    deliverables.map((d, idx) => ({
      title: d.title,
      subtitle: `${input.shortLabel} · Pillar 0${idx + 1}`,
      description: d.desc,
      bullets: [
        input.solutions[idx % input.solutions.length] || d.desc,
        input.whoIsThisFor[idx % input.whoIsThisFor.length] || input.tagline
      ],
      image:
        idx === 0
          ? input.heroImage
          : fallbackPool[(idx - 1) % fallbackPool.length]
    }));

  const caseStudy: ServiceCaseStudy = input.caseStudy ?? {
    client: `${input.shortLabel} Deployment`,
    tag: input.techStack.slice(0, 2).join(" · "),
    title: `Scaling ${input.shortLabel} for High-Growth Revenue`,
    summary: input.description,
    stats: input.metrics.slice(0, 2).map((m) => ({
      value: m.stat,
      label: m.label
    })),
    image: input.heroImage,
    accentColor: "#2563FF"
  };

  const testimonial: ServiceTestimonial = input.testimonial ?? {
    quote: `BePrompter transformed our ${input.title.toLowerCase()} pipeline. Their engineering discipline, transparent sprint delivery, and measurable results exceeded every benchmark we set.`,
    author: "Rohan Mehta",
    role: "Head of Digital Growth",
    company: "Enterprise Partner",
    impact: `${input.metrics[0]?.stat ?? "3x"} ${input.metrics[0]?.label ?? "Verified Lift"}`
  };

  const heroBullets: string[] =
    input.heroBullets ?? input.whoIsThisFor.slice(0, 3);

  const whyChoose: string[] = input.whyChoose ?? [
    `Dedicated senior architects specializing in ${input.techStack.slice(0, 3).join(", ")}`,
    "Zero cookie-cutter templates — every system built for conversion and speed",
    "Weekly sprint demos, transparent milestones, and 100% ownership of your assets",
    "Post-launch monitoring, conversion tracking, and direct Slack/WhatsApp support"
  ];

  const faqs: ServiceFAQ[] = input.faqs ?? [
    {
      question: `How long does a typical ${input.title} project take?`,
      answer: `Most ${input.title} engagements launch their first production milestone in 2 to 5 weeks depending on scope, custom integrations, and review cycles.`
    },
    {
      question: `What technologies do you use for ${input.shortLabel}?`,
      answer: `We build primarily with ${input.techStack.join(", ")}—selected for speed, maintainability, and zero vendor lock-in.`
    },
    {
      question: `Do we get full ownership and post-launch support?`,
      answer: `Yes. You receive 100% ownership of your code, store, creatives, or ad accounts alongside structured post-launch optimization and support.`
    },
    {
      question: `How do we get started with BePrompter?`,
      answer: `Book a free strategy consultation and our lead architect will audit your current setup and share a clear timeline and scope blueprint within 24 hours.`
    }
  ];

  return {
    ...input,
    heroBullets,
    capabilities,
    caseStudy,
    testimonial,
    whyChoose,
    faqs
  };
}
