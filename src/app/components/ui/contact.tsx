"use client";

import React from "react";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Textarea } from "@/app/components/ui/textarea";
import { Label } from "@/app/components/ui/label";
import { Checkbox } from "@/app/components/ui/checkbox";

export interface ContactSocialLink {
  id: string;
  name: string;
  href: string;
  icon?: React.ReactNode;
}

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  projectType: string[];
}

export interface ContactSectionProps {
  kicker?: string;
  title?: string;
  subtitle?: string;
  mainMessage?: string;
  contactEmail?: string;
  contactPhone?: string;
  officeAddress?: string;
  hoursLabel?: string;
  bookingUrl?: string;
  bookingLabel?: string;
  socialLinks?: ContactSocialLink[];
  backgroundImageSrc?: string;
  projectTypeOptions?: string[];
  showNav?: boolean;
  loading?: boolean;
  sent?: boolean;
  error?: string | null;
  onReset?: () => void;
  onSubmit?: (data: ContactFormValues) => void | Promise<void>;
}

const BUBBLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  size: 12 + ((i * 7) % 22),
  left: (i * 19 + 7) % 94,
  top: (i * 29 + 13) % 90,
  delay: (i * 1.1) % 8,
  duration: 13 + ((i * 5) % 14),
  xOffset: i % 2 === 0 ? 1 : -1,
}));

const DEFAULT_PROJECT_TYPES = [
  "Website / Shopify",
  "Mobile App",
  "Web App",
  "WhatsApp AI Bot",
  "E-Commerce",
  "3D & AI Video",
  "Social Media Growth",
  "Technical SEO",
  "Other",
];

