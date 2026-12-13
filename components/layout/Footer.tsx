import Image from "next/image";
import Link from "next/link";
import { programs } from "@/content/programs";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Learning Programs" },
  { href: "/solutions", label: "Digital Solutions" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-brand-charcoal text-brand-white">
      <div className="mx-auto grid max-w-[80rem] gap-10 px-7 py-12 sm:px-10 lg:grid-cols-[1.25fr_0.8fr_1.15fr_1.25fr] lg:gap-0 lg:px-0 lg:py-14">
        <div className="lg:pr-10">
          <Link href="/" aria-label="The Learning Lab home" className="inline-flex rounded-md focus-visible:outline-2 focus-visible:outline-brand-cyan-blue">
            <Image src="/assets/logo/learning-lab-logo-transparent.png" alt="The Learning Lab" width={360} height={132} className="h-12 w-auto" />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-white/70">
            Practical learning experiences for teams, leaders, and organizations.
          </p>
          <a href="tel:+639199106434" className="mt-3 inline-flex min-h-9 items-center gap-2 text-sm font-semibold text-brand-white/80 transition-colors hover:text-brand-mint-green focus-visible:outline-2 focus-visible:outline-brand-cyan-blue">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z" />
            </svg>
            +63 919 910 6434
          </a>
          <div className="mt-5 flex items-center gap-3" aria-label="Social links">
            {[
              { icon: "facebook.svg", label: "Facebook", href: "https://www.facebook.com/thelearninglabph", external: true },
              { icon: "gmail.svg", label: "Email", href: "mailto:info@learninglabph.com", external: false },
            ].map(({ icon, label, href, external }) => (
              <a key={icon} href={href} aria-label={label} title={label} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className="grid size-9 place-items-center rounded-full border border-brand-white/15 text-brand-white/75 transition-colors hover:border-brand-mint-green hover:text-brand-mint-green focus-visible:outline-2 focus-visible:outline-brand-cyan-blue">
                <Image src={`/assets/icons/${icon}`} alt="" width={17} height={17} className="opacity-75" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <nav className="lg:border-l lg:border-brand-white/15 lg:px-10" aria-label="Footer navigation">
          <p className="text-sm font-bold text-brand-mint-green">Explore</p>
          <ul className="mt-4 grid gap-3 text-sm text-brand-white/75">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-brand-white focus-visible:outline-2 focus-visible:outline-brand-cyan-blue">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="lg:border-l lg:border-brand-white/15 lg:px-10" aria-label="Program categories">
          <p className="text-sm font-bold text-brand-mint-green">Programs</p>
          <ul className="mt-4 grid gap-3 text-sm text-brand-white/75">
            {programs.map((program) => (
              <li key={program.slug}>
                <Link href={`/programs/${program.slug}`} className="transition-colors hover:text-brand-white focus-visible:outline-2 focus-visible:outline-brand-cyan-blue">
                  {program.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lg:border-l lg:border-brand-white/15 lg:pl-10">
          <h2 className="max-w-xs font-heading text-2xl font-extrabold leading-tight sm:text-3xl">Let’s talk about your learning needs.</h2>
          <Link href="/contact?interest=consultation" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand-mint-green px-5 text-sm font-bold text-brand-charcoal transition-colors hover:bg-brand-mint-green/90 focus-visible:outline-2 focus-visible:outline-brand-cyan-blue">
            Request a Consultation
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
      <div className="border-t border-brand-white/15">
        <div className="mx-auto max-w-[80rem] px-7 py-5 text-xs text-brand-white/55 sm:px-10 lg:px-0">
          © 2026 The Learning Lab. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
