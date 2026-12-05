import React, { useCallback, useEffect, useMemo, useRef } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import {
  LiquidGlassCircleCarousel,
  type DeckPhoto,
  type GalleryDeck
} from "@/app/components/ui/liquid-glass-circle-carousel";
import { SERVICE_CATEGORIES } from "@/app/data/servicesCatalog";

interface ServicesPageProps {
  onNavigate: (page: string) => void;
  initialServiceIndex?: number;
  scrollToDetail?: boolean;
  onNavTintChange?: (tint: string | null) => void;
}

const HERO_MOSAIC_TILES = [
  {
    src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=420&q=75",
    pos: "top-[10%] left-[18%] w-32 h-24",
    delay: 0
  },
  {
    src: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=420&q=75",
    pos: "top-[7%] left-[44%] w-28 h-20",
    delay: 0.15
  },
  {
    src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=420&q=75",
    pos: "top-[12%] right-[16%] w-36 h-24",
    delay: 0.25
  },
  {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=420&q=75",
    pos: "top-[38%] left-[5%] w-32 h-22",
    delay: 0.1
  },
  {
    src: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=420&q=75",
    pos: "bottom-[16%] left-[24%] w-36 h-24",
    delay: 0.3
  },
  {
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=420&q=75",
    pos: "bottom-[22%] right-[18%] w-32 h-24",
    delay: 0.2
  },
  {
    src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=420&q=75",
    pos: "bottom-[10%] right-[8%] w-36 h-24",
    delay: 0.35
  }
];

const DECK_NAV_TINTS = [
  "rgba(12, 18, 36, 0.72)",   // Web Development
  "rgba(10, 14, 24, 0.72)",   // App Development
  "rgba(18, 14, 34, 0.72)",   // Marketing
  "rgba(10, 14, 22, 0.72)"    // SEO Services
];

