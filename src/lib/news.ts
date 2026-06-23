import { IMAGES } from "./images";

export type NewsCategory = "Impact" | "Harvest Updates" | "Events" | "Media";

export type NewsItem = {
  id: string;
  category: NewsCategory;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  isVideo?: boolean;
};

export const NEWS: NewsItem[] = [
  { id: "agronomy-gaseke", category: "Impact", date: "May 12, 2026", title: "How Agronomy Training Transformed the Gaseke Cooperative", excerpt: "Through our targeted agronomy program, farmers at the Gaseke washing station have seen a significant increase in yield and quality.", image: IMAGES.newsAgronomy },
  { id: "seedling-distribution", category: "Impact", date: "April 28, 2026", title: "The Future of Rwandan Coffee: Seedling Distribution", excerpt: "This year, RTC distributed thousands of disease-resistant Bourbon seedlings to replace aging trees across multiple districts.", image: IMAGES.newsSeedling },
  { id: "financial-literacy", category: "Impact", date: "March 15, 2026", title: "Financial Literacy: Building Resilience in Farming Families", excerpt: "Our new initiatives are helping farming households manage their income effectively, creating stronger local economies.", image: IMAGES.newsFinancial },
  { id: "2026-harvest", category: "Harvest Updates", date: "February 20, 2026", title: "2026 Harvest Update: Exceptional Quality from Southern Province", excerpt: "Early cupping reports indicate that this year's harvest from our Huye and Nyamagabe stations may be our best yet, with remarkable clarity and sweetness.", image: IMAGES.newsHarvest },
  { id: "world-of-coffee", category: "Events", date: "January 10, 2026", title: "Meet Us at World of Coffee Copenhagen", excerpt: "The RTC trade team will be at World of Coffee this June. Schedule a cupping with us to taste fresh arrivals from the current harvest.", image: IMAGES.newsWorldOfCoffee },
  { id: "documentary-bourbon", category: "Media", date: "December 05, 2025", title: "Documentary: The Journey of Rwandan Bourbon", excerpt: "Watch our short film detailing the incredible journey of our coffee from the hills of Nyamasheke to roasteries around the globe.", image: IMAGES.newsDocumentary, isVideo: true },
];

export const NEWS_CATEGORIES: ("All" | NewsCategory)[] = ["All", "Impact", "Harvest Updates", "Events", "Media"];
