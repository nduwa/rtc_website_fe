import { IMAGES } from "./images";

export type NewsCategory = "Impact" | "Harvest Updates" | "Events" | "Media";

export type NewsItem = {
  id: string;
  category: NewsCategory;
  date: string;
  title: string;
  excerpt: string;
  images: string[];   // first image is the cover; rest are gallery slides
  image: string;      // alias for images[0] — used by existing single-image code
  isVideo?: boolean;
};

function makeNews(
  id: string,
  category: NewsCategory,
  date: string,
  title: string,
  excerpt: string,
  images: string[],
  isVideo?: boolean,
): NewsItem {
  return { id, category, date, title, excerpt, images, image: images[0], isVideo };
}

export const NEWS: NewsItem[] = [
  makeNews(
    "coffee-supplier-award-2026",
    "Events",
    "May 22, 2026",
    "RTC Honored as Coffee Supplier of the Year by Bettys and Taylors Group",
    "Our Managing Director was honored to receive the Coffee Supplier of the Year Award from Bettys and Taylors Group. RTC is proud of 10 years of partnership, inspired by quality, collaboration, and sustainability.",
    [IMAGES.newsSupplierAward, IMAGES.newsSupplierAward2],
  ),
  makeNews(
    "mwito-graduation-2023",
    "Impact",
    "July 21, 2023",
    "First Formal Graduation at Mwito School: 50 Students Ready for New Journeys",
    "At Mwito, we honoured our first graduating class of 50 students in caps and gowns. Each graduate received school supplies for the coming year, with over 200 community members celebrating alongside beaming parents and dedicated teachers.",
    [
      IMAGES.newsMwitoGraduation,
      IMAGES.newsMwitoGraduation2,
      IMAGES.newsMwitoGraduation3,
      IMAGES.newsMwitoGraduation4,
    ],
  ),
  makeNews(
    "womens-day-2022",
    "Impact",
    "March 8, 2022",
    "Happy International Women's Day from RTC!",
    "Women lead throughout RTC's supply chain — on the farm, at the washing station, in the lab, in production, in HR, and in logistics. Their immense contribution is behind the quality of the coffee we produce. Thank you!",
    [IMAGES.newsWomensDay, IMAGES.newsWomensDay2],
  ),
  makeNews(
    "top-suppliers-2021",
    "Events",
    "December 19, 2021",
    "Recognizing Hard Work: RTC's Top Suppliers of 2021",
    "Our Managing Director proudly recognized RTC's top coffee suppliers of 2021, celebrating the dedication and hard work that drives quality from farm to cup.",
    [IMAGES.newsTopSuppliers2021],
  ),
  makeNews(
    "gitesi-cows-2019",
    "Impact",
    "February 28, 2019",
    "Gitesi Coffee Gifts 24 Cows to 24 Vulnerable Families",
    "Our partners at Gitesi Coffee gifted 24 cows to 24 vulnerable families in the community. Their coffee and their leadership — both second to none. Proud to be a partner.",
    [IMAGES.newsGitesiCows],
  ),
];

export const NEWS_CATEGORIES: ("All" | NewsCategory)[] = ["All", "Impact", "Harvest Updates", "Events", "Media"];
