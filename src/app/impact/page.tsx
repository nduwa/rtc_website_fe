import type { Metadata } from "next";
import Link from "next/link";
import { Leaf, TrendingUp, Users, Sprout, Quote, Droplets, TreePine, Recycle, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Farmer Impact",
  description:
    "Rwanda Trading Company contributes to the development of rural communities through our work with over 70,000 smallholder farmers.",
};

const programs = [
  { icon: Leaf, title: "Agronomy Training", body: "Guidance on best farming practices to improve soil health, pruning techniques, and overall yield.", image: IMAGES.impactAgronomy },
  { icon: TrendingUp, title: "Quality Improvement", body: "Continuous guidance on improving coffee quality and support in post-harvest handling.", image: IMAGES.impactQuality },
  { icon: Users, title: "Financial Literacy", body: "Programs designed to help farmers manage income, savings, and strengthen their economic stability.", image: IMAGES.impactFinancial },
  { icon: Sprout, title: "Long-Term Rejuvenation", body: "Distribution of coffee seedlings to replace aging trees and support for long-term farm stability.", image: IMAGES.impactRejuvenation },
];

const testimonials = [
  { quote: "Before the agronomy training, my trees were producing very little. Now, I know exactly how to prune and mulch. My yield has doubled, and I can afford to send my youngest daughter to a better school.", name: "Beata N.", role: "Gaseke Cooperative Member" },
  { quote: "The new seedlings provided by RTC have renewed my farm. The financial literacy program also taught our family how to save during the harvest season so we are stable all year round.", name: "Emmanuel M.", role: "Kayonza Station Partner" },
];

const environment = [
  { icon: Droplets, title: "Water Management", body: "Our 33 washing stations are equipped with efficient water treatment systems to minimize usage and safely manage wastewater, protecting local water sources." },
  { icon: TreePine, title: "Agroforestry & Land Management", body: "We actively promote agroforestry, encouraging farmers to intercrop coffee with shade trees. This improves soil retention, biodiversity, and provides secondary income streams." },
  { icon: Recycle, title: "Organic Resources", body: "Coffee pulp from our wet mills is systematically composted and distributed back to farmers as nutrient-rich organic fertilizer to maintain soil health." },
];

const stories = [
  { date: "May 12, 2026", title: "How Agronomy Training Transformed the Gaseke Cooperative", body: "Through our targeted agronomy program, farmers at the Gaseke washing station have seen a significant increase in yield and quality.", image: IMAGES.newsAgronomy },
  { date: "April 28, 2026", title: "The Future of Rwandan Coffee: Seedling Distribution", body: "This year, RTC distributed thousands of disease-resistant Bourbon seedlings to replace aging trees across multiple districts.", image: IMAGES.newsSeedling },
  { date: "March 15, 2026", title: "Financial Literacy: Building Resilience in Farming Families", body: "Our new initiatives are helping farming households manage their income effectively, creating stronger local economies.", image: IMAGES.newsFinancial },
];

