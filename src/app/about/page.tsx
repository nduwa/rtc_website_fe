import type { Metadata } from "next";
import { Leaf, ShieldCheck, Globe, Target, Eye, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { StationsGrid } from "@/components/stations/StationsGrid";
import { IMAGES } from "@/lib/images";
import { TOTAL_STATIONS } from "@/lib/stations";

export const metadata: Metadata = {
  title: "About",
  description:
    "Founded in 2009, Rwanda Trading Company has grown into one of the key players in Rwanda's coffee industry, operating 33 washing stations across the country.",
};

const qualityPoints = [
  {
    icon: Leaf,
    title: "Sustainable Sourcing",
    body: "Direct partnerships with local farmers ensuring fair compensation and sustainable practices.",
  },
  {
    icon: ShieldCheck,
    title: "Rigorous Quality Control",
    body: "Multiple cupping stages and meticulous sorting at our state-of-the-art facilities.",
  },
  {
    icon: Globe,
    title: "Global Distribution",
    body: "Efficient logistics ensuring our coffee reaches international roasters at peak freshness.",
  },
];

const values = [
  {
    icon: Target,
    title: "Our Mission",
    body: "To deliver high-quality Rwandan coffee to international markets while improving the livelihoods of the farmers we work with.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    body: "To be a trusted and leading coffee partner connecting Rwanda to global markets through quality, transparency, and long-term partnerships.",
  },
  {
    icon: Users,
    title: "Core Values",
    body: "",
    list: [
      ["Quality", "Commitment to high standards in sourcing, processing, and export."],
      ["Community", "Supporting environmentally and socially responsible practices."],
      ["Legacy", "Maintaining openness and trust in all relationships."],
    ] as [string, string][],
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title={<>Cultivating Excellence in the Heart of Africa</>}
        subtitle="We are a dedicated team of agronomists, quality specialists, and logistics experts united by a single goal: to share Rwanda's finest coffee with the world."
        image={IMAGES.heroAbout}
      />

      {/* Journey */}
      <section className="section-y bg-cream">
        <div className="container-rtc grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <Reveal className="relative">
            <img
              src={IMAGES.aboutJourney}
              alt="A farmer tends to ripening coffee cherries"
              className="w-full h-[520px] object-cover shadow-lg"
            />
            <div className="hidden md:flex absolute -bottom-8 -right-6 w-28 h-28 rounded-full bg-tan items-center justify-center shadow-xl">
              <span className="font-display italic text-cream text-sm">Est. 2009</span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <span className="eyebrow">Our Journey</span>
            <h2 className="display-xl mt-4 text-charcoal">From Local Hills to Global Roasters</h2>
            <div className="w-12 h-px bg-tan my-7" />
            <p className="body-text">
              Founded with a vision to redefine the specialty coffee supply chain in Rwanda,
              RTC has grown from a modest exporting operation to one of the most respected
              names in East African coffee.
            </p>
            <p className="body-text mt-4">
              Our story began in the lush, high-altitude hills of Rwanda. We recognized that
              while the terroir here is perfectly suited for growing exceptional Bourbon
              Arabica, the farmers needed better access to processing infrastructure and
              international markets to realize the true value of their crop.
            </p>
            <p className="body-text mt-4">
              By building and acquiring washing stations across the country&apos;s premium
              coffee-growing districts, we established a direct line from the soil to the
              ship. This vertical integration allows us to maintain strict quality control
              while ensuring that a fairer share of the value returns to the farming
              communities.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Quality (dark section) */}
      <section className="relative bg-forest text-cream">
        <div className="container-rtc section-y grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-tan-light">
              Uncompromising Quality
            </span>
            <h2 className="display-xl mt-4 text-cream">Precision at Every Step</h2>
            <p className="mt-6 text-cream/70 leading-relaxed">
              Today, we operate {TOTAL_STATIONS} washing stations and partner with over
              70,000 smallholder farmers. We don&apos;t just buy their coffee; we invest in
              their success through comprehensive agronomy training, financial literacy
              programs, and community development initiatives.
            </p>
            <div className="mt-8 space-y-6">
              {qualityPoints.map((p) => (
                <div key={p.title} className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center">
                    <p.icon size={18} className="text-tan-light" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-cream">{p.title}</h3>
                    <p className="text-[14px] text-cream/60 leading-relaxed mt-1">{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <img
              src={IMAGES.aboutQuality}
              alt="Sorted green coffee beans held in hands"
              className="w-full h-[460px] object-cover shadow-2xl"
            />
          </Reveal>
        </div>
      </section>

      {/* Purpose driven */}
      <section className="section-y bg-cream">
        <div className="container-rtc text-center">
          <Reveal>
            <h2 className="display-xl text-charcoal">Purpose Driven</h2>
            <p className="mt-4 body-text max-w-2xl mx-auto">
              The principles that guide every decision we make, from the washing station to
              the cupping lab.
            </p>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-3 gap-6 text-left">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 100}>
                <div className="card p-8 h-full">
                  <div className="w-12 h-12 rounded-full bg-tan/10 flex items-center justify-center">
                    <v.icon size={20} className="text-tan" />
                  </div>
                  <h3 className="font-display text-xl text-charcoal mt-5">{v.title}</h3>
                  {v.body && (
                    <p className="body-text mt-3 text-[14px]">{v.body}</p>
                  )}
                  {v.list && (
                    <ul className="mt-3 space-y-2.5">
                      {v.list.map(([term, def]) => (
                        <li key={term} className="text-[14px] text-warmgrey leading-relaxed">
                          <span className="font-semibold text-charcoal">{term}:</span> {def}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Washing stations */}
      <section className="section-y bg-sand/40">
        <div className="container-rtc">
          <Reveal>
            <span className="eyebrow">Our Reach</span>
            <h2 className="display-xl mt-4 text-charcoal">
              {TOTAL_STATIONS} Washing Stations Across Rwanda
            </h2>
            <p className="mt-5 body-text max-w-3xl">
              We operate {TOTAL_STATIONS} coffee washing stations distributed across the
              country&apos;s premium coffee-growing regions. Each station serves as a community
              hub, providing agronomy training, tree rejuvenation programs, and processing
              infrastructure to our network of 70,000+ affiliated farmers.
            </p>
          </Reveal>
          <div className="mt-12">
            <StationsGrid />
          </div>
        </div>
      </section>
    </>
  );
}
