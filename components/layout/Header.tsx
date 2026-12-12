"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { programs } from "@/content/programs";

const links = [
  { href: "/", label: "Home" },
  { href: "/solutions", label: "Digital Solutions" },
  { href: "/contact", label: "Contact" },
];

const aboutLinks = [
  { href: "/about", label: "About The Learning Lab" },
  { href: "/about/team", label: "Meet The Team" },
  { href: "/about/gallery", label: "Gallery" },
];

const solutionLinks = [
  { href: "/solutions/hris", label: "Custom Human Resource Information System (HRIS)" },
  { href: "/solutions/competency-platform", label: "Competency Platform" },
  { href: "/solutions/learning-management-platform", label: "Learning Management Platform" },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const aboutButtonRef = useRef<HTMLButtonElement>(null);
  const programsButtonRef = useRef<HTMLButtonElement>(null);
  const solutionsButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const lastMobileScrollTopRef = useRef(0);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileProgramsOpen, setMobileProgramsOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const desktopCloseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 8);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    const closePrograms = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setAboutOpen(false);
        setProgramsOpen(false);
        setSolutionsOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (aboutOpen) {
        setAboutOpen(false);
        aboutButtonRef.current?.focus();
      }
      if (programsOpen) {
        setProgramsOpen(false);
        programsButtonRef.current?.focus();
      }
      if (solutionsOpen) {
        setSolutionsOpen(false);
        solutionsButtonRef.current?.focus();
      }
      if (mobileMenuOpen) {
        setMobileMenuOpen(false);
        setMobileAboutOpen(false);
        setMobileProgramsOpen(false);
        setMobileSolutionsOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", closePrograms);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", closePrograms);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [aboutOpen, mobileMenuOpen, programsOpen, solutionsOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const closeOnMeaningfulScroll = () => {
      const currentScrollY = window.scrollY;
      if (Math.abs(currentScrollY - lastScrollY) < 8) return;
      lastScrollY = currentScrollY;
      setAboutOpen(false);
      setProgramsOpen(false);
      setSolutionsOpen(false);
      setMobileAboutOpen(false);
      setMobileProgramsOpen(false);
      setMobileSolutionsOpen(false);
    };

    window.addEventListener("scroll", closeOnMeaningfulScroll, { passive: true });
    return () => window.removeEventListener("scroll", closeOnMeaningfulScroll);
  }, [aboutOpen, mobileAboutOpen, mobileMenuOpen, mobileProgramsOpen, mobileSolutionsOpen, programsOpen, solutionsOpen]);

  const openMobileMenu = () => setMobileMenuOpen(true);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileAboutOpen(false);
    setMobileProgramsOpen(false);
    setMobileSolutionsOpen(false);
    menuButtonRef.current?.focus();
  };

  const closeDesktopMenus = () => {
    setAboutOpen(false);
    setProgramsOpen(false);
    setSolutionsOpen(false);
  };

  const clearDesktopCloseTimer = () => {
    if (!desktopCloseTimeoutRef.current) return;
    clearTimeout(desktopCloseTimeoutRef.current);
    desktopCloseTimeoutRef.current = null;
  };

  const openDesktopMenu = (menu: "about" | "programs" | "solutions") => {
    clearDesktopCloseTimer();
    setAboutOpen(menu === "about");
    setProgramsOpen(menu === "programs");
    setSolutionsOpen(menu === "solutions");
  };

  const scheduleDesktopMenusClose = () => {
    clearDesktopCloseTimer();
    desktopCloseTimeoutRef.current = setTimeout(() => {
      closeDesktopMenus();
      desktopCloseTimeoutRef.current = null;
    }, 150);
  };

  useEffect(() => () => clearDesktopCloseTimer(), []);

  const closeMobileSubmenusOnScroll = () => {
    const currentScrollTop = mobileScrollRef.current?.scrollTop ?? 0;
    if (Math.abs(currentScrollTop - lastMobileScrollTopRef.current) < 8) return;
    lastMobileScrollTopRef.current = currentScrollTop;
    setMobileAboutOpen(false);
    setMobileProgramsOpen(false);
    setMobileSolutionsOpen(false);
  };

  const navClass = (active: boolean) =>
    `relative flex min-h-11 items-center px-1 text-[13px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan-blue ${
      active
        ? "text-brand-charcoal after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-brand-turquoise"
        : "text-brand-charcoal/75 hover:text-brand-charcoal"
    }`;

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 border-b border-white/70 bg-brand-white/75 backdrop-blur-xl transition-[background-color,box-shadow] ${
        scrolled ? "shadow-[0_8px_28px_rgba(41,41,41,0.12)]" : "shadow-[0_4px_18px_rgba(41,41,41,0.05)]"
      }`}
    >
      <div className="relative mx-auto flex min-h-16 w-full max-w-[80rem] items-center justify-between gap-6 px-7 sm:px-10 lg:px-0">
        <Link
          href="/"
          className="flex min-h-11 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan-blue"
          aria-label="The Learning Lab home"
        >
          <Image
            src="/assets/logo/learning_lab_logo.png"
            alt="The Learning Lab"
            width={1700}
            height={624}
            priority
            className="hidden h-12 w-auto md:block"
          />
          <Image
            src="/assets/logo/learning-lab-icon.png"
            alt=""
            width={64}
            height={64}
            priority
            className="h-12 w-12 rounded-xl md:hidden"
          />
        </Link>

        <nav className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-4 lg:flex" aria-label="Primary navigation">
          {links.slice(0, 1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={navClass(isActive(pathname, link.href))}
              aria-current={isActive(pathname, link.href) ? "page" : undefined}
              onClick={closeDesktopMenus}
            >
              {link.label}
            </Link>
          ))}

          <div
            className="relative flex items-center"
            onMouseEnter={() => openDesktopMenu("about")}
            onMouseLeave={scheduleDesktopMenusClose}
            onFocusCapture={() => openDesktopMenu("about")}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node)) scheduleDesktopMenusClose();
            }}
          >
            <button
              ref={aboutButtonRef}
              type="button"
              className={navClass(pathname.startsWith("/about"))}
              aria-expanded={aboutOpen}
              aria-controls="about-menu"
              onClick={() => {
                setAboutOpen((open) => !open);
                setProgramsOpen(false);
                setSolutionsOpen(false);
              }}
            >
              About
            </button>

            <div
              id="about-menu"
              aria-hidden={!aboutOpen}
              inert={!aboutOpen}
              className={`absolute left-0 top-[calc(100%+0.75rem)] w-64 origin-top transform-gpu rounded-2xl border border-brand-charcoal/10 bg-white p-2 shadow-[0_18px_50px_rgba(41,41,41,0.16)] transition-[opacity,transform] duration-200 ease-out will-change-[opacity,transform] motion-reduce:transition-none motion-reduce:transform-none ${aboutOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"}`}
            >
                {aboutLinks.map((link) => {
                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`flex min-h-11 items-center rounded-xl px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-brand-cyan-blue ${active ? "bg-brand-turquoise/25 text-brand-charcoal" : "text-brand-charcoal/75 hover:bg-brand-white hover:text-brand-charcoal"}`}
                      aria-current={active ? "page" : undefined}
                      onClick={() => {
                        setAboutOpen(false);
                        setProgramsOpen(false);
                      }}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>
          </div>

          <div
            className="relative flex items-center"
            onMouseEnter={() => openDesktopMenu("programs")}
            onMouseLeave={scheduleDesktopMenusClose}
            onFocusCapture={() => openDesktopMenu("programs")}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node)) scheduleDesktopMenusClose();
            }}
          >
            <button
              ref={programsButtonRef}
              type="button"
              className={navClass(pathname.startsWith("/programs"))}
              aria-expanded={programsOpen}
              aria-controls="programs-menu"
              onClick={() => {
                setProgramsOpen((open) => !open);
                setAboutOpen(false);
                setSolutionsOpen(false);
              }}
            >
              Learning Programs
            </button>

            <div
              id="programs-menu"
              aria-hidden={!programsOpen}
              inert={!programsOpen}
              className={`absolute left-0 top-[calc(100%+0.75rem)] w-72 origin-top transform-gpu rounded-2xl border border-brand-charcoal/10 bg-white p-2 shadow-[0_18px_50px_rgba(41,41,41,0.16)] transition-[opacity,transform] duration-200 ease-out will-change-[opacity,transform] motion-reduce:transition-none motion-reduce:transform-none ${programsOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"}`}
            >
                {programs.map((program) => {
                  const href = `/programs/${program.slug}`;
                  const active = pathname === href || pathname.startsWith(`${href}/`);
                  return (
                    <Link
                      key={program.slug}
                      href={href}
                      className={`flex min-h-11 items-center rounded-xl px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-brand-cyan-blue ${active ? "bg-brand-turquoise/25 text-brand-charcoal" : "text-brand-charcoal/75 hover:bg-brand-white hover:text-brand-charcoal"}`}
                      aria-current={active ? "page" : undefined}
                      onClick={() => {
                        setProgramsOpen(false);
                        setAboutOpen(false);
                      }}
                    >
                      {program.name}
                    </Link>
                  );
                })}
              </div>
          </div>

          <div
            className="relative flex items-center"
            onMouseEnter={() => openDesktopMenu("solutions")}
            onMouseLeave={scheduleDesktopMenusClose}
            onFocusCapture={() => openDesktopMenu("solutions")}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node)) scheduleDesktopMenusClose();
            }}
          >
            <button
              ref={solutionsButtonRef}
              type="button"
              className={navClass(pathname.startsWith("/solutions"))}
              aria-expanded={solutionsOpen}
              aria-controls="solutions-menu"
              onClick={() => {
                setSolutionsOpen((open) => !open);
                setAboutOpen(false);
                setProgramsOpen(false);
              }}
            >
              Digital Solutions
            </button>

            <div
              id="solutions-menu"
              aria-hidden={!solutionsOpen}
              inert={!solutionsOpen}
              className={`absolute left-0 top-[calc(100%+0.75rem)] w-80 origin-top transform-gpu rounded-2xl border border-brand-charcoal/10 bg-white p-2 shadow-[0_18px_50px_rgba(41,41,41,0.16)] transition-[opacity,transform] duration-200 ease-out will-change-[opacity,transform] motion-reduce:transition-none motion-reduce:transform-none ${solutionsOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"}`}
            >
              {solutionLinks.map((link) => {
                const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex min-h-11 items-center rounded-xl px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-brand-cyan-blue ${active ? "bg-brand-turquoise/25 text-brand-charcoal" : "text-brand-charcoal/75 hover:bg-brand-white hover:text-brand-charcoal"}`}
                    aria-current={active ? "page" : undefined}
                    onClick={closeDesktopMenus}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>

          {links.slice(2).map((link) => (
            <Link key={link.href} href={link.href} className={navClass(isActive(pathname, link.href))} aria-current={isActive(pathname, link.href) ? "page" : undefined} onClick={closeDesktopMenus}>
              {link.label}
            </Link>
          ))}

        </nav>

        <Link href="/contact?interest=program-information" className="hidden min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-charcoal px-5 text-sm font-extrabold text-white transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-blue lg:inline-flex" onClick={closeDesktopMenus}>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 11.5a8.38 8.38 0 0 1-9 8.5 9.8 9.8 0 0 1-4-.8L3 21l1.8-4.2A8.5 8.5 0 1 1 21 11.5Z" />
          </svg>
          Talk to Us
        </Link>

        <button ref={menuButtonRef} type="button" className="grid size-11 place-items-center rounded-xl text-brand-charcoal transition-colors hover:bg-brand-turquoise/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-blue lg:hidden" aria-label="Open navigation menu" onClick={openMobileMenu}>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-menu-backdrop fixed inset-0 z-[60] bg-[#1f1f1f]/55" role="presentation" onClick={closeMobileMenu}>
          <aside
            className="mobile-drawer ml-auto flex h-dvh w-[min(88vw,24rem)] flex-col bg-brand-white p-0 text-brand-charcoal shadow-[-18px_0_60px_rgba(41,41,41,0.2)]"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            onClick={(event) => event.stopPropagation()}
          >
        <div ref={mobileScrollRef} onScroll={closeMobileSubmenusOnScroll} className="flex h-full flex-col overflow-y-auto px-5 pb-6 pt-4">
          <div className="flex items-center justify-between border-b border-brand-charcoal/10 pb-4">
            <Link href="/" aria-label="The Learning Lab home" className="inline-flex rounded-md focus-visible:outline-2 focus-visible:outline-brand-cyan-blue" onClick={closeMobileMenu}>
              <Image src="/assets/logo/learning_lab_logo.png" alt="The Learning Lab" width={1700} height={624} className="h-10 w-auto" />
            </Link>
            <button type="button" className="grid size-11 place-items-center rounded-xl hover:bg-brand-turquoise/20 focus-visible:outline-2 focus-visible:outline-brand-cyan-blue" aria-label="Close navigation menu" onClick={closeMobileMenu}>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <nav className="mt-5 flex flex-col gap-1" aria-label="Mobile navigation">
            {links.slice(0, 1).map((link) => (
              <Link key={link.href} href={link.href} className={`flex min-h-11 items-center rounded-xl px-4 font-bold ${isActive(pathname, link.href) ? "bg-brand-turquoise/25" : "hover:bg-white"}`} aria-current={isActive(pathname, link.href) ? "page" : undefined} onClick={closeMobileMenu}>
                {link.label}
              </Link>
            ))}

            <div>
                <button type="button" className={`flex min-h-11 w-full items-center justify-between rounded-xl px-4 font-bold ${pathname.startsWith("/about") ? "bg-brand-turquoise/25" : "hover:bg-white"}`} aria-expanded={mobileAboutOpen} aria-controls="mobile-about-menu" onClick={() => {
                setMobileAboutOpen((open) => !open);
                setMobileProgramsOpen(false);
                setMobileSolutionsOpen(false);
              }}>
                About
              </button>
              <div
                id="mobile-about-menu"
                aria-hidden={!mobileAboutOpen}
                inert={!mobileAboutOpen}
                className={`ml-4 overflow-hidden border-l-2 border-brand-turquoise pl-3 transition-[max-height,opacity] duration-200 ease-out will-change-[max-height,opacity] motion-reduce:transition-none ${mobileAboutOpen ? "max-h-96 opacity-100" : "pointer-events-none max-h-0 opacity-0"}`}
              >
                  {aboutLinks.map((link) => {
                    const active = pathname === link.href;
                    return (
                      <Link key={link.href} href={link.href} className={`flex min-h-11 items-center rounded-xl px-3 text-sm font-semibold ${active ? "bg-brand-turquoise/20" : "hover:bg-white"}`} aria-current={active ? "page" : undefined} onClick={closeMobileMenu}>
                        {link.label}
                      </Link>
                    );
                  })}
                </div>
            </div>

            <div>
              <div>
                  <button type="button" className={`flex min-h-11 w-full items-center justify-between rounded-xl px-4 font-bold ${pathname.startsWith("/programs") ? "bg-brand-turquoise/25" : "hover:bg-white"}`} aria-expanded={mobileProgramsOpen} aria-controls="mobile-programs-menu" onClick={() => {
                  setMobileProgramsOpen((open) => !open);
                  setMobileAboutOpen(false);
                  setMobileSolutionsOpen(false);
                }}>
                  Learning Programs
                </button>
              </div>
              <div
                id="mobile-programs-menu"
                aria-hidden={!mobileProgramsOpen}
                inert={!mobileProgramsOpen}
                className={`ml-4 overflow-hidden border-l-2 border-brand-turquoise pl-3 transition-[max-height,opacity] duration-200 ease-out will-change-[max-height,opacity] motion-reduce:transition-none ${mobileProgramsOpen ? "max-h-96 opacity-100" : "pointer-events-none max-h-0 opacity-0"}`}
              >
                  {programs.map((program) => {
                    const href = `/programs/${program.slug}`;
                    const active = pathname === href || pathname.startsWith(`${href}/`);
                    return (
                      <Link key={program.slug} href={href} className={`flex min-h-11 items-center rounded-xl px-3 text-sm font-semibold ${active ? "bg-brand-turquoise/20" : "hover:bg-white"}`} aria-current={active ? "page" : undefined} onClick={closeMobileMenu}>
                        {program.name}
                      </Link>
                    );
                  })}
                </div>
            </div>

            <div>
              <button type="button" className={`flex min-h-11 w-full items-center justify-between rounded-xl px-4 font-bold ${pathname.startsWith("/solutions") ? "bg-brand-turquoise/25" : "hover:bg-white"}`} aria-expanded={mobileSolutionsOpen} aria-controls="mobile-solutions-menu" onClick={() => {
                setMobileSolutionsOpen((open) => !open);
                setMobileAboutOpen(false);
                setMobileProgramsOpen(false);
              }}>
                Digital Solutions
              </button>
              <div
                id="mobile-solutions-menu"
                aria-hidden={!mobileSolutionsOpen}
                inert={!mobileSolutionsOpen}
                className={`ml-4 overflow-hidden border-l-2 border-brand-turquoise pl-3 transition-[max-height,opacity] duration-200 ease-out will-change-[max-height,opacity] motion-reduce:transition-none ${mobileSolutionsOpen ? "max-h-96 opacity-100" : "pointer-events-none max-h-0 opacity-0"}`}
              >
                {solutionLinks.map((link) => {
                  const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
                  return (
                    <Link key={link.href} href={link.href} className={`flex min-h-11 items-center rounded-xl px-3 text-sm font-semibold ${active ? "bg-brand-turquoise/20" : "hover:bg-white"}`} aria-current={active ? "page" : undefined} onClick={closeMobileMenu}>
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            </div>

            {links.slice(2).map((link) => (
              <Link key={link.href} href={link.href} className={`flex min-h-11 items-center rounded-xl px-4 font-bold ${isActive(pathname, link.href) ? "bg-brand-turquoise/25" : "hover:bg-white"}`} aria-current={isActive(pathname, link.href) ? "page" : undefined} onClick={closeMobileMenu}>
                {link.label}
              </Link>
            ))}
          </nav>

          <Link href="/contact?interest=program-information" className="mt-auto inline-flex min-h-12 items-center justify-center rounded-xl bg-brand-charcoal px-5 text-center font-extrabold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-blue" onClick={closeMobileMenu}>
            Request Information
          </Link>
        </div>
          </aside>
        </div>
      )}
    </header>
  );
}
