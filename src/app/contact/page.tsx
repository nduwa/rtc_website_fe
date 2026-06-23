import type { Metadata } from "next";
import { MapPin, Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "./ContactForm";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Get in Touch",
  description:
    "Whether you are a roaster looking to source exceptional Rwandan coffee, or a partner interested in our impact work, we'd love to hear from you.",
};

const details = [
  { icon: MapPin, label: "Office Address", value: "Kigali, Masoro\nPEZ Phase 1, Rwanda" },
  { icon: Mail, label: "Email", value: "traffic@rwandatc.com", href: "mailto:traffic@rwandatc.com" },
  { icon: Phone, label: "Phone", value: "+250 733311300", href: "tel:+250733311300" },
];

const mapQuery = encodeURIComponent("Kigali Special Economic Zone, Masoro, Kigali, Rwanda");

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Get in Touch"
        subtitle="Whether you are a roaster looking to source exceptional Rwandan coffee, or a partner interested in our impact work, we'd love to hear from you."
        image={IMAGES.heroContact}
      />

      <section className="section-y bg-cream">
        <div className="container-rtc grid lg:grid-cols-2 gap-12 lg:gap-16">
          <Reveal>
            <ContactForm />
          </Reveal>

          <Reveal delay={120}>
            <h2 className="display-lg text-charcoal">Headquarters</h2>
            <div className="mt-8 space-y-6">
              {details.map((d) => (
                <div key={d.label} className="flex gap-4">
                  <div className="shrink-0 w-11 h-11 rounded-full bg-tan/10 flex items-center justify-center">
                    <d.icon size={18} className="text-tan" />
                  </div>
                  <div>
                    <div className="font-semibold text-charcoal text-[14px]">{d.label}</div>
                    {d.href ? (
                      <a href={d.href} className="text-warmgrey text-[14px] hover:text-tan transition-colors">
                        {d.value}
                      </a>
                    ) : (
                      <div className="text-warmgrey text-[14px] whitespace-pre-line">{d.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-lg overflow-hidden border border-black/[0.06] h-[340px]">
              <iframe
                title="RTC Headquarters location"
                src={`https://maps.google.com/maps?q=${mapQuery}&z=13&output=embed`}
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
