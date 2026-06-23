"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/impact", label: "Farmer Impact" },
  { href: "/resources", label: "Resources" },
  { href: "/news", label: "News" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Pages that have a dark full-bleed hero behind the header
  const hasHero = [
    "/", "/about", "/impact", "/resources", "/news",
    "/contact", "/sourcing", "/processing", "/export",
  ].includes(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || mobileOpen || !hasHero;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        solid ? "bg-cream/95 backdrop-blur-md border-b border-black/5" : "bg-transparent"
      }`}
    >
      <div className="container-rtc flex items-center justify-between h-20">
        <Link href="/" aria-label="Rwanda Trading Company home">
          <Logo variant={solid ? "dark" : "light"} />
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[12px] font-medium uppercase tracking-[0.15em] transition-colors duration-200 ${
                  solid
                    ? active
                      ? "text-tan"
                      : "text-charcoal/80 hover:text-charcoal"
                    : active
                    ? "text-tan"
                    : "text-white/85 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contact"
          className={`hidden lg:inline-flex items-center px-5 py-2.5 text-[12px] font-medium tracking-wide border transition-colors duration-200 ${
            solid
              ? "border-charcoal/30 text-charcoal hover:bg-charcoal hover:text-cream"
              : "border-white/50 text-white hover:bg-white/10"
          }`}
        >
          Get in Touch
        </Link>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 ${solid ? "text-charcoal" : "text-white"}`}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-cream border-t border-black/5">
          <nav className="container-rtc py-8 flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-2xl text-charcoal"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="btn-forest justify-center mt-2"
            >
              Get in Touch
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
