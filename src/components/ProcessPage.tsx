import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export type ProcessFeature = { icon: LucideIcon; title: string; body: string };

export type ProcessPageProps = {
  eyebrow?: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  splitTitle: string;
  splitParagraphs: string[];
  splitImage: string;
  features: ProcessFeature[];
  nextLabel?: string;
  nextHref?: string;
};

export function ProcessPage({
  eyebrow = "Our Process",
  heroTitle,
  heroSubtitle,
  heroImage,
  splitTitle,
  splitParagraphs,
  splitImage,
  features,
  nextLabel,
  nextHref,
}: ProcessPageProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={heroTitle} subtitle={heroSubtitle} image={heroImage} />

      <section className="section-y bg-cream">
        <div className="container-rtc grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <Reveal>
            <h2 className="display-lg text-charcoal">{splitTitle}</h2>
            <div className="w-12 h-px bg-tan my-7" />
            {splitParagraphs.map((p, i) => (
              <p key={i} className="body-text mt-4 first:mt-0">{p}</p>
            ))}
          </Reveal>
          <Reveal delay={120}>
            <img
              src={splitImage}
              alt={splitTitle}
              className="w-full h-[460px] object-cover shadow-lg"
            />
          </Reveal>
        </div>
      </section>

      <section className="pb-20 md:pb-28 bg-cream">
        <div className="container-rtc grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 100}>
              <div className="card p-8 h-full">
                <f.icon size={26} className="text-tan" />
                <h3 className="font-display text-xl text-charcoal mt-5">{f.title}</h3>
                <p className="body-text mt-3 text-[14px]">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {nextLabel && nextHref && (
          <div className="container-rtc mt-16 text-center">
            <p className="display-md text-charcoal mb-6">Continue the Journey</p>
            <Link href={nextHref} className="btn-ghost">
              {nextLabel} <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
