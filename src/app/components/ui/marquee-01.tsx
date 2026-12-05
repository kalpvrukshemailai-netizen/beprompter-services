import { Card, CardContent } from "@/app/components/ui/card";
import { Marquee } from "@/app/components/ui/marquee-01-utils/marquee";

export type MarqueeReview = {
  name: string;
  username: string;
  body: string;
  profile?: string;
  accent?: string;
};

const DEFAULT_REVIEWS: MarqueeReview[] = [
  {
    name: "Sarah Mitchel",
    username: "CTO · Ility",
    body: "“BePrompter transformed our customer platform and core architecture. Execution speed and reliability exceeded every benchmark we set.”",
    accent: "bg-blue-600 text-white",
  },
  {
    name: "James Okafor",
    username: "Managing Director · MOXY",
    body: "“From brand system to full-stack product launch, BePrompter delivered on time, on budget, and without handoff friction.”",
    accent: "bg-neutral-900 text-white",
  },
  {
    name: "Dr. Priya Nair",
    username: "Co-Founder & CEO · Edfundo",
    body: "“Their automated CRM, WhatsApp, and paid acquisition workflows generated 580% ROI in the first six months.”",
    accent: "bg-emerald-600 text-white",
  },
  {
    name: "Rohan Mehta",
    username: "Head of Digital Growth",
    body: "“Transparent weekly sprints, clean TypeScript code, and measurable storefront speed gains across mobile checkout.”",
    accent: "bg-indigo-600 text-white",
  },
  {
    name: "Aarav Kapoor",
    username: "Founder · Studio K",
    body: "“Moving our Shopify Plus storefront to headless Hydrogen lifted conversion rates immediately while dropping mobile load times under 1s.”",
    accent: "bg-sky-600 text-white",
  },
  {
    name: "Elena Vance",
    username: "VP Product · FinStack",
    body: "“One dedicated engineering team handling React, native iOS/Android, and technical SEO saved us months of agency coordination.”",
    accent: "bg-violet-600 text-white",
  },
];

const ReviewCard = ({
  profile,
  name,
  username,
  body,
  accent = "bg-neutral-900 text-white",
}: MarqueeReview) => {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Card className="relative h-full w-72 sm:w-80 cursor-default overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs hover:border-neutral-300 transition-colors p-5">
      <CardContent className="p-0 flex flex-col gap-3">
        <div className="flex flex-row items-center gap-3">
          {profile ? (
            <img
              className="rounded-full object-cover size-9 border border-black/10 shrink-0"
              width={36}
              height={36}
              alt={name}
              src={profile}
            />
          ) : (
            <div
              className={`size-9 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${accent}`}
              aria-hidden="true"
            >
              {initials}
            </div>
          )}
          <div className="flex flex-col min-w-0">
            <p className="text-sm font-semibold text-neutral-950 truncate">{name}</p>
            <p className="text-xs font-medium text-neutral-500 truncate">
              {username}
            </p>
          </div>
        </div>
        <p className="text-sm leading-relaxed text-neutral-700 line-clamp-3">
          {body}
        </p>
      </CardContent>
    </Card>
  );
};

export default function TestimonialMarquee({
  reviews = DEFAULT_REVIEWS,
}: {
  reviews?: MarqueeReview[];
}) {
  const mid = Math.ceil(reviews.length / 2);
  const firstRow = reviews.slice(0, mid);
  const secondRow = reviews.slice(mid);

  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden py-2">
      <Marquee pauseOnHover className="[--duration:26s]">
        {firstRow.map((review) => (
          <ReviewCard key={review.name} {...review} />
        ))}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:26s] mt-2">
        {secondRow.map((review) => (
          <ReviewCard key={review.name} {...review} />
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 sm:w-1/4 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 sm:w-1/4 bg-gradient-to-l from-white to-transparent" />
    </div>
  );
}