const DEFAULT_SOCIAL_LINKS: ContactSocialLink[] = [
  {
    id: "instagram",
    name: "Instagram",
    href: "https://www.instagram.com/beprompter.ai/",
    icon: <Instagram className="h-4 w-4" />,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/beprompter/",
    icon: <Linkedin className="h-4 w-4" />,
  },
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  kicker = "BEPROMPTER TECHNOLOGY PVT. LTD. · CONTACT",
  title = "We can turn your dream project into reality.",
  subtitle = "From Shopify stores and Flutter apps to AI workflows and organic distribution — tell us what you are building and our founders will reply within one business day.",
  mainMessage = "Let's talk! Start your project.",
  contactEmail = "support@beprompter.in",
  contactPhone = "+91 8200851975",
  officeAddress = "Kalupur Chakla, Ahmedabad, Gujarat — 380001",
  hoursLabel = "Mon–Fri, 9am–6pm IST",
  bookingUrl,
  bookingLabel = "Book 30-min Strategy Call",
  socialLinks = DEFAULT_SOCIAL_LINKS,
  backgroundImageSrc = "/images/contact-bg.avif",
  projectTypeOptions = DEFAULT_PROJECT_TYPES,
  showNav = false,
  loading = false,
  sent = false,
  error = null,
  onReset,
  onSubmit,
}) => {
  const [formData, setFormData] = React.useState<ContactFormValues>({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    projectType: [],
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (type: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      projectType: checked
        ? [...prev.projectType, type]
        : prev.projectType.filter((t) => t !== type),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit?.(formData);
  };

  const handleAnother = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
      projectType: [],
    });
    onReset?.();
  };

  return (
    <section className="relative min-h-[calc(100dvh-20px)] w-full overflow-hidden bg-[#070B16] pt-20 sm:pt-28 pb-12 sm:pb-20">
      {/* Background Image, Gradient Scrim & Subtle Floating Bubbles */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-500 ease-in-out"
        style={{ backgroundImage: `url(${backgroundImageSrc})` }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#040a26]/78 via-[#070B16]/68 to-[#0B5CFF]/28"
        />

        <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
          {BUBBLES.map((b) => (
            <div
              key={b.id}
              className="absolute bg-blue-200/20 rounded-full animate-contact-bubble opacity-0"
              style={
                {
                  width: `${b.size}px`,
                  height: `${b.size}px`,
                  left: `${b.left}%`,
                  top: `${b.top}%`,
                  animationDelay: `${b.delay}s`,
                  animationDuration: `${b.duration}s`,
                  "--rand-x-offset": b.xOffset,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col justify-between gap-8 sm:gap-10">
        {showNav && (
          <nav className="w-full flex items-center justify-between p-4 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl text-white">
            <span className="font-bold text-lg tracking-tight">BePrompter</span>
            <div className="hidden md:flex items-center space-x-6 text-sm">
              {["About", "Services", "Industries", "Portfolio"].map((item) => (
                <a
                  key={item}
                  href={`/${item.toLowerCase()}`}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </nav>
        )}

        {/* Two-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Side: Editorial Heading & Direct Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 pt-2 lg:pt-6 text-white">
            <div className="space-y-5">
              <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-blue-300 font-semibold">
                {kicker}
              </div>

              <h1
                className="text-3xl sm:text-5xl lg:text-[3.6rem] leading-[1.04] sm:leading-[1.01] tracking-tight text-white font-normal"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {title}
              </h1>

              <p className="text-neutral-300 text-base leading-relaxed max-w-[46ch]">
                {subtitle}
              </p>
            </div>

            {/* Direct Info Stack */}
            <div className="space-y-4 pt-6 border-t border-white/15">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0 text-blue-300">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                    Email
                  </div>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="text-sm font-medium text-white hover:text-blue-300 transition-colors"
                  >
                    {contactEmail}
                  </a>
                </div>
              </div>

              {contactPhone && (
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0 text-blue-300">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                      Phone &amp; Hours
                    </div>
                    <a
                      href={`tel:${contactPhone.replace(/\s+/g, "")}`}
                      className="text-sm font-medium text-white hover:text-blue-300 transition-colors"
                    >
                      {contactPhone}
                    </a>
                    {hoursLabel && (
                      <div className="text-xs text-neutral-400 mt-0.5">{hoursLabel}</div>
                    )}
                  </div>
                </div>
              )}

              {officeAddress && (
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0 text-blue-300">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                      Registered Studio
                    </div>
                    <div className="text-sm text-neutral-200 leading-relaxed max-w-[38ch]">
                      {officeAddress}
                    </div>
                  </div>
                </div>
              )}

              {bookingUrl && (
                <div className="pt-2">
                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0B5CFF] hover:bg-blue-600 text-white text-xs font-semibold px-5 py-2.5 transition-colors shadow-md"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{bookingLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Right Side: Interactive Glass Contact Card */}
          <div className="lg:col-span-7 bg-white/95 backdrop-blur-md text-[#0A0F1D] p-6 sm:p-8 lg:p-10 rounded-3xl shadow-2xl border border-white/80">
            {sent ? (
              <div className="text-center py-14 space-y-5">
                <div className="w-16 h-16 rounded-2xl bg-[#0B5CFF]/10 text-[#0B5CFF] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div className="space-y-2">
                  <h2
                    className="text-3xl text-[#0A0F1D] tracking-tight"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Message received!
                  </h2>
                  <p className="text-sm sm:text-base text-neutral-600 max-w-md mx-auto">
                    Thank you for reaching out. Shaurya, Kavya, or a team lead will reply within one business day.
                  </p>
                </div>
                <Button
                  type="button"
                  onClick={handleAnother}
                  variant="outline"
                  className="rounded-full px-6 cursor-pointer"
                >
                  Send another inquiry
                </Button>
              </div>
            ) : (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-200">
                  <div>
                    <h2
                      className="text-2xl sm:text-3xl text-[#0A0F1D] tracking-tight"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      {mainMessage}
                    </h2>
                    <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                      Direct inbox:{" "}
                      <a
                        href={`mailto:${contactEmail}`}
                        className="text-[#0B5CFF] hover:underline font-medium"
                      >
                        {contactEmail}
                      </a>
                    </p>
                  </div>

                  {socialLinks.length > 0 && (
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 mr-1">
                        Connect
                      </span>
                      {socialLinks.map((link) => (
                        <Button
                          key={link.id}
                          variant="outline"
                          size="icon"
                          asChild
                          className="rounded-xl border-neutral-200 hover:border-[#0B5CFF] hover:text-[#0B5CFF]"
                        >
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={link.name}
                          >
                            {link.icon}
                          </a>
                        </Button>
                      ))}
                    </div>
                  )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-5 pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="contact-name" className="text-xs font-mono uppercase tracking-wider text-neutral-600">
                        Your name *
                      </Label>
                      <Input
                        id="contact-name"
                        name="name"
                        placeholder="Shaurya Pratap"
                        value={formData.name}
                        onChange={handleChange}
                        className="bg-white border-neutral-200 text-[#0A0F1D]"
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="contact-email" className="text-xs font-mono uppercase tracking-wider text-neutral-600">
                        Email *
                      </Label>
                      <Input
                        id="contact-email"
                        name="email"
                        type="email"
                        placeholder="sales@beprompter.in"
                        value={formData.email}
                        onChange={handleChange}
                        className="bg-white border-neutral-200 text-[#0A0F1D]"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="contact-phone" className="text-xs font-mono uppercase tracking-wider text-neutral-600">
                        Phone / WhatsApp
                      </Label>
                      <Input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        placeholder="+91 8200851975"
                        value={formData.phone}
                        onChange={handleChange}
                        className="bg-white border-neutral-200 text-[#0A0F1D]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="contact-company" className="text-xs font-mono uppercase tracking-wider text-neutral-600">
                        Company / Brand
                      </Label>
                      <Input
                        id="contact-company"
                        name="company"
                        placeholder="BePrompter"
                        value={formData.company}
                        onChange={handleChange}
                        className="bg-white border-neutral-200 text-[#0A0F1D]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-message" className="text-xs font-mono uppercase tracking-wider text-neutral-600">
                      Briefly describe your project idea *
                    </Label>
                    <Textarea
                      id="contact-message"
                      name="message"
                      placeholder="Share your timeline, goals, and key deliverables..."
                      className="min-h-[96px] bg-white border-neutral-200 text-[#0A0F1D]"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-mono uppercase tracking-wider text-neutral-600">
                      I&apos;m looking for...
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {projectTypeOptions.map((option) => {
                        const fieldId = `project-${option
                          .replace(/[^a-zA-Z0-9]+/g, "-")
                          .toLowerCase()}`;
                        return (
                          <div key={option} className="flex items-center space-x-2">
                            <Checkbox
                              id={fieldId}
                              checked={formData.projectType.includes(option)}
                              onCheckedChange={(checked) =>
                                handleCheckboxChange(option, checked === true)
                              }
                            />
                            <Label
                              htmlFor={fieldId}
                              className="text-xs sm:text-sm font-normal text-neutral-700 cursor-pointer"
                            >
                              {option}
                            </Label>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {error && (
                    <p className="text-red-600 text-xs sm:text-sm font-medium">{error}</p>
                  )}

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full h-11 rounded-full bg-[#0A0F1D] hover:bg-[#0B5CFF] text-white font-semibold tracking-tight inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <Send className="h-4 w-4" />
                    <span>{loading ? "Sending request..." : "Send a message"}</span>
                  </Button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Standard CSS keyframe bubble animation */}
      <style>{`
        @keyframes contact-bubble {
          0% {
            transform: translateY(0) translateX(0) scale(0.5);
            opacity: 0;
          }
          50% {
            opacity: 0.7;
          }
          100% {
            transform: translateY(-90vh) translateX(calc(var(--rand-x-offset, 1) * 8vw)) scale(1.15);
            opacity: 0;
          }
        }
        .animate-contact-bubble {
          animation: contact-bubble var(--animation-duration, 16s) ease-in-out infinite;
          animation-fill-mode: forwards;
        }
      `}</style>
    </section>
  );
};

export default ContactSection;
