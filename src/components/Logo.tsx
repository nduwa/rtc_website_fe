import Image from "next/image";
import logoDark from "@/../public/rtc-logo-dark.png";
import logoLight from "@/../public/rtc-logo-light.png";

export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const src = variant === "light" ? logoLight : logoDark;
  return (
    <Image
      src={src}
      alt="Rwanda Trading Company"
      priority
      className="h-14 w-auto"
      sizes="56px"
    />
  );
}
