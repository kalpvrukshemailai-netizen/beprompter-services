import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, User, Globe, Smartphone, Megaphone, Search, Users, Handshake, Shield, ArrowUpRight, X } from "lucide-react";
import type { User as SupabaseUser } from "@supabase/supabase-js";
import { resolveUserRole, isAdminEmail } from "@/lib/supabase";

import beLogo from "@/imports/BE-logo.jpeg";
import { WhiteContactOrbitButton } from "@/app/components/ui/microkit-white-contact-orbit-button";

/* ══════════════════════════════════════════════════════════
   NAV CONFIGURATION — Sections & sub-items
   ══════════════════════════════════════════════════════════ */

interface SubItem {
  label: string;
  page: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
}

interface NavSection {
  label: string;
  page: string;
  highlight?: boolean;
  sub?: SubItem[];
  mega?: {
    columns: {
      heading: string;
      items: SubItem[];
    }[];
    footerLabel?: string;
    footerPage?: string;
  };
}

const NAV_SECTIONS: NavSection[] = [
  {
    label: "About",
    page: "about",
    sub: [
      { label: "Company Overview", page: "about", icon: Users },
      { label: "Security & Trust", page: "trust", icon: Shield },
      { label: "Agency Partners", page: "agency-partners", icon: Handshake },
    ],
  },
  {
    label: "Services",
    page: "services",
    sub: [
      { label: "Web Development", page: "services:0", icon: Globe },
      { label: "App Development", page: "services:1", icon: Smartphone },
      { label: "Marketing", page: "services:2", icon: Megaphone },
      { label: "SEO Services", page: "services:3", icon: Search },
    ],
  },
  {
    label: "Industries",
    page: "industries",
  },
  {
    label: "Portfolio",
    page: "portfolio",
  },
];

/* ═══════════════════════════════════════════
   Desktop dropdown panel (simple sub-items)
   ═══════════════════════════════════════════ */
function DropdownPanel({ items, currentPage, onGo }: {
  items: SubItem[];
  currentPage: string;
  onGo: (page: string) => void;
}) {
  return (
    <motion.div
      className="absolute top-full left-0 pt-2"
      style={{ minWidth: 220, zIndex: 60 }}
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.18 }}
    >
      <div className="border border-neutral-200 py-1.5 rounded-2xl shadow-lg bg-white">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button key={item.label} onClick={() => onGo(item.page)}
              className={`flex items-center gap-3 w-full text-left px-5 py-2.5 text-xs hover:text-black hover:bg-neutral-100 transition-colors font-medium cursor-pointer ${currentPage === item.page ? "text-black bg-neutral-50 font-semibold" : "text-neutral-700"}`}>
              {Icon && <Icon size={14} className="opacity-70 text-neutral-700" aria-hidden="true" />}
              {item.label}
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════
   Desktop mega-menu (Use Cases — two columns)
   ═══════════════════════════════════════════ */
