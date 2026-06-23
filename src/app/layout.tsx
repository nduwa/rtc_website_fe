import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Rwanda Trading Company | Tier-1 Specialty Coffee Exporter",
    template: "%s | Rwanda Trading Company",
  },
  description:
    "Rwanda Trading Company is a premier exporter of specialty green coffee from Rwanda, bridging 70,000+ smallholder farmers with the world's most sophisticated roasters.",
  keywords: [
    "Rwanda coffee exporter",
    "specialty coffee Rwanda",
    "Rwandan Bourbon Arabica",
    "direct trade Rwanda coffee",
    "green coffee Rwanda",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Rwanda Trading Company",
    title: "Rwanda Trading Company | Tier-1 Specialty Coffee Exporter",
    description: "A premier exporter of specialty green coffee from Rwanda.",
  },
  twitter: { card: "summary_large_image", site: "@RwandaTrading" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
