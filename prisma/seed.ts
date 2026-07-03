/**
 * Prisma Seed Script
 * Run: npm run db:seed
 */

import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import bcrypt from "bcryptjs";

const url = process.env.DATABASE_URL ?? "";
const match = url.match(/mysql:\/\/([^:@]+)(?::([^@]*))?@([^:/]+):(\d+)\/(.+)/);
if (!match) throw new Error(`Invalid DATABASE_URL: ${url}`);
const [, user, password, host, portStr, database] = match;
const adapter = new PrismaMariaDb({ host, port: Number(portStr), user, password: password ?? undefined, database, connectionLimit: 5 });
const prisma = new PrismaClient({ adapter });

const CDN = "https://assets.cdn.filesafe.space/7gCz6zxsbeXVBFjH7TqZ/media";
const VIBE = "https://vibe.filesafe.space/1780945190577127866";

async function main() {
  console.log("🌱 Seeding database…\n");

  // ── 1. Admin User ────────────────────────────────────────────────────────────
  const email = process.env.ADMIN_EMAIL ?? "admin@rwandatc.com";
  const password = process.env.ADMIN_PASSWORD ?? "RTC@Admin2024!";
  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.adminUser.upsert({
    where: { email },
    create: { email, passwordHash, name: "RTC Admin" },
    update: { passwordHash },
  });
  console.log(`✅ Admin user: ${email}`);
  console.log(`   Password:   ${password}`);
  console.log(`   ⚠️  Change this password after first login!\n`);

  // ── 2. Washing Stations ──────────────────────────────────────────────────────
  const stations = [
    { id: "gaseke", no: 1, name: "RTC Gaseke", shortName: "Gaseke", created: "7/19/2017", certifications: ["Cafe Practices Verified"], certified: true, district: "Nyamasheke", province: "West Province", sector: "Kagano", farmers: 1578, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a2e7166c53e51acc011fc59.png`, `${CDN}/6a2aa17a9bdda92b22c00d49.jpg`, `${CDN}/6a2aa172ee57e63b960700a1.jpg`] },
    { id: "gatare", no: 2, name: "RTC Gatare", shortName: "Gatare", created: "5/24/2016", certifications: ["Cafe Practices Verified"], certified: true, district: "Nyamasheke", province: "West Province", sector: "Macuba", farmers: 3130, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a26f368f607d4002bd0cdf6.jpg`, `${CDN}/6a26f361b7519e9ccc4b25c3.jpg`, `${CDN}/6a26f36719b4ff338be2825d.jpg`] },
    { id: "gikomero", no: 3, name: "RTC Gikomero", shortName: "Gikomero", created: "10/20/2014", certifications: ["Rainforest Alliance"], certified: true, district: "Gikomero", province: "Kigali City", sector: "Gikomero", farmers: 2048, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a3020a31b95dbb2c2f666ad.jpg`, `${CDN}/6a30209fe7e4db6afb927cad.jpg`, `${CDN}/6a302093d64da5ce6b60660e.jpg`] },
    { id: "gitwe", no: 4, name: "RTC Gitwe", shortName: "Gitwe", created: "8/6/2018", certifications: ["Cafe Practices Provisional"], certified: true, district: "Nyamasheke", province: "West Province", sector: "Karambi", farmers: 491, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a26f37dfc95b24549c6310c.jpg`, `${CDN}/6a26f37a49e55f8519b3cbcb.jpg`, `${CDN}/6a26f37ad91f654725af2707.jpg`] },
    { id: "gutanga-farms", no: 5, name: "RTC Gutanga Farms", shortName: "Gutanga Farms", created: "6/2/2016", certifications: ["Rainforest Alliance"], certified: true, district: "Rwamagana", province: "East Province", sector: "Karenge", farmers: 1016, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a26f33eb7519e9ccc4b2281.jpg`, `${CDN}/6a26f33cda24932f12637e47.jpg`, `${CDN}/6a26f3392db4a9d19adb8232.jpg`] },
    { id: "impano-farms", no: 6, name: "RTC Impano Farms", shortName: "Impano Farms", created: "3/26/2026", certifications: ["Not Certified"], certified: false, district: "Huye", province: "Southern Province", sector: "Kigoma", farmers: 0, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a3024cfbc11d12c0bca8ef2.jpg`, `${CDN}/6a3024cf998928ce1fb7df8c.jpg`, `${CDN}/6a3024cf80d813e2ec931577.jpg`] },
    { id: "impinga-coffee", no: 7, name: "RTC Impinga Coffee", shortName: "Impinga Coffee", created: "3/7/2024", certifications: ["Not Certified"], certified: false, district: "Rusizi", province: "West Province", sector: "Nyakabuye", farmers: 549, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a3027b980d813e2ec93cb8c.jpg`, `${CDN}/6a3027b9b9af5312bc4c4395.jpg`, `${CDN}/6a3027b980d813e2ec93cb87.jpg`] },
    { id: "rtc-ishema", no: 8, name: "RTC Ishema", shortName: "RTC Ishema", created: "9/10/2019", certifications: ["Not Certified"], certified: false, district: "Rusizi", province: "West Province", sector: "Nyakabuye", farmers: 881, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a3029bd0a683b64fe53d131.jpg`, `${CDN}/6a3029bd80d813e2ec94ced3.jpg`, `${CDN}/6a3029bd998928ce1fba4b64.jpg`] },
    { id: "kabonobono", no: 9, name: "RTC Kabonobono", shortName: "Kabonobono", created: "10/20/2014", certifications: ["Rainforest Alliance"], certified: true, district: "Nyanza", province: "Southern Province", sector: "Kabonobono", farmers: 1756, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a2e68a4fe75e686479f74c1.png`, `${CDN}/6a26f34126c33f70fcc1579c.jpg`, `${CDN}/6a26f340da24932f12637eb5.jpg`] },
    { id: "kageyo", no: 10, name: "RTC Kageyo", shortName: "Kageyo", created: "3/22/2018", certifications: ["Not Certified"], certified: false, district: "Ngororero", province: "West Province", sector: "Kageyo", farmers: 808, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a302c6fe5b9322bdde42c24.jpg`, `${CDN}/6a302c6fa7336264a58793be.jpg`, `${CDN}/6a302c6fe5b9322bdde42c1f.jpg`] },
    { id: "kanya", no: 11, name: "RTC Kanya", shortName: "Kanya", created: "7/19/2017", certifications: ["Cafe Practices Verified"], certified: true, district: "Nyamasheke", province: "West Province", sector: "Kanjongo", farmers: 538, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a302ef0998928ce1fbdfa17.jpg`, `${CDN}/6a302ef0bc11d12c0bce9970.jpg`, `${CDN}/6a302ef0bc11d12c0bce9975.jpg`] },
    { id: "kayonza", no: 12, name: "RTC Kayonza", shortName: "Kayonza", created: "6/2/2016", certifications: ["Rainforest Alliance"], certified: true, district: "Kayonza", province: "East Province", sector: "Nyamirama", farmers: 2160, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a26f37dfc95b24549c630fa.jpg`, `${CDN}/6a26f37bb7519e9ccc4b286e.jpg`, `${CDN}/6a26f37c19b4ff338be284a5.jpg`] },
    { id: "kirambo", no: 13, name: "RTC Kirambo", shortName: "Kirambo", created: "9/10/2019", certifications: ["Not Certified"], certified: false, district: "Nyamasheke", province: "West Province", sector: "Kirambo", farmers: 545, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a26f344d91f654725af21c5.jpg`, `${CDN}/6a26f3382db4a9d19adb8212.jpg`, `${CDN}/6a26f32af607d4002bd0c7c2.jpg`] },
    { id: "kirehe-cws", no: 14, name: "RTC Kirehe CWS", shortName: "Kirehe CWS", created: "2/1/2020", certifications: ["Rainforest Alliance", "Cafe Practices Verified"], certified: true, district: "Kirehe", province: "East Province", sector: "Nasho", farmers: 792, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a26f37819b4ff338be28417.jpg`, `${CDN}/6a26f37a6a06f03d44b05123.jpg`, `${CDN}/6a26f375b7519e9ccc4b27dc.jpg`] },
    { id: "muhura", no: 15, name: "RTC Muhura", shortName: "Muhura", created: "10/20/2014", certifications: ["Rainforest Alliance"], certified: true, district: "Gatsibo", province: "East Province", sector: "Muhura", farmers: 2780, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a2e66ad8a3c98ce5697765d.png`, `${CDN}/6a26f386f607d4002bd0d0ca.jpg`, `${CDN}/6a26f3856a06f03d44b052a3.jpg`] },
    { id: "murama", no: 16, name: "RTC Murama", shortName: "Murama", created: "7/19/2017", certifications: ["Cafe Practices Verified"], certified: true, district: "Kayonza", province: "East Province", sector: "Murama", farmers: 1394, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a26f37519b4ff338be283d1.jpg`, `${CDN}/6a26f3706a06f03d44b05044.jpg`, `${CDN}/6a26f3732db4a9d19adb87e4.jpg`] },
    { id: "mutovu", no: 17, name: "RTC Mutovu", shortName: "Mutovu", created: "8/6/2018", certifications: ["Cafe Practices Provisional"], certified: true, district: "Nyamasheke", province: "West Province", sector: "Karambi", farmers: 530, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a30348bbc11d12c0bd0e194.jpg`, `${CDN}/6a30348bd64da5ce6b698dce.jpg`, `${CDN}/6a30348b998928ce1fc004c0.jpg`] },
    { id: "mwito", no: 18, name: "RTC Mwito", shortName: "Mwito", created: "8/6/2018", certifications: ["Cafe Practices Provisional"], certified: true, district: "Nyamasheke", province: "West Province", sector: "Busenge", farmers: 289, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a26f35219b4ff338be2800e.jpg`, `${CDN}/6a26f33f2db4a9d19adb82bb.jpg`, `${CDN}/6a26f33a19b4ff338be27cfb.jpg`] },
    { id: "nyungwe-high-coffee", no: 19, name: "RTC Nyungwe High Coffee", shortName: "Nyungwe High Coffee", created: "1/5/2016", certifications: ["Cafe Practices Verified"], certified: true, district: "Nyamasheke", province: "West Province", sector: "Kagano", farmers: 1475, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a26f37449e55f8519b3caad.jpg`, `${CDN}/6a26f3746a06f03d44b050a6.jpg`, `${CDN}/6a26f374fc95b24549c63017.jpg`] },
    { id: "rtc-birembo", no: 20, name: "RTC Birembo", shortName: "RTC Birembo", created: "3/24/2025", certifications: ["Rainforest Alliance", "Cafe Practices Verified"], certified: true, district: "Nyamasheke", province: "West Province", sector: "Macuba", farmers: 381, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a2e36518a3c98ce568c0b76.jpg`, `${CDN}/6a2e364ec5c62232068531cf.jpg`, `${CDN}/6a2e364bc53e51acc002f95d.jpg`] },
    { id: "rtc-buganza", no: 21, name: "RTC Buganza", shortName: "RTC Buganza", created: "3/24/2025", certifications: ["Rainforest Alliance"], certified: true, district: "Gatsibo", province: "East Province", sector: "Murambi", farmers: 754, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a303e82998928ce1fc57fe2.jpg`, `${CDN}/6a303e7f1b95dbb2c20592db.jpg`, `${CDN}/6a303e85bc11d12c0bd54e9e.jpg`] },
    { id: "rtc-byimana", no: 22, name: "RTC Byimana", shortName: "RTC Byimana", created: "3/24/2025", certifications: ["Rainforest Alliance"], certified: true, district: "Ruhango", province: "Southern Province", sector: "Kiregeri", farmers: 495, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a3041c4bc11d12c0bd6972a.jpg`, `${CDN}/6a3041c10a683b64fe5f3500.jpg`, `${CDN}/6a3041b3e7e4db6afba10e07.jpg`] },
    { id: "rtc-coproca", no: 23, name: "RTC Coproca", shortName: "RTC Coproca", created: "3/24/2025", certifications: ["Rainforest Alliance", "Cafe Practices Verified"], certified: true, district: "Nyamasheke", province: "West Province", sector: "Kanjongo", farmers: 566, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a2e2fbfc5c622320683d6d6.jpg`, `${CDN}/6a2e2fbb8a3c98ce568aa1d1.jpg`, `${CDN}/6a2e2fb6fe75e6864791f4f2.jpg`] },
    { id: "rtc-cotecaga", no: 24, name: "RTC Cotecaga", shortName: "RTC Cotecaga", created: "3/24/2025", certifications: ["Rainforest Alliance", "Cafe Practices Verified"], certified: true, district: "Nyamasheke", province: "West Province", sector: "Macuba", farmers: 693, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a2e31e1c53e51acc00210ae.jpg`, `${CDN}/6a2e31de8a3c98ce568b17ff.jpg`, `${CDN}/6a2e31db8a3c98ce568b17f5.jpg`] },
    { id: "rtc-cyiya", no: 25, name: "RTC Cyiya", shortName: "RTC Cyiya", created: "3/24/2025", certifications: ["Rainforest Alliance"], certified: true, district: "Nyamasheke", province: "West Province", sector: "Kirimbi", farmers: 472, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a2e344bc53e51acc0029f0f.jpg`, `${CDN}/6a2e3448fe75e6864792fdf1.jpg`, `${CDN}/6a2e3445fe75e6864792fdaf.jpg`] },
    { id: "rtc-kanzu", no: 26, name: "RTC Kanzu", shortName: "RTC Kanzu", created: "3/24/2025", certifications: ["Not Certified"], certified: false, district: "Nyamasheke", province: "West Province", sector: "Karambi", farmers: 540, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a304ed9bc11d12c0bdbe055.jpg`, `${CDN}/6a304ed580d813e2eca40ca3.jpg`, `${CDN}/6a304ed0bc11d12c0bdbdf5a.jpg`] },
    { id: "rtc-karengera", no: 27, name: "RTC Karengera", shortName: "RTC Karengera", created: "3/24/2025", certifications: ["Rainforest Alliance"], certified: true, district: "Nyamasheke", province: "West Province", sector: "Kirimbi", farmers: 619, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a30546bb9af5312bc60af26.jpg`, `${CDN}/6a3054681b95dbb2c20b4837.jpg`, `${CDN}/6a30546aa7336264a59721b6.jpg`] },
    { id: "rtc-manyana", no: 28, name: "RTC Manyana", shortName: "RTC Manyana", created: "3/24/2025", certifications: ["Rainforest Alliance"], certified: true, district: "Kamonyi", province: "Southern Province", sector: "Kayumbu", farmers: 657, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a305a11d64da5ce6b7505a7.jpg`, `${CDN}/6a305a0cbc11d12c0bdde462.jpg`, `${CDN}/6a305a09a7336264a5980c75.jpg`] },
    { id: "rtc-migina", no: 29, name: "RTC Migina", shortName: "RTC Migina", created: "3/24/2025", certifications: ["Rainforest Alliance", "Cafe Practices Verified"], certified: true, district: "Gisagara", province: "Southern Province", sector: "Nyanza", farmers: 663, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a305bd7e5b9322bddf4a506.jpg`, `${CDN}/6a305bd2e7e4db6afba835b3.jpg`, `${CDN}/6a305bcd1b95dbb2c20c8eda.jpg`] },
    { id: "rtc-muhehwe", no: 30, name: "RTC Muhehwe", shortName: "RTC Muhehwe", created: "3/24/2025", certifications: ["Rainforest Alliance"], certified: true, district: "Rusizi", province: "West Province", sector: "Rwimbogo", farmers: 689, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a306403a7336264a59935c7.jpg`, `${CDN}/6a3063ffe5b9322bddf5c27e.jpg`, `${CDN}/6a3063fb1b95dbb2c20dbe3f.jpg`] },
    { id: "rtc-nyamirundi", no: 31, name: "RTC Nyamirundi", shortName: "RTC Nyamirundi", created: "3/24/2025", certifications: ["Rainforest Alliance"], certified: true, district: "Nyamasheke", province: "West Province", sector: "Nyabitekeri", farmers: 301, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a26f2c949e55f8519b3b993.jpg`, `${CDN}/6a26f2a7f607d4002bd0b9b6.jpg`, `${CDN}/6a26f31f26c33f70fcc15467.jpg`] },
    { id: "rugamba", no: 32, name: "RTC Rugamba", shortName: "Rugamba", created: "7/19/2017", certifications: ["Cafe Practices Verified"], certified: true, district: "Rutsiro", province: "West Province", sector: "Boneza", farmers: 1863, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a3068c3a7336264a599f786.jpg`, `${CDN}/6a3068c3bc11d12c0be019c2.jpg`, `${CDN}/6a3068c3bc11d12c0be019c6.jpg`] },
    { id: "shyara-mountain", no: 33, name: "RTC Shyara Mountain", shortName: "Shyara Mountain", created: "10/20/2014", certifications: ["Rainforest Alliance"], certified: true, district: "Bugesera", province: "East Province", sector: "Shyara", farmers: 3044, processingMethods: "Fully Washed, Natural, Honey", coffeeVarieties: "100% Red Bourbon", harvestSeason: "March - July", gallery: [`${CDN}/6a306e030a683b64fe68c85a.jpg`, `${CDN}/6a306e00bc11d12c0be0bbeb.jpg`, `${CDN}/6a306dfbd64da5ce6b77e397.jpg`] },
  ];

  for (const s of stations) {
    await prisma.station.upsert({
      where: { id: s.id },
      create: s,
      update: s,
    });
  }
  console.log(`✅ Seeded ${stations.length} washing stations`);

  // ── 3. News Articles ─────────────────────────────────────────────────────────
  const news = [
    { id: "coffee-supplier-award-2026", category: "Events", date: "May 22, 2026", title: "RTC Honored as Coffee Supplier of the Year by Bettys and Taylors Group", excerpt: "Our Managing Director was honored to receive the Coffee Supplier of the Year Award from Bettys and Taylors Group. RTC is proud of 10 years of partnership, inspired by quality, collaboration, and sustainability.", images: ["/images/news-coffee-supplier-award.png", "/images/news-coffee-supplier-award-2.png"], isVideo: false, sortOrder: 0 },
    { id: "mwito-graduation-2023", category: "Impact", date: "July 21, 2023", title: "First Formal Graduation at Mwito School: 50 Students Ready for New Journeys", excerpt: "At Mwito, we honoured our first graduating class of 50 students in caps and gowns. Each graduate received school supplies for the coming year, with over 200 community members celebrating alongside beaming parents and dedicated teachers.", images: ["/images/news-mwito-graduation.jpg", "/images/news-mwito-graduation-2.jpg", "/images/news-mwito-graduation-3.jpg", "/images/news-mwito-graduation-4.jpg"], isVideo: false, sortOrder: 1 },
    { id: "womens-day-2022", category: "Impact", date: "March 8, 2022", title: "Happy International Women's Day from RTC!", excerpt: "Women lead throughout RTC's supply chain — on the farm, at the washing station, in the lab, in production, in HR, and in logistics. Their immense contribution is behind the quality of the coffee we produce. Thank you!", images: ["/images/news-womens-day.jpg", "/images/news-womens-day-2.png"], isVideo: false, sortOrder: 2 },
    { id: "top-suppliers-2021", category: "Events", date: "December 19, 2021", title: "Recognizing Hard Work: RTC's Top Suppliers of 2021", excerpt: "Our Managing Director proudly recognized RTC's top coffee suppliers of 2021, celebrating the dedication and hard work that drives quality from farm to cup.", images: ["/images/news-top-suppliers-2021.jpg"], isVideo: false, sortOrder: 3 },
    { id: "gitesi-cows-2019", category: "Impact", date: "February 28, 2019", title: "Gitesi Coffee Gifts 24 Cows to 24 Vulnerable Families", excerpt: "Our partners at Gitesi Coffee gifted 24 cows to 24 vulnerable families in the community. Their coffee and their leadership — both second to none. Proud to be a partner.", images: ["/images/news-gitesi-cows.jpg"], isVideo: false, sortOrder: 4 },
  ];

  for (const n of news) {
    await prisma.newsItem.upsert({ where: { id: n.id }, create: n, update: n });
  }
  console.log(`✅ Seeded ${news.length} news articles`);

  // ── 4. Site Content (all hardcoded text + images) ────────────────────────────
  const content: Array<{ key: string; value: string; type: string; label: string; page: string; section: string }> = [
    // HOME
    { key: "home.hero.image", value: `${VIBE}/attachments/d422d74b-9964-4ac8-bc9e-beb714224b2f.png`, type: "image", label: "Hero Background Image", page: "home", section: "hero" },
    { key: "home.hero.pill", value: "Rwanda Trading Company", type: "text", label: "Pill Text", page: "home", section: "hero" },
    { key: "home.hero.title", value: "Specialty Coffee from the Heart of Rwanda", type: "text", label: "Hero Title", page: "home", section: "hero" },
    { key: "home.hero.subtitle", value: "Bridging 70,000+ smallholder farmers with the world's most sophisticated roasters through transparency, quality, and impact.", type: "text", label: "Hero Subtitle", page: "home", section: "hero" },
    { key: "home.hero.cta1", value: "Discover Our Story", type: "text", label: "Primary Button", page: "home", section: "hero" },
    { key: "home.hero.cta2", value: "Partner With Us", type: "text", label: "Secondary Button", page: "home", section: "hero" },
    { key: "home.mission.image1", value: `${CDN}/6a26f37419b4ff338be283c7.jpg`, type: "image", label: "Mission Primary Image", page: "home", section: "mission" },
    { key: "home.mission.image2", value: `${CDN}/6a26f2a726c33f70fcc1489f.jpg`, type: "image", label: "Mission Secondary Image", page: "home", section: "mission" },
    { key: "home.mission.eyebrow", value: "Our Mission", type: "text", label: "Eyebrow", page: "home", section: "mission" },
    { key: "home.mission.title", value: "Elevating Rwandan Coffee on the Global Stage", type: "text", label: "Mission Title", page: "home", section: "mission" },
    { key: "home.mission.paragraph1", value: "We are more than an exporter. Rwanda Trading Company is a dedicated partner to both the farming communities who nurture the land and the international roasters seeking exceptional quality.", type: "text", label: "Paragraph 1", page: "home", section: "mission" },
    { key: "home.mission.paragraph2", value: "By operating our 33 washing stations and maintaining direct relationships with over 70,000 smallholder farmers, we ensure traceable, specialty-grade Bourbon Arabica that honors its origin.", type: "text", label: "Paragraph 2", page: "home", section: "mission" },
    { key: "home.mission.bullets", value: JSON.stringify([{ text: "Direct trade transparency" }, { text: "Exceptional Bourbon Arabica" }, { text: "Sustainable farming practices" }]), type: "json", label: "Mission Bullets", page: "home", section: "mission" },
    { key: "home.stat.0.value", value: "70k+", type: "text", label: "Stat 1 Value", page: "home", section: "stats" },
    { key: "home.stat.0.label", value: "Partner Farmers", type: "text", label: "Stat 1 Label", page: "home", section: "stats" },
    { key: "home.stat.1.value", value: "33", type: "text", label: "Stat 2 Value", page: "home", section: "stats" },
    { key: "home.stat.1.label", value: "Washing Stations", type: "text", label: "Stat 2 Label", page: "home", section: "stats" },
    { key: "home.stat.2.value", value: "100%", type: "text", label: "Stat 3 Value", page: "home", section: "stats" },
    { key: "home.stat.2.label", value: "Traceable Lots", type: "text", label: "Stat 3 Label", page: "home", section: "stats" },
    { key: "home.stat.3.value", value: "15+", type: "text", label: "Stat 4 Value", page: "home", section: "stats" },
    { key: "home.stat.3.label", value: "Years of Excellence", type: "text", label: "Stat 4 Label", page: "home", section: "stats" },
    { key: "home.community.image", value: `${VIBE}/assets/52594025-d512-4fd5-9135-a12b268a1a9e.png`, type: "image", label: "Community BG Image", page: "home", section: "community" },
    { key: "home.community.pill", value: "Beyond Coffee", type: "text", label: "Community Pill", page: "home", section: "community" },
    { key: "home.community.title", value: "Rooted in Community", type: "text", label: "Community Title", page: "home", section: "community" },
    { key: "home.community.body", value: "Great coffee is impossible without thriving farmers. We invest in agronomy training, financial literacy, and community infrastructure to ensure coffee remains a sustainable livelihood.", type: "text", label: "Community Body", page: "home", section: "community" },
    { key: "home.community.cta", value: "View Our Impact", type: "text", label: "Community CTA", page: "home", section: "community" },
    // CONTACT
    { key: "contact.address", value: "Kigali, Masoro\nPEZ Phase 1, Rwanda", type: "text", label: "Office Address", page: "contact", section: "details" },
    { key: "contact.email", value: "traffic@rwandatc.com", type: "text", label: "Email", page: "contact", section: "details" },
    { key: "contact.phone", value: "+250 733311300", type: "text", label: "Phone", page: "contact", section: "details" },
    { key: "contact.hero.image", value: `${VIBE}/assets/053f0a6a-5735-432d-8040-d84ccd387edc.png`, type: "image", label: "Hero Image", page: "contact", section: "hero" },
    { key: "contact.hero.title", value: "Get in Touch", type: "text", label: "Title", page: "contact", section: "hero" },
    { key: "contact.hero.subtitle", value: "Whether you are a roaster looking to source exceptional Rwandan coffee, or a partner interested in our impact work, we'd love to hear from you.", type: "text", label: "Subtitle", page: "contact", section: "hero" },
  ];

  for (const c of content) {
    await prisma.siteContent.upsert({ where: { key: c.key }, create: c, update: { value: c.value } });
  }
  console.log(`✅ Seeded ${content.length} content entries`);

  console.log("\n🎉 Seed complete! You can now:\n");
  console.log("   1. Run: npm run dev");
  console.log("   2. Go to: http://localhost:3000/admin/login");
  console.log(`   3. Login with: ${email} / ${password}`);
  console.log("   4. CHANGE YOUR PASSWORD in Settings!\n");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