function MegaMenuPanel({ mega, currentPage, onGo }: {
  mega: NonNullable<NavSection["mega"]>;
  currentPage: string;
  onGo: (page: string) => void;
}) {
  return (
    <motion.div
      className="absolute top-full left-1/2 pt-2"
      style={{ minWidth: 480, zIndex: 60, transform: "translateX(-50%)" }}
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2 }}
    >
      <div className="border border-neutral-200 p-6 rounded-2xl shadow-lg bg-white">
        <div className="flex gap-10">
          {mega.columns.map((col) => (
            <div key={col.heading} className="flex-1 min-w-[180px]">
              <span className="block text-xs font-semibold text-neutral-500 mb-3">
                {col.heading}
              </span>
              <div className="flex flex-col gap-0.5">
                {col.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button key={item.label} onClick={() => onGo(item.page)}
                      className={`flex items-center gap-3 w-full text-left px-3 py-2 text-xs hover:text-black hover:bg-neutral-100 transition-colors font-medium rounded-lg cursor-pointer ${currentPage === item.page ? "text-black bg-neutral-100 font-semibold" : "text-neutral-700"}`}>
                      {Icon && <Icon size={14} className="opacity-70 text-neutral-700" aria-hidden="true" />}
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        {mega.footerLabel && (
          <div className="mt-4 pt-3 border-t border-neutral-100">
            <button onClick={() => onGo(mega.footerPage ?? "industries")}
              className="flex items-center gap-1.5 text-xs font-medium text-neutral-600 hover:text-black transition-colors px-3 py-1.5 cursor-pointer">
              <span>{mega.footerLabel}</span>
              <ArrowUpRight size={12} className="opacity-70" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

/* ═══════════════════════
   Main Nav Component
   ═══════════════════════ */

interface NavProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  user?: SupabaseUser | null;
  userRole?: string | null;
  navTint?: string | null;
}

export function Nav({ currentPage, onNavigate, user, userRole }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMobileSection, setActiveMobileSection] = useState<string | null>(null);
  const [openDesktopDropdown, setOpenDesktopDropdown] = useState<string | null>(null);

  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll & handle Escape key while mobile sidebar is open
  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setActiveMobileSection(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close desktop dropdown when clicking outside
  useEffect(() => {
    if (!openDesktopDropdown) return;
    const close = () => setOpenDesktopDropdown(null);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [openDesktopDropdown]);

  const go = (page: string) => {
    onNavigate(page);
    setMenuOpen(false);
    setActiveMobileSection(null);
    setOpenDesktopDropdown(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* ── Desktop dropdown handlers ── */
  const handleDropdownEnter = (label: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setOpenDesktopDropdown(label);
  };
  const handleDropdownLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => setOpenDesktopDropdown(null), 150);
  };

  /* Helper: check if a section or its children is active */
  const isSectionActive = (section: NavSection): boolean => {
    if (currentPage === section.page) return true;
    if (currentPage.startsWith("services") && section.page === "services") return true;
    if (currentPage.startsWith("industries") && section.page === "industries") return true;
    if ((section.page === "portfolio" || section.page === "case-studies") && (currentPage === "case-studies" || currentPage === "portfolio" || currentPage.startsWith("portfolio/"))) return true;
    if (section.sub?.some((s) => currentPage === s.page || (currentPage.startsWith("services") && s.page.startsWith("services")))) return true;
    if (section.mega) {
      for (const col of section.mega.columns) {
        if (col.items.some((it) => currentPage === it.page || (currentPage.startsWith("industries") && it.page.startsWith("industries")))) return true;
      }
    }
    return false;
  };

  const navigateDashboard = () => {
    if (!user) {
      go("auth");
      return;
    }
    const role = resolveUserRole(user.email, userRole, user.user_metadata?.role);
    if (role === "admin" || isAdminEmail(user.email)) go("admin-dashboard");
    else if (role === "developer") go("developer-dashboard");
    else if (role === "sales") go("sales-dashboard");
    else go("client-dashboard");
  };

  return (
    <>
      {/* ─── FLOATING PILL HEADER ─── */}
      <header
        className="fixed top-3 sm:top-4 inset-x-0 mx-auto z-50 w-[95%] max-w-7xl rounded-full backdrop-blur-xl border border-black/10 shadow-lg transition-[background-color,box-shadow] duration-500"
        style={{
          backgroundColor: scrolled ? "rgba(255, 255, 255, 0.96)" : "rgba(255, 255, 255, 0.90)",
        }}
      >
        <div className="px-4 sm:px-6 flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <button
            onClick={() => go("home")}
            className="flex items-center gap-2.5 sm:gap-3 shrink-0 hover:opacity-80 transition-opacity cursor-pointer"
          >
            <img src={beLogo} alt="BePrompter" className="h-7 w-7 sm:h-8 sm:w-8 object-cover rounded-md" />
            <span
              className="text-black font-black tracking-widest text-xs uppercase transition-colors duration-200"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.22em" }}
            >
              BePrompter
            </span>
          </button>

          {/* ─── Desktop Nav ─── */}
          <nav className="hidden lg:flex items-center">
            {NAV_SECTIONS.map((section) => {
              const active = isSectionActive(section);
              const hasDropdown = !!(section.sub || section.mega);
              const isOpen = openDesktopDropdown === section.label;

              return (
                <div
                  key={section.label}
                  className="relative"
                  onMouseEnter={() => hasDropdown && handleDropdownEnter(section.label)}
                  onMouseLeave={handleDropdownLeave}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (hasDropdown) {
                        setOpenDesktopDropdown(isOpen ? null : section.label);
                      } else {
                        go(section.page);
                      }
                    }}
                    className={`px-4 py-4 text-xs font-bold tracking-widest uppercase flex items-center gap-1 transition-colors border-b-2 cursor-pointer ${
                      active
                        ? "text-black border-black font-black"
                        : "text-neutral-600 hover:text-black border-transparent"
                    }`}
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                  >
                    {section.label}
                    {hasDropdown && (
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        style={{ display: "inline-flex" }}
                      >
                        <ChevronDown size={11} className="opacity-60 text-neutral-800" />
                      </motion.span>
                    )}
                  </button>

                  {/* Dropdown / Mega-menu */}
                  <AnimatePresence>
                    {isOpen && section.sub && (
                      <DropdownPanel items={section.sub} currentPage={currentPage} onGo={go} />
                    )}
                    {isOpen && section.mega && (
                      <MegaMenuPanel mega={section.mega} currentPage={currentPage} onGo={go} />
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* ─── Desktop Right Actions ─── */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <motion.button
                onClick={navigateDashboard}
                className="flex items-center gap-2 border border-neutral-300 hover:border-black bg-neutral-50 text-black px-3.5 py-1.5 rounded-full transition-colors cursor-pointer"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <div className="w-5 h-5 rounded-full flex items-center justify-center bg-neutral-200 text-neutral-800">
                  <User size={10} className="text-neutral-800" />
                </div>
                <span className="text-black text-xs font-bold uppercase tracking-widest">Dashboard</span>
              </motion.button>
            ) : (
              <motion.button
                onClick={() => go("auth")}
                className="text-xs font-bold tracking-widest uppercase px-4 py-2 transition-colors border rounded-full cursor-pointer text-neutral-700 hover:text-black border-neutral-300 hover:border-black bg-neutral-50"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Sign In
              </motion.button>
            )}
            <WhiteContactOrbitButton
              size="sm"
              bordered={true}
              label="Contact Us"
              onClick={() => go("contact")}
            />
          </div>

          {/* ─── Mobile Only: 3-Line Sidebar Toggle ─── */}
          <button
            type="button"
            className="lg:hidden relative z-[60] w-9 h-9 flex flex-col justify-center items-end gap-[5px] cursor-pointer pr-0.5"
            onClick={() => {
              setMenuOpen((prev) => {
                if (prev) setActiveMobileSection(null);
                return !prev;
              });
            }}
            aria-label="Toggle sidebar menu"
            aria-expanded={menuOpen}
          >
            <span className="block h-[2px] w-5 bg-black rounded-full transition-all duration-200" />
            <span className="block h-[2px] w-4 bg-black rounded-full transition-all duration-200" />
            <span className="block h-[2px] w-5 bg-black rounded-full transition-all duration-200" />
          </button>
        </div>
      </header>

      {/* ─── MOBILE SLIDE-OUT SIDEBAR DRAWER ─── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="sidebar-backdrop"
            className="fixed inset-0 z-[55] bg-black/40 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => {
              setMenuOpen(false);
              setActiveMobileSection(null);
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen && (
          <motion.aside
            key="sidebar-drawer"
            aria-label="Mobile Navigation Sidebar"
            className="fixed top-0 right-0 bottom-0 z-[60] w-[84%] max-w-[340px] bg-white/95 backdrop-blur-2xl border-l border-black/10 shadow-2xl flex flex-col lg:hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
          >
              {/* Sidebar Top Bar */}
              <div className="px-5 h-16 flex items-center justify-between border-b border-black/10 shrink-0">
                <button
                  type="button"
                  onClick={() => go("home")}
                  className="flex items-center gap-2.5 cursor-pointer"
                >
                  <img src={beLogo} alt="BePrompter" className="h-7 w-7 object-cover rounded-md" />
                  <span
                    className="text-black font-black tracking-widest text-xs uppercase"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.22em" }}
                  >
                    BePrompter
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setActiveMobileSection(null);
                  }}
                  aria-label="Close sidebar menu"
                  className="w-9 h-9 rounded-full border border-black/10 bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-800 transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Sidebar Nav Links */}
              <div className="flex-1 overflow-y-auto px-5 py-5 space-y-2">
                {NAV_SECTIONS.map((section) => {
                  const active = isSectionActive(section);
                  const hasChildren = !!(section.sub || section.mega);
                  const expanded = activeMobileSection === section.label;

                  return (
                    <div key={section.label} className="rounded-2xl border border-black/8 bg-neutral-50/70 overflow-hidden">
                      <div className="flex items-center">
                        <button
                          type="button"
                          onClick={() => {
                            if (hasChildren) {
                              setActiveMobileSection(expanded ? null : section.label);
                            } else {
                              go(section.page);
                            }
                          }}
                          className={`flex-1 flex items-center justify-between px-4 py-3.5 text-left transition-colors cursor-pointer ${
                            active ? "text-black font-black" : "text-neutral-700 hover:text-black font-bold"
                          }`}
                          style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.14em" }}
                        >
                          <span className="text-sm uppercase">{section.label}</span>
                          {hasChildren ? (
                            <ChevronDown
                              size={15}
                              className={`text-neutral-500 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
                            />
                          ) : (
                            <ArrowUpRight size={14} className="text-neutral-400" />
                          )}
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {hasChildren && expanded && (
                          <motion.div
                            key={`${section.label}-sub`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden border-t border-black/8 bg-white/80"
                          >
                            <div className="py-1.5 px-2 space-y-0.5">
                              {section.label === "Services" && (
                                <button
                                  type="button"
                                  onClick={() => go("services")}
                                  className={`flex items-center justify-between w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                                    currentPage === "services" ? "bg-neutral-100 text-black" : "text-neutral-700 hover:bg-neutral-100 hover:text-black"
                                  }`}
                                >
                                  <span>All Services Overview</span>
                                  <ArrowUpRight size={12} className="opacity-60" />
                                </button>
                              )}
                              {section.sub?.map((item) => {
                                const Icon = item.icon;
                                return (
                                  <button
                                    type="button"
                                    key={item.label}
                                    onClick={() => go(item.page)}
                                    className={`flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                                      currentPage === item.page ? "bg-neutral-100 text-black font-semibold" : "text-neutral-700 hover:bg-neutral-100 hover:text-black"
                                    }`}
                                  >
                                    {Icon && <Icon size={14} className="text-neutral-600 shrink-0" />}
                                    <span>{item.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Sidebar Footer Actions */}
              <div className="p-5 border-t border-black/10 space-y-2.5 shrink-0 bg-white">
                <button
                  type="button"
                  onClick={() => go("contact")}
                  className="w-full py-3 px-5 rounded-full bg-black text-white text-xs font-black uppercase tracking-widest hover:bg-neutral-800 transition-colors cursor-pointer flex items-center justify-center gap-2"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  <span>Contact Us</span>
                  <ArrowUpRight size={14} />
                </button>
                <button
                  type="button"
                  onClick={navigateDashboard}
                  className="w-full py-2.5 px-5 rounded-full border border-neutral-300 text-neutral-800 hover:border-black hover:text-black text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  {user ? "Dashboard" : "Sign In"}
                </button>
                <p
                  className="text-center text-[10px] tracking-[0.26em] uppercase text-neutral-400 pt-1"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  BePrompter Technology
                </p>
              </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
