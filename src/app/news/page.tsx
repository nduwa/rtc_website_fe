import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { NewsFeed } from "./NewsFeed";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "News & Stories",
  description:
    "Explore the latest updates from our washing stations, deep dives into our impact programs, and stories from the farmers who make it all possible.",
};

export default function NewsPage() {
  return (
    <>
      <PageHero
        title="News & Stories"
        subtitle="Explore the latest updates from our washing stations, deep dives into our impact programs, and stories from the farmers who make it all possible."
        image={IMAGES.heroNews}
      />
      <section className="section-y bg-cream">
        <div className="container-rtc">
          <Reveal>
            <h2 className="display-lg text-charcoal">Latest Updates</h2>
            <p className="body-text mt-2 mb-8">Filter by category to find specific stories and media.</p>
          </Reveal>
          <NewsFeed />
        </div>
      </section>
    </>
  );
}
