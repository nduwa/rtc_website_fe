import type { Metadata } from "next";
import { ShieldCheck, Ship, Globe } from "lucide-react";
import { ProcessPage } from "@/components/ProcessPage";
import { IMAGES } from "@/lib/images";
 
export const metadata: Metadata = {
  title: "Export",
  description:
    "Rigorous quality control, cupping, and efficient logistics for reliable global delivery of specialty Rwandan coffee.",
};

export default function ExportPage() {
  return (
    <ProcessPage
      heroTitle="Export"
      heroSubtitle="Rigorous quality control, cupping, and efficient logistics for reliable global delivery."
      heroImage={IMAGES.heroExport}
      splitTitle="Connecting Origin to Roaster"
      splitParagraphs={[
        "The final step in our journey ensures that the quality cultivated at the farm and refined at the washing station is perfectly preserved until it reaches your roastery.",
        "Operating from our headquarters in Kigali's Special Economic Zone, our export operations handle final dry milling, meticulous grading, professional cupping, and secure packaging to meet the exacting standards of international specialty buyers.",
      ]}
      splitImage={IMAGES.exportContent}
      features={[
        { icon: ShieldCheck, title: "Quality Grading", body: "Extensive physical grading and SCA-standard cupping protocols to guarantee consistency and cup profile." },
        { icon: Ship, title: "Secure Logistics", body: "Expert handling of container loading, documentation, and transit to ensure timely and safe delivery worldwide." },
        { icon: Globe, title: "Global Reach", body: "Supplying top-tier specialty roasters and commercial partners across North America, Europe, and Asia." },
      ]}
    />
  );
}