export default function ImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Beyond Coffee"
        title="Our Impact"
        subtitle="Rwanda Trading Company contributes to the development of rural communities through our work with over 70,000 smallholder farmers. We build long-term relationships that ensure stability, productivity, and prosperity."
        image={IMAGES.heroImpact}
        align="left"
      />

      {/* Sustainable future */}
      <section className="section-y bg-cream">
        <div className="container-rtc max-w-3xl mx-auto text-center">
          <Reveal>
            <h2 className="display-xl text-charcoal">A Sustainable Future for Rwandan Coffee</h2>
            <p className="body-text mt-6">
              Sustainability is an important aspect of RTC&apos;s operations. We promote
              responsible farming practices that help protect natural resources and ensure
              long-term productivity. This includes encouraging environmentally friendly
              agricultural techniques and efficient use of resources.
            </p>
            <p className="body-text mt-4">
              By providing access to markets and improving coffee quality, farmers are able
              to earn higher incomes. This contributes to improved livelihoods, better
              household conditions, and stronger local economies.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Empowering communities */}
      <section className="section-y bg-sand/40">
        <div className="container-rtc">
          <Reveal className="text-center">
            <span className="eyebrow">Farmer Support</span>
            <h2 className="display-xl mt-4 text-charcoal">Empowering Communities</h2>
            <p className="body-text mt-4 max-w-2xl mx-auto">
              RTC provides support to farmers through a range of programs aimed at improving
              agricultural practices and overall productivity.
            </p>
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 gap-6">
            {programs.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <div className="card overflow-hidden h-full">
                  <div className="relative h-52 overflow-hidden">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                    <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-cream/90 flex items-center justify-center">
                      <p.icon size={18} className="text-tan" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl text-charcoal">{p.title}</h3>
                    <p className="body-text mt-2 text-[14px]">{p.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Voices */}
      <section className="section-y bg-cream">
        <div className="container-rtc">
          <Reveal className="text-center">
            <span className="eyebrow">Personal Impact</span>
            <h2 className="display-xl mt-4 text-charcoal">Voices of Our Farmers</h2>
            <p className="body-text mt-4 max-w-2xl mx-auto">
              Real stories from the individuals whose hard work and dedication make our coffee
              exceptional.
            </p>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <div className="card p-8 h-full flex flex-col">
                  <Quote size={32} className="text-tan/40" />
                  <p className="font-display italic text-lg text-charcoal/90 leading-relaxed mt-4 flex-1">
                    {t.quote}
                  </p>
                  <div className="mt-6">
                    <div className="font-semibold text-charcoal text-[14px]">{t.name}</div>
                    <div className="text-tan text-[13px]">{t.role}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Environmental stewardship */}
      <section className="relative bg-forest text-cream">
        <div className="container-rtc section-y grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <img src={IMAGES.impactEnvironment} alt="Terraced coffee hills at sunrise" className="w-full h-[420px] object-cover shadow-2xl" />
          </Reveal>
          <Reveal delay={120}>
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-tan-light">Environment</span>
            <h2 className="display-xl mt-4 text-cream">Environmental Stewardship</h2>
            <div className="mt-8 space-y-7">
              {environment.map((e) => (
                <div key={e.title}>
                  <h3 className="flex items-center gap-2.5 font-display text-lg text-tan-light">
                    <e.icon size={18} /> {e.title}
                  </h3>
                  <p className="text-[14px] text-cream/65 leading-relaxed mt-2">{e.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Impact stories */}
      <section className="section-y bg-cream">
        <div className="container-rtc">
          <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-xl">
              <span className="eyebrow">Voices from the Field</span>
              <h2 className="display-xl mt-4 text-charcoal">Impact Stories</h2>
              <p className="body-text mt-4">
                Read about the real people and communities behind every cup of Rwanda Trading
                Company coffee.
              </p>
            </div>
            <Link href="/news" className="btn-ghost shrink-0">
              Read More Impact Stories <ArrowRight size={16} />
            </Link>
          </Reveal>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {stories.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <article className="card overflow-hidden h-full flex flex-col">
                  <img src={s.image} alt={s.title} className="w-full h-48 object-cover" />
                  <div className="p-6 flex-1 flex flex-col">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-tan">{s.date}</span>
                    <h3 className="font-display text-xl text-charcoal mt-2">{s.title}</h3>
                    <p className="body-text mt-2 text-[14px] flex-1">{s.body}</p>
                    <Link href="/news" className="inline-flex items-center gap-2 mt-4 text-[13px] font-semibold text-charcoal hover:text-tan transition-colors">
                      Read Story <ArrowRight size={15} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-sand/40 py-20">
        <div className="container-rtc text-center">
          <Reveal>
            <h2 className="display-lg text-charcoal">Partner with Purpose</h2>
            <p className="body-text mt-4 max-w-2xl mx-auto">
              When you purchase coffee from RTC, you are directly supporting these initiatives
              and contributing to the long-term success of Rwandan coffee farmers.
            </p>
            <Link href="/contact" className="btn-tan mt-8">Contact Our Trade Team <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
