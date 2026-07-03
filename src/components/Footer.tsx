import Link from "next/link";
import { Lock } from "lucide-react";
import { Logo } from "./Logo";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/impact", label: "Farmer Impact" },
  { href: "/resources", label: "Resources" },
  { href: "/news", label: "News" },
];

export function Footer() {
  return (
    <footer className="bg-forest-dark text-cream/80">
      <div className="container-rtc py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Logo variant="light" />
            <p className="mt-6 max-w-xs text-[13px] leading-relaxed text-cream/60">
              Tier-1 specialty green coffee exporter based in Rwanda. Bridging rural
              farming communities with sophisticated international roasters.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-lg text-cream mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[13px] text-cream/60 hover:text-tan transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg text-cream mb-5">Contact</h3>
            <ul className="space-y-3 text-[13px] text-cream/60">
              <li>Kigali, Masoro, PEZ Phase 1</li>
              <li>
                <a href="mailto:traffic@rwandatc.com" className="hover:text-tan transition-colors">
                  traffic@rwandatc.com
                </a>
              </li>
              <li>
                <a href="tel:+250733311300" className="hover:text-tan transition-colors">
                  +250 733311300
                </a>
              </li>
            </ul>
            <div className="mt-5 flex gap-4 text-[13px]">
              <a href="#" className="text-cream/60 hover:text-tan transition-colors">LinkedIn</a>
              <a href="#" className="text-cream/60 hover:text-tan transition-colors">Instagram</a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-cream/40">
            © {new Date().getFullYear()} Rwanda Trading Company. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-[12px] text-cream/40">
            <Link href="#" className="hover:text-tan transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-tan transition-colors">Terms of Service</Link>
            {/* Hidden admin link — not visible to regular visitors */}
            <Link href="/admin/login" className="opacity-[0.15] hover:opacity-40 transition-opacity" aria-label="Admin">
              <Lock size={11} className="text-cream/60" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
