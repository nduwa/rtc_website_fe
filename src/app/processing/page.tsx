import type { Metadata } from "next";
import { Droplets, Sun, Activity } from "lucide-react";
import { ProcessPage } from "@/components/ProcessPage";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Processing",
  description:
    "State-of-the-art wet and dry milling facilities producing clean, consistent fully washed and natural lots.",
};

export default function ProcessingPage() {
  return (
    <ProcessPage
      heroTitle="Processing"
      heroSubtitle="State-of-the-art wet and dry milling facilities producing clean, consistent fully washed and natural lots."
      heroImage={IMAGES.heroProcessing}
      splitTitle="Meticulous Station Operations"
      splitParagraphs={[
        "Our 33 washing stations are the heart of our quality control. Here, freshly harvested cherries are transformed into export-ready green coffee through carefully monitored processes.",
        "Whether fully washed, natural, or experimental anaerobic processes, our station managers ensure precise fermentation times, controlled drying on raised beds, and meticulous sorting to achieve exceptional cup profiles.",
      ]}
      splitImage={IMAGES.processingContent}
      features={[
        { icon: Droplets, title: "Wet Milling", body: "Precise depulping and fermentation processes that highlight the clean, bright acidity of Rwandan Bourbon." },
        { icon: Sun, title: "Controlled Drying", body: "Slow, even drying on raised African beds with constant turning and sorting to ensure optimal moisture content." },
        { icon: Activity, title: "Quality Control", body: "Continuous monitoring and physical sorting at every stage to eliminate defects before dry milling." },
      ]}
      nextLabel="Explore Export"
      nextHref="/export"
    />
  );
}
