"use client";

import { motion } from "motion/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/app/components/ui/accordion";

export type TextRevealFaqItem = {
  id?: string;
  question: string;
  answer: string;
};

export type TextRevealFAQsProps = {
  items: TextRevealFaqItem[];
  title?: string;
  subtitle?: string;
  supportLabel?: string;
  supportActionLabel?: string;
  onContactClick?: () => void;
  defaultOpenFirst?: boolean;
  className?: string;
};

export default function TextRevealFAQs({
  items,
  title = "FAQs",
  subtitle = "Common questions about scope, timeline, and engineering ownership.",
  supportLabel = "Can’t find what you’re looking for? Reach out to our",
  supportActionLabel = "engineering team",
  onContactClick,
  defaultOpenFirst = true,
  className = "",
}: TextRevealFAQsProps) {
  const normalized = items.map((item, idx) => ({
    ...item,
    id: item.id ?? `faq-${idx}`,
  }));

  const supportText = (
    <>
      {supportLabel}{" "}
      {onContactClick ? (
        <button
          type="button"
          onClick={onContactClick}
          className="text-blue-400 hover:text-blue-300 font-medium hover:underline cursor-pointer transition-colors"
        >
          {supportActionLabel}
        </button>
      ) : (
        <a
          href="#contact"
          className="text-blue-400 hover:text-blue-300 font-medium hover:underline"
        >
          {supportActionLabel}
        </a>
      )}{" "}
      for direct assistance.
    </>
  );

  return (
    <section
      className={`py-20 md:py-28 bg-[#050811] text-white border-t border-white/10 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 md:grid-cols-5 md:gap-14">
          <div className="md:col-span-2 md:sticky md:top-28 md:self-start">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              {title}
            </h2>
            <p className="text-neutral-400 mt-4 text-balance text-base sm:text-lg leading-relaxed">
              {subtitle}
            </p>
            <p className="text-neutral-400 mt-6 hidden text-sm leading-relaxed md:block">
              {supportText}
            </p>
          </div>

          <div className="md:col-span-3">
            <Accordion
              type="single"
              collapsible
              defaultValue={defaultOpenFirst ? normalized[0]?.id : undefined}
            >
              {normalized.map((item) => (
                <AccordionItem
                  key={item.id}
                  value={item.id}
                  className="border-b border-white/15"
                >
                  <AccordionTrigger className="cursor-pointer py-5 text-left text-base sm:text-lg font-medium text-white hover:no-underline hover:text-blue-300 transition-colors [&>svg]:text-neutral-400">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-neutral-300 pb-6">
                    <BlurredStagger key={item.id} text={item.answer} />
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <p className="text-neutral-400 mt-2 text-sm md:hidden">
            {supportText}
          </p>
        </div>
      </div>
    </section>
  );
}

export const BlurredStagger = ({ text }: { text: string }) => {
  const words = text.split(" ");

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.012,
      },
    },
  };

  const letterAnimation = {
    hidden: {
      opacity: 0,
      filter: "blur(8px)",
    },
    show: {
      opacity: 1,
      filter: "blur(0px)",
    },
  };

  return (
    <div className="w-full">
      <motion.p
        variants={container}
        initial="hidden"
        animate="show"
        className="text-sm sm:text-base leading-relaxed text-neutral-300"
      >
        {words.map((word, wordIdx) => (
          <span
            key={wordIdx}
            className="inline-block whitespace-nowrap"
          >
            {word.split("").map((char, charIdx) => (
              <motion.span
                key={charIdx}
                variants={letterAnimation}
                transition={{ duration: 0.28 }}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
            {wordIdx < words.length - 1 ? "\u00A0" : ""}
          </span>
        ))}
      </motion.p>
    </div>
  );
};
