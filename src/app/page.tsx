import Link from "next/link";
import { ArrowRight, ArrowDown, CheckCircle2 } from "lucide-react";
import { IMAGES } from "@/lib/images";
import { StatBar } from "@/components/StatBar";
import { Reveal } from "@/components/Reveal";

const processCards = [
  { title: "Sourcing", href: "/sourcing", image: IMAGES.homeSourcingCard },
  { title: "Processing", href: "/processing", image: IMAGES.homeProcessingCard },
  { title: "Export", href: "/export", image: IMAGES.homeExportCard },
];

export default function HomePage() {
  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${IMAGES.heroHome})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/25" />
        <div className="relative container-rtc w-full pt-20">
          <Reveal>
            <span className="pill mb-6">Rwanda Trading Company</span>
            <h1 className="display-hero text-white max-w-3xl text-balance">
              Specialty Coffee from the Heart of Rwanda
            </h1>
            <p className="mt-6 max-w-xl text-white/80 text-base md:text-lg leading-relaxed">
              Bridging 70,000+ smallholder farmers with the world&apos;s most
              sophisticated roasters through transparency, quality, and impact.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/about" className="btn-white">
                Discover Our Story
              </Link>
              <Link href="/contact" className="btn-outline-white">
                Partner With Us
              </Link>
            </div>
          </Reveal>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60">
          <ArrowDown size={22} className="animate-bounce" />
        </div>
      </section>

      {/* ───────── Mission split ───────── */}
      <section className="section-y bg-cream">
        <div className="container-rtc grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Images */}
          <Reveal className="relative">
            <div className="relative">
              <img
                src={IMAGES.homeMissionPrimary}
                alt="A station worker holds freshly harvested coffee cherries"
                className="w-full h-[460px] object-cover shadow-lg"
              />
              <img
                src={IMAGES.homeMissionSecondary}
                alt="Coffee drying on raised beds"
                className="hidden md:block absolute -bottom-10 -right-6 w-56 h-44 object-cover border-[6px] border-cream shadow-xl"
              />
            </div>
          </Reveal>

          {/* Copy */}
          <Reveal delay={120}>
            <span className="eyebrow">Our Mission</span>
            <h2 className="display-xl mt-4 text-charcoal">
              Elevating Rwandan Coffee on the Global Stage
            </h2>
            <div className="w-12 h-px bg-tan my-7" />
            <p className="body-text">
              We are more than an exporter. Rwanda Trading Company is a dedicated
              partner to both the farming communities who nurture the land and the
              international roasters seeking exceptional quality.
            </p>
            <p className="body-text mt-4">
              By operating our 33 washing stations and maintaining direct relationships
              with over 70,000 smallholder farmers, we ensure traceable, specialty-grade
              Bourbon Arabica that honors its origin.
            </p>
            <ul className="mt-7 space-y-3">
              {[
                "Direct trade transparency",
                "Exceptional Bourbon Arabica",
                "Sustainable farming practices",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-tan shrink-0" />
                  <span className="text-[15px] text-charcoal">{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 mt-8 text-[13px] font-semibold text-charcoal hover:text-tan transition-colors"
            >
              Read our full history <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ───────── Stat bar ───────── */}
      <StatBar />

      {/* ───────── Process cards ───────── */}
      <section className="section-y bg-sand/40">
        <div className="container-rtc grid md:grid-cols-3 gap-6">
          {processCards.map((card, i) => (
            <Reveal key={card.title} delay={i * 100}>
              <Link
                href={card.href}
                className="group relative block h-80 overflow-hidden"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${card.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <h3 className="font-display text-2xl text-white">{card.title}</h3>
                  <span className="mt-3 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80">
                    Explore <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────── Community CTA ───────── */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${IMAGES.homeCommunity})` }}
        />
        <div className="absolute inset-0 bg-forest-dark/85" />
        <div className="relative container-rtc py-28 text-center">
          <Reveal>
            <span className="pill mb-6">Beyond Coffee</span>
            <h2 className="display-xl text-white max-w-2xl mx-auto text-balance">
              Rooted in Community
            </h2>
            <p className="mt-6 max-w-2xl mx-auto text-white/80 leading-relaxed">
              Great coffee is impossible without thriving farmers. We invest in agronomy
              training, financial literacy, and community infrastructure to ensure coffee
              remains a sustainable livelihood.
            </p>
            <Link href="/impact" className="btn-tan mt-9">
              View Our Impact <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
