import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, FileText, Download } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Everything you need to know about our coffees, our processes, and our company documentation.",
};

const varieties = [
  { title: "Bourbon Arabica", body: "Rwanda is famous for its high-quality Bourbon variety Arabica. Grown at high altitudes in rich volcanic soil, this variety produces a dense bean with complex flavor profiles.", image: IMAGES.resourcesBourbon, tags: ["Citrus", "Stone Fruit", "Black Tea"] },
  { title: "The Land of 1,000 Hills", body: "Our coffee is grown between 1,500m and 2,000m above sea level. The combination of high altitude, regular rainfall, and volcanic soils creates the perfect terroir for specialty coffee.", image: IMAGES.resourcesTerroir, tags: ["1500m-2000m", "Volcanic Soil"] },
];

const methods = [
  { title: "Fully Washed", body: "Our signature method. Cherries are depulped, fermented, washed, and dried on raised beds. Produces a clean, bright, and articulate cup.", image: IMAGES.resourcesFullyWashed, tags: ["Clean", "Bright Acidity"] },
  { title: "Natural", body: "Whole cherries are dried intact on raised beds. Requires meticulous turning and sorting. Produces heavy body and intense fruit flavors.", image: IMAGES.resourcesNatural, tags: ["Heavy Body", "Fruit-Forward"] },
  { title: "Honey Process", body: "A hybrid between washed and natural — skin removed with some mucilage left on the bean during drying. A controlled fermentation produces a clean and sweet cup.", image: IMAGES.resourcesHoney, tags: ["Sweet", "Balanced"] },
  { title: "Anaerobic", body: "Ripe cherries are fermented in sealed, oxygen-free tanks to control fermentation precisely, resulting in unique and complex fruity, wine-like, and sweet notes.", image: IMAGES.resourcesAnaerobic, tags: ["Complex", "Wine-like"] },
];

const documents = [
  { name: "Company Profile 2024", meta: "PDF · 2.4 MB" },
  { name: "Sustainability Report", meta: "PDF · 5.1 MB" },
  { name: "Export Logistics Guide", meta: "PDF · 1.2 MB" },
  { name: "Organic Certification", meta: "PDF · 0.8 MB" },
];

function Card({ item }: { item: { title: string; body: string; image: string; tags: string[] } }) {
  return (
    <div className="card overflow-hidden h-full flex flex-col">
      <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-display text-xl text-charcoal">{item.title}</h3>
        <p className="body-text mt-2 text-[14px] flex-1">{item.body}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {item.tags.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        title="Resources & Knowledge"
        subtitle="Everything you need to know about our coffees, our processes, and our company documentation."
        image={IMAGES.heroResources}
      />

      <section className="section-y bg-cream">
        <div className="container-rtc grid lg:grid-cols-[1fr_340px] gap-12">
          {/* Main content */}
          <div>
            <Reveal>
              <h2 className="flex items-center gap-3 display-lg text-charcoal">
                <BookOpen size={26} className="text-tan" /> Rwandan Coffee Culture & Varieties
              </h2>
            </Reveal>
            <div className="mt-8 grid sm:grid-cols-2 gap-6">
              {varieties.map((v, i) => (
                <Reveal key={v.title} delay={i * 100}><Card item={v} /></Reveal>
              ))}
            </div>

            <Reveal>
              <h2 className="display-lg text-charcoal mt-16">Processing Methods</h2>
            </Reveal>
            <div className="mt-8 grid sm:grid-cols-2 gap-6">
              {methods.map((m, i) => (
                <Reveal key={m.title} delay={i * 80}><Card item={m} /></Reveal>
              ))}
            </div>
          </div>

          {/* Documents sidebar */}
          <aside className="lg:sticky lg:top-28 self-start">
            <Reveal>
              <div className="bg-forest text-cream rounded-xl p-7">
                <h3 className="flex items-center gap-2.5 font-display text-xl text-cream">
                  <FileText size={20} className="text-tan-light" /> Documents
                </h3>
                <ul className="mt-6 space-y-3">
                  {documents.map((d) => (
                    <li key={d.name}>
                      <a
                        href="#"
                        className="flex items-center justify-between gap-3 bg-cream/5 hover:bg-cream/10 transition-colors rounded-lg px-4 py-3 group"
                      >
                        <span>
                          <span className="block text-[14px] text-cream">{d.name}</span>
                          <span className="block text-[12px] text-cream/50">{d.meta}</span>
                        </span>
                        <Download size={16} className="text-tan-light shrink-0" />
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-6 border-t border-cream/10">
                  <p className="text-[13px] text-cream/60 leading-relaxed">
                    Need specific lot information, cupping scores, or custom documentation for
                    your roastery?
                  </p>
                  <Link href="/contact" className="btn-tan w-full justify-center mt-4">
                    Request Documents
                  </Link>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