export function ServicesPage({
  onNavigate,
  initialServiceIndex = 0,
  scrollToDetail = false,
  onNavTintChange
}: ServicesPageProps) {
  const carouselRef = useRef<HTMLDivElement>(null);

  const decks: readonly GalleryDeck[] = useMemo(
    () =>
      SERVICE_CATEGORIES.map((category, idx) => ({
        label: category.title,
        slug: category.slug,
        tagline: category.services.slice(0, 2).map((s) => s.shortLabel).join(" · "),
        accentTint: DECK_NAV_TINTS[idx],
        images: category.services.map((sub) => ({
          src: sub.heroImage,
          title: sub.title,
          alt: sub.headline,
          slug: sub.slug,
          tagline: sub.tagline
        }))
      })),
    []
  );

  const scrollToDecks = () => {
    carouselRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (scrollToDetail) {
      const timer = setTimeout(() => {
        carouselRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 140);
      return () => clearTimeout(timer);
    }
  }, [scrollToDetail, initialServiceIndex]);

  useEffect(() => {
    onNavTintChange?.("rgba(0, 0, 0, 0.42)");
    return () => {
      onNavTintChange?.(null);
    };
  }, [onNavTintChange]);

  const handleActiveDeckChange = useCallback(
    (_deck: GalleryDeck | null, index: number | null) => {
      if (index !== null && DECK_NAV_TINTS[index]) {
        onNavTintChange?.(DECK_NAV_TINTS[index]);
      } else {
        onNavTintChange?.("rgba(7, 28, 34, 0.5)");
      }
    },
    [onNavTintChange]
  );

  const handleSelectPhoto = useCallback(
    (photo: DeckPhoto) => {
      if (photo.slug) {
        onNavigate(`services/${photo.slug}`);
      }
    },
    [onNavigate]
  );

  const handleSelectCategory = useCallback(
    (deck: GalleryDeck) => {
      if (deck.slug) {
        onNavigate(`services/${deck.slug}`);
      }
    },
    [onNavigate]
  );

  return (
    <div className="bg-black text-white selection:bg-blue-600 selection:text-white min-h-screen font-sans overflow-x-clip">
      {/* ── 1. FULL-SCREEN OPENING BLACK HERO WITH FLOATING MOSAIC TILES ── */}
      <section className="relative min-h-[100dvh] flex items-center justify-center px-6 pt-24 pb-16 bg-black overflow-hidden">
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 pointer-events-none"
        >
          {HERO_MOSAIC_TILES.map((tile, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 0.78, scale: 1, y: [0, -8, 0] }}
              transition={{
                opacity: { duration: 0.8, delay: tile.delay },
                scale: { duration: 0.8, delay: tile.delay },
                y: {
                  duration: 6 + idx,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: tile.delay
                }
              }}
              className={`absolute ${tile.pos} rounded-lg overflow-hidden border border-white/15 shadow-2xl`}
            >
              <img
                src={tile.src}
                alt=""
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/15" />
            </motion.div>
          ))}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.45),rgba(0,0,0,0.68)_78%)]" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs sm:text-sm text-white/75 tracking-wide font-medium"
          >
            From first idea to scalable growth
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06 }}
            className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.02] text-white"
          >
            We Design it, Build it,
            <br />
            &amp; Help You Scale it.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            className="text-neutral-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-light"
          >
            Web Development, App Development, Meta &amp; AI Video Marketing, and
            SEO Services—explore our 4 interactive Liquid Glass service decks
            below.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="flex flex-wrap items-center justify-center gap-3 pt-2"
          >
            <motion.button
              onClick={() => onNavigate("contact")}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="bg-white hover:bg-neutral-100 text-black text-xs sm:text-sm font-semibold px-7 py-3.5 rounded-full shadow-xl cursor-pointer transition-colors"
            >
              Book a consultation
            </motion.button>
            <motion.button
              onClick={scrollToDecks}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="border border-white/25 hover:border-white/60 bg-white/[0.06] hover:bg-white/[0.12] backdrop-blur-md text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-full cursor-pointer transition-all inline-flex items-center gap-2"
            >
              <span>Explore Service Decks</span>
              <ArrowDown size={14} />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ── 2. INTERACTIVE 3D LIQUID GLASS CIRCLE CAROUSEL (4 SERVICE DECKS) ── */}
      <div ref={carouselRef} className="w-full border-t border-white/10">
        <LiquidGlassCircleCarousel
          galleries={decks}
          duration={16}
          heading="Core Service Divisions"
          subtitle="Scroll over or click any service deck to orbit through specialized capabilities—click any card to view its dedicated page."
          initialDeckIndex={scrollToDetail ? initialServiceIndex : null}
          onSelectPhoto={handleSelectPhoto}
          onSelectCategory={handleSelectCategory}
          onActiveDeckChange={handleActiveDeckChange}
          style={{
            width: "100vw",
            maxWidth: "100%",
            height: "max(680px, 100svh)"
          }}
        />
      </div>

      {/* ── 3. BOTTOM DISCOVERY CTA ── */}
      <section className="bg-black text-white py-24 border-t border-white/10 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2
            className="text-white font-black uppercase tracking-tight leading-[0.98] mb-5"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: "clamp(2.2rem, 4.5vw, 3.75rem)"
            }}
          >
            Ready to Launch &amp; Scale With BePrompter?
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg mb-9 max-w-2xl mx-auto">
            Book a consultation to scope your WooCommerce/Shopify build,
            Flutter/React Native mobile app, Meta ad &amp; AI video system, or
            SEO roadmap.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <motion.button
              onClick={() => onNavigate("contact")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="bg-white text-black hover:bg-neutral-100 text-sm font-semibold px-8 py-4 rounded-full inline-flex items-center gap-2.5 cursor-pointer shadow-lg"
            >
              <span>Book a Free Strategy Call</span>
              <ArrowRight size={16} />
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  );
}
