"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Archivo } from "next/font/google";

import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Phone,
  Menu,
  X,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
});

// ==========================================
// NAVIGATION LINKS
// ==========================================

const LINKS = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Scooters",
    href: "/products",
    dropdown: [
      {
        label: "Eroyal",
        href: "/products/eroyal",
      },
      {
        label: "Eroyal Pro",
        href: "/products/eroyal-pro",
      },
      {
        label: "Thunder",
        href: "/products/thunder",
      },
      {
        label: "G Classic",
        href: "/products/g-classic",
      },
      {
        label: "Thunder Pro",
        href: "/products/thunder-pro",
      },
    ],
  },
  {
    label: "Blogs",
    href: "/blogs",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

// ==========================================
// ANNOUNCEMENTS
// ==========================================

const ANNOUNCEMENTS = [
  {
    title: "Book & Get Free Test Drive Today!",
    href: "/contact",
  },
  {
    title: "Explore Our Latest Electric Scooters",
    href: "/products",
  },
  {
    title: "Become an Elesco Distributor Today!",
    href: "/become-a-distributor",
  },
];

// ==========================================
// SOCIAL LINKS
// Replace with your official profile URLs
// ==========================================

const SOCIAL_LINKS = [
  {
    icon: FaFacebookF,
    href: "https://www.facebook.com/",
    label: "Facebook",
  },
  {
    icon: FaInstagram,
    href: "https://www.instagram.com/",
    label: "Instagram",
  },
  {
    icon: FaLinkedinIn,
    href: "https://www.linkedin.com/",
    label: "LinkedIn",
  },
  {
    icon: FaXTwitter,
    href: "https://x.com/",
    label: "Twitter",
  },
];

// ==========================================
// NAVBAR
// ==========================================

export default function Navbar({
  phone = "+91 99104 26104",
  whatsappNumber = "919910426104",
}) {
  const pathname = usePathname();

  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);

  const [announcement, setAnnouncement] = useState(0);
  const [paused, setPaused] = useState(false);

  const phoneLink = `tel:${phone.replace(/[^\d+]/g, "")}`;

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello Elesco, I would like to know more about your electric scooters."
  )}`;

  // ==========================================
  // SCROLL EFFECT
  // ==========================================

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ==========================================
  // ANNOUNCEMENT SLIDER
  // ==========================================

  useEffect(() => {
    if (paused) return;

    const timer = setInterval(() => {
      setAnnouncement(
        (prev) => (prev + 1) % ANNOUNCEMENTS.length
      );
    }, 4000);

    return () => clearInterval(timer);
  }, [paused]);

  const nextAnnouncement = () => {
    setAnnouncement(
      (prev) => (prev + 1) % ANNOUNCEMENTS.length
    );
  };

  const previousAnnouncement = () => {
    setAnnouncement(
      (prev) =>
        (prev - 1 + ANNOUNCEMENTS.length) %
        ANNOUNCEMENTS.length
    );
  };

  // ==========================================
  // CLOSE MENU
  // ==========================================

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
        setActiveDropdown(null);
        setMobileDropdown(null);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        if (menuOpen) {
          menuButtonRef.current?.focus();
        }

        setMenuOpen(false);
        setActiveDropdown(null);
        setMobileDropdown(null);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    setActiveDropdown(null);
    setMobileDropdown(null);
  };

  const isActive = (href) => {
    if (href === "/") return pathname === "/";

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Clear over the home page hero, solid everywhere else and as soon as the page moves.
  const clear = pathname === "/" && !scrolled && !menuOpen;

  // The announcement bar (43px) scrolls away and the main row (74px) stays.
  return (
    <header
      ref={headerRef}
      className={`${archivo.className} sticky -top-[43px] z-[999] w-full text-white`}
    >
      {/* ====================================== */}
      {/* BACKGROUND */}
      {/* ====================================== */}

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 border-0 border-b border-solid border-white/10 bg-[#050805]/90 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-opacity duration-500 ${
          clear ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* ====================================== */}
      {/* NAVBAR CONTAINER */}
      {/* ====================================== */}

      <div className="relative mx-auto max-w-[1920px] px-4 sm:px-6 lg:px-8 xl:px-9">

        {/* ====================================== */}
        {/* TOP BAR */}
        {/* ====================================== */}

        <div className="grid h-[43px] grid-cols-1 items-center border-b border-white/20 lg:grid-cols-[1fr_1.5fr_1fr]">

          {/* LEFT SOCIAL ICONS */}

          <div className="hidden items-center gap-7 lg:flex">
            {SOCIAL_LINKS.map(
              ({ icon: SocialIcon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex items-center justify-center text-white transition-all duration-300 hover:-translate-y-0.5 hover:text-[#19FF66]"
                >
                  <SocialIcon size={17} />
                </a>
              )
            )}
          </div>

          {/* CENTER ANNOUNCEMENT SLIDER */}

          <div
            className="mx-auto flex w-full max-w-[720px] items-center justify-between gap-0"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            {/* Previous */}

            <button
              type="button"
              aria-label="Previous announcement"
              onClick={previousAnnouncement}
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border-0 bg-transparent text-white transition-all duration-300 hover:-translate-x-1 hover:text-[#19FF66]"
            >
              <ChevronLeft
                className="h-4 w-4 lg:h-6 lg:w-6"
                strokeWidth={2.5}
              />
            </button>

            {/* Announcement Text */}

            <div className="relative flex h-8 min-w-0 flex-1 items-center justify-center overflow-hidden">
              {ANNOUNCEMENTS.map((item, index) => (
                <Link
                  key={item.title}
                  href={item.href}
                  aria-hidden={announcement !== index}
                  tabIndex={announcement === index ? 0 : -1}
                  className={`absolute inset-x-0 truncate text-center text-[12px] font-medium text-white no-underline transition-all duration-500 hover:text-[#19FF66] sm:text-sm  ${
                    announcement === index
                      ? "translate-y-0 opacity-100"
                      : "pointer-events-none translate-y-7 opacity-0"
                  }`}
                >
                  {item.title}
                </Link>
              ))}
            </div>

            {/* Next */}

            <button
              type="button"
              aria-label="Next announcement"
              onClick={nextAnnouncement}
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border-0 bg-transparent text-white transition-all duration-300 hover:translate-x-1 hover:text-[#19FF66]"
            >
              <ChevronRight
                className="h-4 w-4 lg:h-6 lg:w-6"
                strokeWidth={2.5}
              />
            </button>
          </div>

          {/* RIGHT DISTRIBUTOR LINK */}

          <div className="hidden items-center justify-end lg:flex">
            <Link
              href="/become-a-distributor"
              className="group inline-flex items-center gap-2 text-[16px] md:text-sm font-medium text-white no-underline transition-colors duration-300 hover:text-[#19FF66]"
            >
              Become a Distributor

              <ArrowUpRight
                size={19}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>

        {/* ====================================== */}
        {/* MAIN NAVIGATION */}
        {/* ====================================== */}

        <div className="grid h-[74px] grid-cols-[1fr_auto_1fr] items-center">

          {/* ====================================== */}
          {/* DESKTOP LEFT NAVIGATION */}
          {/* ====================================== */}

          <nav
            aria-label="Main navigation"
            className="hidden h-full items-center gap-5 lg:flex xl:gap-9 2xl:gap-12"
          >
            {LINKS.map((link) => (
              <div
                key={link.href}
                className="group relative flex h-full items-center"
                onMouseEnter={() =>
                  setActiveDropdown(
                    link.dropdown ? link.label : null
                  )
                }
                onMouseLeave={() => setActiveDropdown(null)}
                onFocus={() =>
                  setActiveDropdown(
                    link.dropdown ? link.label : null
                  )
                }
                onBlur={(event) => {
                  if (
                    !event.currentTarget.contains(
                      event.relatedTarget
                    )
                  ) {
                    setActiveDropdown(null);
                  }
                }}
              >
                <Link
                  href={link.href}
                  onClick={closeMenu}
                  className={`relative flex h-full items-center gap-1.5 whitespace-nowrap text-[15px] md:text-sm font-semibold no-underline transition-colors duration-300   ${
                    isActive(link.href)
                      ? "text-[#19FF66]"
                      : "text-white hover:text-[#19FF66]"
                  }`}
                >
                  {link.label}

                  {link.dropdown && (
                    <ChevronDown
                      size={14}
                      strokeWidth={1.8}
                      className={`mt-1 transition-transform duration-300 ${
                        activeDropdown === link.label
                          ? "rotate-180"
                          : ""
                      }`}
                    />
                  )}

                  {/* Active Underline */}

                  <span
                    className={`absolute bottom-0 left-0 h-[2px] w-full origin-left transition-transform duration-300 ${
                      isActive(link.href)
                        ? "scale-x-100 bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)]"
                        : "scale-x-0 bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] group-hover:scale-x-100"
                    }`}
                  />
                </Link>

                {/* ====================================== */}
                {/* DROPDOWN */}
                {/* ====================================== */}

                {link.dropdown && (
                  <div
                    className={`absolute left-0 top-full min-w-[250px] overflow-hidden rounded-b-2xl border border-[#19FF66]/20 bg-[#09150D] p-2 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-300 ${
                      activeDropdown === link.label
                        ? "visible translate-y-0 opacity-100"
                        : "invisible translate-y-3 opacity-0"
                    }`}
                  >
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeMenu}
                        className="group/item flex items-center justify-between rounded-lg px-4 py-3.5 text-[15px] font-medium text-white no-underline transition-all duration-300 hover:bg-[#19FF66]/10 hover:pl-5 hover:text-[#19FF66]"
                      >
                        {item.label}

                        <ArrowUpRight
                          size={16}
                          className="opacity-0 transition-all duration-300 group-hover/item:opacity-100"
                        />
                      </Link>
                    ))}

                    <Link
                      href="/products"
                      onClick={closeMenu}
                      className="mt-2 flex items-center justify-between border-t border-white/10 px-4 py-3 text-sm font-semibold text-[#19FF66] no-underline"
                    >
                      View All Scooters

                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* ====================================== */}
          {/* MOBILE MENU BUTTON */}
          {/* ====================================== */}

          <div className="flex items-center lg:hidden">
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="elesco-mobile-menu"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex h-11 w-11 cursor-pointer items-center justify-center border-0 bg-transparent text-white transition-colors hover:text-[#19FF66]"
            >
              {menuOpen ? (
                <X size={28} strokeWidth={1.5} />
              ) : (
                <Menu size={28} strokeWidth={1.5} />
              )}
            </button>
          </div>

          {/* ====================================== */}
          {/* CENTER LOGO */}
          {/* ====================================== */}

          <Link
            href="/"
            aria-label="Elesco Home"
            onClick={closeMenu}
            className="relative flex items-center justify-center"
          >
            <Image
              src="/logo.webp"
              alt="Elesco Electric Scooters"
              width={255}
              height={85}
              unoptimized
              priority
              sizes="(max-width: 768px) 140px, 210px"
              className="block h-auto w-[125px] object-contain sm:w-[155px] lg:w-[185px] xl:w-[210px]"
            />
          </Link>

          {/* ====================================== */}
          {/* RIGHT ACTION ICONS */}
          {/* ====================================== */}

          <div className="flex items-center justify-end gap-3 sm:gap-5 lg:gap-7">

            {/* Phone */}

            <a
              href={phoneLink}
              aria-label={`Call Elesco ${phone}`}
              title={phone}
              className="flex items-center justify-center text-white transition-all duration-300 hover:-translate-y-1 hover:text-[#19FF66]"
            >
              <Phone
                className="h-[19px] w-[19px] lg:h-[23px] lg:w-[23px]"
                strokeWidth={1.4}
              />
            </a>

            {/* WhatsApp */}

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Elesco"
              title="WhatsApp"
              className="flex items-center justify-center text-white transition-all duration-300 hover:-translate-y-1 hover:text-[#19FF66]"
            >
              <FaWhatsapp className="h-[22px] w-[22px] lg:h-[25px] lg:w-[25px]" />
            </a>
          </div>
        </div>
      </div>

      {/* ====================================== */}
      {/* MOBILE DROPDOWN MENU */}
      {/* ====================================== */}

      <div
        id="elesco-mobile-menu"
        className={`absolute inset-x-0 top-full overflow-hidden border-t border-white/10 bg-[#050805] shadow-2xl transition-all duration-500 lg:hidden ${
          menuOpen
            ? "visible max-h-[calc(100dvh-118px)] overflow-y-auto opacity-100"
            : "invisible max-h-0 opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="px-5 py-5"
        >
          {LINKS.map((link) => (
            <div
              key={link.href}
              className="border-b border-white/10"
            >
              <div className="flex items-center justify-between">
                <Link
                  href={link.href}
                  onClick={closeMenu}
                  className={`flex-1 py-4 text-[18px] font-semibold no-underline transition-colors ${
                    isActive(link.href)
                      ? "text-[#19FF66]"
                      : "text-white"
                  }`}
                >
                  {link.label}
                </Link>

                {link.dropdown && (
                  <button
                    type="button"
                    aria-label="Toggle scooter menu"
                    aria-expanded={
                      mobileDropdown === link.label
                    }
                    onClick={() =>
                      setMobileDropdown(
                        mobileDropdown === link.label
                          ? null
                          : link.label
                      )
                    }
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-0 bg-white/5 text-white"
                  >
                    <ChevronDown
                      size={19}
                      className={`transition-transform duration-300 ${
                        mobileDropdown === link.label
                          ? "rotate-180"
                          : ""
                      }`}
                    />
                  </button>
                )}
              </div>

              {/* Mobile Product Dropdown */}

              {link.dropdown &&
                mobileDropdown === link.label && (
                  <div className="mb-4 rounded-xl bg-white/[0.04] p-2">
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeMenu}
                        className="flex items-center justify-between px-4 py-3 text-[15px] text-white/80 no-underline transition hover:text-[#19FF66]"
                      >
                        {item.label}

                        <ArrowUpRight size={16} />
                      </Link>
                    ))}
                  </div>
                )}
            </div>
          ))}

          {/* Mobile Distributor Button */}

          <Link
            href="/become-a-distributor"
            onClick={closeMenu}
            className="mt-6 flex min-h-12 items-center justify-center gap-3 rounded-full bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] px-5 py-3 text-base font-bold text-black no-underline"
          >
            Become a Distributor

            <ArrowUpRight size={19} />
          </Link>

          {/* Mobile Phone Number */}

          <a
            href={phoneLink}
            className="mt-5 flex items-center justify-center gap-3 text-lg font-medium text-white no-underline"
          >
            <Phone size={18} />

            {phone}
          </a>

          {/* Mobile Social Icons */}

          <div className="mt-6 flex items-center justify-center gap-6 border-t border-white/10 pt-5">
            {SOCIAL_LINKS.map(
              ({ icon: SocialIcon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-white transition-colors hover:text-[#19FF66]"
                >
                  <SocialIcon size={20} />
                </a>
              )
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}