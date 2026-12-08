import React, { useCallback, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { projects } from "@/app/portfolio/data/projects.js";
import "@/app/portfolio/portfolio.css";
import {
  HelixRibbonHero,
  type HelixProject
} from "@/app/components/ui/helix-ribbon-hero";
import {
  VeerHeroArtwork,
  VeerPresentation
} from "@/app/portfolio/components/VeerPresentation.jsx";
import {
  KvatamHeroArtwork,
  KvatamPresentation
} from "@/app/portfolio/components/KvatamPresentation.jsx";
import {
  UpAwayHeroArtwork,
  UpAwayPresentation
} from "@/app/portfolio/components/UpAwayPresentation.jsx";
import {
  HskHeroArtwork,
  HskPresentation
} from "@/app/portfolio/components/HskPresentation.jsx";
import {
  AarohHeroArtwork,
  AarohPresentation
} from "@/app/portfolio/components/AarohPresentation.jsx";
import {
  AdvaitHeroArtwork,
  AdvaitPresentation
} from "@/app/portfolio/components/AdvaitPresentation.jsx";
import {
  BeprompterHeroArtwork,
  BeprompterPresentation
} from "@/app/portfolio/components/BeprompterPresentation.jsx";
import {
  SocialMediaHeroArtwork,
  SocialMediaPresentation
} from "@/app/portfolio/components/SocialMediaPresentation.jsx";

interface PortfolioProjectRecord {
  number: string;
  name: string;
  titleLines?: string[];
  slug: string;
  domain: string;
  url?: string | null;
  eyebrow: string;
  description: string;
  status: string;
  accent: string;
  artwork: string;
  facts?: string[];
  ready?: boolean;
}

const ARTWORK_HERO: Record<string, React.ComponentType<any>> = {
  veer: VeerHeroArtwork,
  kvatam: KvatamHeroArtwork,
  upaway: UpAwayHeroArtwork,
  hsk: HskHeroArtwork,
  aaroh: AarohHeroArtwork,
  advait: AdvaitHeroArtwork,
  beprompter: BeprompterHeroArtwork,
  social: SocialMediaHeroArtwork
};

const PRESENTATIONS: Record<string, React.ComponentType<any>> = {
  veer: VeerPresentation,
  kvatam: KvatamPresentation,
  upaway: UpAwayPresentation,
  hsk: HskPresentation,
  aaroh: AarohPresentation,
  advait: AdvaitPresentation,
  beprompter: BeprompterPresentation,
  social: SocialMediaPresentation
};

const CARD_PREFIX: Record<string, string> = {
  "veer-elegance": "veer",
  kvatam: "kvatam",
  "up-away": "upaway",
  "hsk-builders": "hsk",
  aaroh: "aaroh",
  "advait-clinic": "advait",
  "beprompter-ai": "beprompter",
  "social-media-management": "social"
};

const PORTFOLIO_LIST = projects as PortfolioProjectRecord[];
const TOTAL_COUNT = String(PORTFOLIO_LIST.length).padStart(2, "0");

function ProjectArtwork({
  project,
  compact = false,
  priority = false
}: {
  project: PortfolioProjectRecord;
  compact?: boolean;
  priority?: boolean;
}) {
  const HeroArtwork = project.ready ? ARTWORK_HERO[project.artwork] : null;
  if (HeroArtwork) {
    return <HeroArtwork project={project} compact={compact} priority={priority} />;
  }
  return (
    <div className={`placeholder-art ${project.accent} ${compact ? "compact" : ""}`}>
      <div className="placeholder-grid" />
      <span className="placeholder-index">
        {project.number} / {TOTAL_COUNT}
      </span>
      <span className="placeholder-monogram">
        {project.name
          .split(/\s|&/)
          .filter(Boolean)
          .slice(0, 2)
          .map((x) => x[0])
          .join("")}
      </span>
      <span className="placeholder-wordmark">{project.name}</span>
      <span className="placeholder-note">PROJECT VISUALS TO BE ADDED</span>
    </div>
  );
}

function ProjectContextBar({
  active,
  onIndex
}: {
  active: PortfolioProjectRecord;
  onIndex: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="topbar"
    >
      <button
        type="button"
        className="index-button"
        onClick={onIndex}
        aria-label="Back to all projects"
      >
        <span>←</span> ALL PROJECTS
      </button>
      <span className="topbar-divider" />
      <span className="topbar-label">
        {active.name} <span> / </span> {active.eyebrow}
      </span>
      <div className="topbar-right">
        <span className="topbar-counter is-project">
          {active.number} / {TOTAL_COUNT}
        </span>
      </div>
    </motion.div>
  );
}

function Progress({ current }: { current: number }) {
  return (
    <div
      className="progress-track"
      aria-label={`Project ${current} of ${PORTFOLIO_LIST.length}`}
    >
      {PORTFOLIO_LIST.map((p, i) => (
        <span
          key={p.slug}
          className={
            i + 1 === current ? "active" : i + 1 < current ? "done" : ""
          }
        />
      ))}
    </div>
  );
}

const PORTFOLIO_FILTERS = [
  { id: "all", label: "All Work" },
  { id: "commerce", label: "Commerce & Retail" },
  { id: "spaces", label: "Real Estate & Hardware" },
  { id: "growth", label: "AI & Social Growth" }
] as const;

const HELIX_PROJECTS: HelixProject[] = [
  { src: "/assets/veer-home-desktop.webp", title: "Client 01", slug: "veer-elegance" },
  { src: "/assets/kvatam-home-desktop.webp", title: "Client 02", slug: "kvatam" },
  { src: "/assets/upaway-home-desktop.webp", title: "Client 03", slug: "up-away" },
  { src: "/assets/hsk-home-desktop.webp", title: "Client 04", slug: "hsk-builders" },
  { src: "/assets/aaroh-home-desktop.webp", title: "Client 05", slug: "aaroh" },
  { src: "/assets/advait-home-desktop.webp", title: "Client 06", slug: "advait-clinic" },
  { src: "/assets/beprompter-feed-desktop.webp", title: "Client 07", slug: "beprompter-ai" },
  { src: "/assets/social-veer-elegance-grid.webp", title: "Client 08", slug: "social-media-management" },
  { src: "/assets/veer-collections-desktop.webp", title: "Index", slug: "veer-elegance" },
  { src: "/assets/kvatam-stone-detail-desktop.webp", title: "Journal", slug: "kvatam" },
  { src: "/assets/aaroh-product-desktop.webp", title: "Studio", slug: "aaroh" },
  { src: "/assets/beprompter-studio-desktop.webp", title: "Archive", slug: "beprompter-ai" }
];

function matchesFilter(slug: string, filterId: string) {
  if (filterId === "all") return true;
  if (filterId === "commerce")
    return slug === "veer-elegance" || slug === "kvatam" || slug === "up-away";
  if (filterId === "spaces")
    return slug === "hsk-builders" || slug === "aaroh" || slug === "advait-clinic";
  if (filterId === "growth")
    return slug === "beprompter-ai" || slug === "social-media-management";
  return true;
}

function IndexView({ onOpen }: { onOpen: (slug: string) => void }) {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filteredProjects = useMemo(
    () => PORTFOLIO_LIST.filter((p) => matchesFilter(p.slug, activeFilter)),
    [activeFilter]
  );

  return (
    <div className="index-view relative overflow-hidden">
      {/* Subtle Ambient Floating Glow */}
      <motion.div
        aria-hidden
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.35, 0.55, 0.35]
        }}
        transition={{ repeat: Infinity, duration: 9, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 right-[8%] w-[420px] h-[420px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(180,138,86,0.22), rgba(113,60,27,0.06) 65%, transparent)"
        }}
      />

      <section className="index-intro" style={{ paddingTop: "36px" }}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="eyebrow"
        >
          <span className="eyebrow-dot" /> BEPROMPTER · SELECTED WORK ({TOTAL_COUNT})
        </motion.div>

        <h1>
          <span className="block overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              Work that
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.78, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <em>moves ideas forward.</em>
            </motion.span>
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="intro-bottom"
        >
          <p>
            A considered selection of digital experiences, platforms and ideas
            brought to life.
          </p>

          <div className="flex flex-wrap items-center gap-2">
            {PORTFOLIO_FILTERS.map((f) => {
              const selected = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveFilter(f.id)}
                  className="relative px-3.5 py-1.5 rounded-full text-[11px] font-semibold tracking-wide transition-colors cursor-pointer"
                  style={{
                    color: selected ? "#fbf5ef" : "#74645a",
                    border: "1px solid rgba(69, 45, 32, 0.16)"
                  }}
                >
                  {selected && (
                    <motion.span
                      layoutId="portfolioFilterPill"
                      className="absolute inset-0 rounded-full -z-10"
                      style={{ background: "#211a16" }}
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
              className="hidden sm:inline-block ml-3"
            >
              SCROLL TO EXPLORE ↓
            </motion.span>
          </div>
        </motion.div>
      </section>

      <motion.section layout className="project-index-grid">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => {
            const prefix = CARD_PREFIX[project.slug];
            const isPriority = idx < 2;
            const staggerDelay = (idx % 2) * 0.12;

            if (prefix) {
              const cardModifier = `${prefix}-index-card`;
              const exploreModifier = `${prefix}-card-explore`;
              return (
                <motion.a
                  key={project.slug}
                  layout
                  href={`/portfolio/${project.slug}`}
                  className={`project-index-card featured ${cardModifier}`}
                  initial={{ opacity: 0, y: 36, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.65,
                    delay: staggerDelay,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  whileHover={{ y: -6 }}
                  onClick={(event) => {
                    if (
                      !event.metaKey &&
                      !event.ctrlKey &&
                      !event.shiftKey &&
                      !event.altKey
                    ) {
                      event.preventDefault();
                      onOpen(project.slug);
                    }
                  }}
                >
                  <div className="card-visual">
                    <ProjectArtwork
                      project={project}
                      compact
                      priority={isPriority}
                    />
                    <span className="card-arrow">↗</span>
                  </div>
                  <div className="card-meta">
                    <span>
                      {project.number} / {TOTAL_COUNT}
                    </span>
                    <span>{project.eyebrow}</span>
                  </div>
                  <div className="card-title-row">
                    <h2>{project.name}</h2>
                    <span className={`card-open ${exploreModifier}`}>
                      EXPLORE <i>↗</i>
                    </span>
                  </div>
                </motion.a>
              );
            }
            return (
              <motion.button
                type="button"
                key={project.slug}
                layout
                className={`project-index-card ${project.ready ? "featured" : ""}`}
                initial={{ opacity: 0, y: 36, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: staggerDelay,
                  ease: [0.16, 1, 0.3, 1]
                }}
                whileHover={{ y: -6 }}
                onClick={() => onOpen(project.slug)}
              >
                <div className="card-visual">
                  <ProjectArtwork
                    project={project}
                    compact
                    priority={isPriority}
                  />
                  <span className="card-arrow">↗</span>
                </div>
                <div className="card-meta">
                  <span>
                    {project.number} / {TOTAL_COUNT}
                  </span>
                  <span>{project.eyebrow}</span>
                </div>
                <div className="card-title-row">
                  <h2>{project.name}</h2>
                  <span className="card-open">EXPLORE ↗</span>
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </motion.section>
      <div className="index-footer">
        <span>BEPROMPTER®</span>
        <span>TECHNOLOGY. CREATIVITY. BUILT FOR BUSINESS.</span>
        <span>END OF INDEX — {TOTAL_COUNT} PROJECTS</span>
      </div>
    </div>
  );
}

function ProjectView({
  project,
  index,
  onSelectProject,
  onIndex,
  onLightboxChange
}: {
  project: PortfolioProjectRecord;
  index: number;
  onSelectProject: (slug: string) => void;
  onIndex: () => void;
  onLightboxChange: (open: boolean) => void;
}) {
  const next = PORTFOLIO_LIST[(index + 1) % PORTFOLIO_LIST.length];
  const prev =
    PORTFOLIO_LIST[(index - 1 + PORTFOLIO_LIST.length) % PORTFOLIO_LIST.length];

  const renderHeroCopy = (options: { onExploreAccounts?: () => void } = {}) => (
    <div className="project-copy">
      <div className="eyebrow">
        <span className="eyebrow-dot" /> {project.eyebrow}
      </div>
      {project.titleLines ? (
        <h1 className="kvatam-title">
          {project.titleLines.map((line, i) => (
            <span
              key={line}
              className={`kvatam-title-line ${
                i === 1 ? "kvatam-title-nowrap" : ""
              }`}
            >
              {line}
            </span>
          ))}
        </h1>
      ) : (
        <h1>
          {project.name.split(" ").map((word, i) => (
            <React.Fragment key={word}>
              {i > 0 && <br />}
              {word}
            </React.Fragment>
          ))}
        </h1>
      )}
      <div className="short-rule" />
      <p className="project-description">{project.description}</p>
      {project.facts && (
        <div className="fact-list">
          {project.facts.map((fact, i) => (
            <span key={fact}>
              <b>0{i + 1}</b>
              {fact}
            </span>
          ))}
        </div>
      )}
      <div className="project-actions">
        {project.url ? (
          <a
            className="visit-button"
            href={project.url}
            target="_blank"
            rel="noreferrer"
          >
            {project.artwork === "upaway" ? "Visit Website" : "Visit live website"}{" "}
            <span>↗</span>
          </a>
        ) : options.onExploreAccounts ? (
          <button
            type="button"
            className="visit-button social-hero-cta"
            onClick={options.onExploreAccounts}
          >
            Explore 4 brand accounts <span>↓</span>
          </button>
        ) : (
          <span className="visit-button disabled">Website link pending</span>
        )}
        {(project.url || options.onExploreAccounts) && (
          <span className="domain-label">◎ {project.domain}</span>
        )}
      </div>
    </div>
  );

  const PresentationComponent = PRESENTATIONS[project.artwork];

  return (
    <div className={`project-view accent-${project.accent}`}>
      <div className="project-topline">
        <span>PROJECT {project.number}</span>
        <span>{project.eyebrow}</span>
        <span>{project.domain}</span>
      </div>
      {PresentationComponent ? (
        <PresentationComponent
          project={project}
          index={index}
          onLightboxChange={onLightboxChange}
          renderHeroLeft={renderHeroCopy}
        />
      ) : (
        <section
          className={`project-stage ${
            project.ready ? "has-real-shots" : "awaiting-shots"
          }`}
        >
          {renderHeroCopy()}
          <div className="project-visual">
            <ProjectArtwork project={project} />
            {!project.ready && (
              <div className="asset-note">
                <span className="asset-note-dot" /> {project.status.toUpperCase()}{" "}
                <small>— SCREEN CAPTURES TO BE ADDED</small>
              </div>
            )}
          </div>
        </section>
      )}
      <nav className="deck-navigation" aria-label="Portfolio navigation">
        <button type="button" onClick={() => onSelectProject(prev.slug)}>
          <span>←</span>
          <small>PREVIOUS</small>
          <b>{prev.name}</b>
        </button>
        <div className="deck-progress">
          <Progress current={index + 1} />
          <span>
            {String(index + 1).padStart(2, "0")} <i>/</i> {TOTAL_COUNT}
          </span>
        </div>
        <button
          type="button"
          className="next-nav"
          onClick={() => onSelectProject(next.slug)}
        >
          <small>NEXT PROJECT</small>
          <b>{next.name}</b>
          <span>→</span>
        </button>
      </nav>
      <div className="project-bottom">
        <span>BUILT WITH INTENT. PRESENTED BY BEPROMPTER.</span>
        <button type="button" onClick={onIndex}>
          BACK TO ALL PROJECTS ↑
        </button>
      </div>
    </div>
  );
}

interface PortfolioPageProps {
  initialSlug?: string | null;
  onNavigate: (page: string) => void;
}

export function PortfolioPage({
  initialSlug = null,
  onNavigate
}: PortfolioPageProps) {
  const [slug, setSlug] = useState<string | null>(initialSlug);
  const [transition, setTransition] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    setIsLightboxOpen(false);
    setSlug(initialSlug ?? null);
  }, [initialSlug]);

  const currentIndex = useMemo(
    () => PORTFOLIO_LIST.findIndex((p) => p.slug === slug),
    [slug]
  );
  const activeProject =
    currentIndex >= 0 ? PORTFOLIO_LIST[currentIndex] : null;

  const navigateProject = useCallback(
    (nextSlug: string | null) => {
      if (nextSlug === slug) return;
      setIsLightboxOpen(false);
      setTransition(true);
      window.setTimeout(() => {
        setSlug(nextSlug);
        setTransition(false);
        onNavigate(nextSlug ? `portfolio/${nextSlug}` : "portfolio");
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }, 160);
    },
    [slug, onNavigate]
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!activeProject || isLightboxOpen) return;
      if (event.key === "ArrowRight")
        navigateProject(
          PORTFOLIO_LIST[(currentIndex + 1) % PORTFOLIO_LIST.length].slug
        );
      if (event.key === "ArrowLeft")
        navigateProject(
          PORTFOLIO_LIST[
            (currentIndex - 1 + PORTFOLIO_LIST.length) % PORTFOLIO_LIST.length
          ].slug
        );
      if (event.key === "Escape") navigateProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeProject, currentIndex, isLightboxOpen, navigateProject]);

  useEffect(() => {
    let startX = 0;
    let startY = 0;
    let startScrollY = 0;
    let ignoreSwipe = false;

    const start = (e: TouchEvent) => {
      const touch = e.touches?.[0];
      if (!touch) return;
      startX = touch.clientX;
      startY = touch.clientY;
      startScrollY = window.scrollY;
      const target = e.target as HTMLElement | null;
      ignoreSwipe = Boolean(
        target?.closest?.("[data-no-deck-swipe], .gallery-lightbox")
      );
    };
    const end = (e: TouchEvent) => {
      if (!activeProject || isLightboxOpen || ignoreSwipe) return;
      if (Math.abs(window.scrollY - startScrollY) > 10) return;
      const touch = e.changedTouches?.[0];
      if (!touch) return;
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;
      if (Math.abs(dx) < 88 || Math.abs(dy) > Math.abs(dx) * 0.42) return;
      if (dx < 0)
        navigateProject(
          PORTFOLIO_LIST[(currentIndex + 1) % PORTFOLIO_LIST.length].slug
        );
      else
        navigateProject(
          PORTFOLIO_LIST[
            (currentIndex - 1 + PORTFOLIO_LIST.length) % PORTFOLIO_LIST.length
          ].slug
        );
    };
    window.addEventListener("touchstart", start, { passive: true });
    window.addEventListener("touchend", end, { passive: true });
    return () => {
      window.removeEventListener("touchstart", start);
      window.removeEventListener("touchend", end);
    };
  }, [activeProject, currentIndex, isLightboxOpen, navigateProject]);

  return (
    <div className="bp-portfolio-root">
      <div className={`app-shell ${transition ? "is-transitioning" : ""}`}>
        {activeProject && (
          <ProjectContextBar
            active={activeProject}
            onIndex={() => navigateProject(null)}
          />
        )}
        <AnimatePresence mode="wait">
          {activeProject ? (
            <motion.div
              key={`view-${activeProject.slug}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectView
                project={activeProject}
                index={currentIndex}
                onSelectProject={(nextSlug) => navigateProject(nextSlug)}
                onIndex={() => navigateProject(null)}
                onLightboxChange={setIsLightboxOpen}
              />
            </motion.div>
          ) : (
            <motion.div
              key="view-index"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <HelixRibbonHero
                height="calc(100svh - 64px)"
                stickyTop="64px"
                screens={4}
                greeting="Selected Work"
                name="BePrompter"
                portrait={null}
                projects={HELIX_PROJECTS}
                count="( 12 projects )"
                bio="BePrompter is a design and engineering studio building interfaces, identities and motion for Client 1, Client 2 and Client 3."
                scrollHint="Scroll down"
                background="#f2140c"
                foreground="#f7f3ee"
                showNav={false}
                onSelectProject={(proj) => {
                  if (proj.slug) navigateProject(proj.slug);
                }}
              />
              <IndexView onOpen={(nextSlug) => navigateProject(nextSlug)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default PortfolioPage;
