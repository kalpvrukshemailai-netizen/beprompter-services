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
    name: "Yashivi Shah",
    username: "Verified Client Partner",
    body: "“BePrompter transformed our customer platform and core architecture. Execution speed and reliability exceeded every benchmark we set.”",
    accent: "bg-blue-600 text-white",
  },
  {
    name: "Moxit Mehta",
    username: "Verified Client Partner",
    body: "“From brand system to full-stack product launch, BePrompter delivered on time, on budget, and without handoff friction.”",
    accent: "bg-neutral-900 text-white",
  },
  {
    name: "Santosh Prasad",
    username: "Verified Client Partner",
    body: "“Their automated CRM, WhatsApp, and acquisition workflows delivered measurable growth while one team handled everything end to end.”",
    accent: "bg-emerald-600 text-white",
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
  const firstRow = reviews;
  const secondRow = reviews.length > 1 ? [...reviews.slice(1), reviews[0]] : reviews;

  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden py-2">
      <Marquee pauseOnHover className="[--duration:26s]">
        {firstRow.map((review, idx) => (
          <ReviewCard key={`r1-${idx}-${review.name}`} {...review} />
        ))}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:26s] mt-2">
        {secondRow.map((review, idx) => (
          <ReviewCard key={`r2-${idx}-${review.name}`} {...review} />
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 sm:w-1/4 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 sm:w-1/4 bg-gradient-to-l from-white to-transparent" />
    </div>
  );
}
