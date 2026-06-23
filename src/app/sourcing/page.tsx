import type { Metadata } from "next";
import { Users, MapPin, Leaf } from "lucide-react";
import { ProcessPage } from "@/components/ProcessPage";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Sourcing",
  description:
    "Our sourcing model is built on direct, long-term relationships with over 70,000 smallholder farmers across Rwanda.",
};

export default function SourcingPage() {
  return (
    <ProcessPage
      heroTitle="Sourcing"
      heroSubtitle="Direct relationships with farming communities ensuring fair compensation and quality at the cherry level."
      heroImage={IMAGES.heroSourcing}
      splitTitle="Direct Farmer Relationships"
      splitParagraphs={[
        "Our sourcing model is built on direct, long-term relationships with over 70,000 smallholder farmers across Rwanda. We don't just buy coffee; we partner with the communities that grow it.",
        "By purchasing directly at the cherry stage, we ensure farmers receive fair, transparent compensation while giving us complete control over the quality from the very beginning of the supply chain.",
      ]}
      splitImage={IMAGES.sourcingContent}
      features={[
        { icon: Users, title: "70,000+ Farmers", body: "A vast network of dedicated smallholder farmers who form the foundation of our operations." },
        { icon: MapPin, title: "Strategic Locations", body: "Sourcing from the most ideal micro-climates across Rwanda's diverse coffee-growing regions." },
        { icon: Leaf, title: "Cherry Quality", body: "Rigorous selection processes ensuring only the ripest, highest-quality cherries enter our stations." },
      ]}
      nextLabel="Explore Processing"
      nextHref="/processing"
    />
  );
}
