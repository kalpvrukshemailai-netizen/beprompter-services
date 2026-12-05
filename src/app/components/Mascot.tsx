import React from "react";
import { motion } from "motion/react";
import { twMerge } from "tailwind-merge";

export type MascotVariant = "businessman" | "self" | "self-leaning" | "creator" | "avi-peeking";

const MASCOT_ASSETS: Record<MascotVariant, { src: string; alt: string }> = {
  businessman: {
    src: "/images/mascot/businessman.png",
    alt: "BePrompter Mascot in Business Suit"
  },
  self: {
    src: "/images/mascot/self.png",
    alt: "BePrompter Mascot Standing"
  },
  "self-leaning": {
    src: "/images/mascot/self-leaning.png",
    alt: "BePrompter Mascot Leaning Against Service Card"
  },
  creator: {
    src: "/images/mascot/creator.png",
    alt: "BePrompter Mascot as Content Creator"
  },
  "avi-peeking": {
    src: "/images/mascot/avi-peeking.png",
    alt: "Avi Mascot Peeking Over Card"
  }
};

interface MascotProps {
  variant: MascotVariant;
  className?: string;
  imgClassName?: string;
  glow?: "blue" | "light" | "none";
  float?: boolean;
  delay?: number;
}

/**
 * Reusable BePrompter 3D mascot cutout with entrance motion, optional floating drift,
 * and surface-appropriate drop shadows / electric-blue backlight.
 */
export function Mascot({
  variant,
  className = "",
  imgClassName = "",
  glow = "none",
  float = false,
  delay = 0.15
}: MascotProps) {
  const asset = MASCOT_ASSETS[variant];

  const dropShadowClass =
    glow === "blue"
      ? "drop-shadow-[0_24px_45px_rgba(37,99,255,0.28)]"
      : glow === "light"
      ? "drop-shadow-[0_18px_30px_rgba(11,23,48,0.16)]"
      : "drop-shadow-[0_20px_35px_rgba(0,0,0,0.35)]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
      className={twMerge("relative select-none pointer-events-none", className)}
    >
      {glow === "blue" && (
        <div
          aria-hidden="true"
          className="absolute inset-x-[12%] top-[14%] bottom-[8%] rounded-full bg-[#2563FF]/25 blur-3xl -z-10"
        />
      )}

      <motion.img
        src={asset.src}
        alt={asset.alt}
        loading="eager"
        decoding="async"
        animate={float ? { y: [0, -6, 0] } : undefined}
        transition={
          float
            ? { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
            : undefined
        }
        className={twMerge("w-full h-auto object-contain", dropShadowClass, imgClassName)}
      />
    </motion.div>
  );
}
