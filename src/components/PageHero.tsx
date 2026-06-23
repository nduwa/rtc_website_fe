import { Reveal } from "./Reveal";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  align = "center",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  image: string;
  align?: "center" | "left";
}) {
  return (
    <section className="relative min-h-[60vh] md:min-h-[68vh] flex items-end overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65" />
      <div
        className={`relative container-rtc pb-16 md:pb-20 pt-32 ${
          align === "center" ? "text-center mx-auto" : "text-left"
        }`}
      >
        <Reveal>
          <div className={align === "center" ? "max-w-3xl mx-auto" : "max-w-2xl"}>
            {eyebrow && (
              <span className="pill mb-5">{eyebrow}</span>
            )}
            <h1 className="display-hero text-white text-balance">{title}</h1>
            {subtitle && (
              <p className="mt-5 text-white/80 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
                {subtitle}
              </p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
