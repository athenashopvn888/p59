import { getLiveMenu } from "./lib/liveMenu";
import type { MetadataRoute } from "next";
import { DELIVERY_GUIDE_REGISTRY, DELIVERY_GUIDE_STORE } from "./lib/deliveryGuideRegistry";
import { TIER_CONFIG, CATEGORY_CONFIG } from "./lib/products";
import { SEO_PAGES } from "./lib/seoPages";
import { RESOURCE_PAGES } from "./resources/resourceData";
import { STRAIN_GUIDES } from "./lib/strainGuides";
import { isHiddenCigaretteCategorySlug, isHiddenCigaretteGuide, isHiddenCigaretteProduct, isHiddenResourceSlug, isHiddenSeoSlug } from "./lib/cigaretteGate";
import { loadFleetArticles } from "./lib/fleet/articles";
import { SHOW_CIGARETTES } from "./lib/siteConfig";

// Products come from the same loader as /api/tv-data on every request.
export const dynamic = "force-dynamic";

// ONE product loader (same as /api/tv-data), filled per request by __loadMenuData(). Grok 2026-10-09.
let __menu!: Awaited<ReturnType<typeof getLiveMenu>>;
async function __loadMenuData(): Promise<void> {
  __menu = await getLiveMenu();

}

const BASE = "https://www.planets59.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    await __loadMenuData();
  const now = new Date().toISOString();

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${BASE}/visit`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE}/weed-dispensary-brampton`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${BASE}/hours`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/weed-delivery-brampton`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE}/24-hour-dispensary-torbram`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE}/weed-delivery-torbram`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    ...(SHOW_CIGARETTES ? [{ url: `${BASE}/native-cigarettes-torbram`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.9 }] : []),
    { url: `${BASE}/nicotine-vape-torbram`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/vape-shop-torbram`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${BASE}/weed-dispensary-torbram`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE}/careers/budtender`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/resources/sugar-leaf-vs-fan-leaf`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/resources/how-fine-to-grind-weed`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/resources/what-is-foxtailing-weed`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/resources/what-is-a-pipe-tool`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/resources/cbg-cbn-thcv-label-math`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/resources/how-to-unstick-a-weed-grinder`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];

  const tierPages: MetadataRoute.Sitemap = Object.values(TIER_CONFIG).map((t) => ({
    url: `${BASE}/${t.slug}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.9,
  }));

  const itemPages: MetadataRoute.Sitemap = Object.values(CATEGORY_CONFIG).filter((c) => !isHiddenCigaretteCategorySlug(c.slug)).map((c) => ({
    url: `${BASE}/items/${c.slug}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.8,
  }));

  const flowerPages: MetadataRoute.Sitemap = __menu.flowers.map((f) => ({
    url: `${BASE}/flower/${f.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const itemDetailPages: MetadataRoute.Sitemap = __menu.items.filter((i) => !isHiddenCigaretteProduct(i)).map((i) => ({
    url: `${BASE}/item/${i.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const seoPages: MetadataRoute.Sitemap = SEO_PAGES.filter((page) => !isHiddenSeoSlug(page.slug)).map((page) => ({
    url: `${BASE}/info/${page.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));


  const resourcePages: MetadataRoute.Sitemap = RESOURCE_PAGES.filter((page) => !isHiddenResourceSlug(page.slug)).map((page) => ({
    url: page.slug ? `${BASE}/resources/${page.slug}` : `${BASE}/resources`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: page.slug ? 0.6 : 0.7,
  }));

  const deliveryGuidePages: MetadataRoute.Sitemap = DELIVERY_GUIDE_REGISTRY.filter((guide) => !isHiddenCigaretteGuide(guide)).map((guide) => ({ url: `https://${DELIVERY_GUIDE_STORE.domain}/guides/${guide.slug}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.75 }));
  const strainGuidePages: MetadataRoute.Sitemap = [`${BASE}/guides`, ...STRAIN_GUIDES.map((guide) => `${BASE}/guides/${guide.slug}`)].map((url) => ({ url, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.7 }));
  let fleetArticlePages: MetadataRoute.Sitemap = [];
  try {
    const loaded = await loadFleetArticles();
    if (loaded.ok) {
      const codedSlugs = new Set(RESOURCE_PAGES.map((page) => page.slug));
      fleetArticlePages = loaded.articles.filter((article) => article.slug && !codedSlugs.has(article.slug)).map((article) => ({
        url: `${BASE}/articles/${article.slug}`,
        lastModified: article.publishedAt,
        changeFrequency: "weekly" as const,
        priority: 0.6,
      }));
    }
  } catch {
    fleetArticlePages = [];
  }
  return [...deliveryGuidePages, ...strainGuidePages, ...staticPages, ...tierPages, ...itemPages, ...flowerPages, ...itemDetailPages, ...resourcePages, ...seoPages, ...fleetArticlePages];
}
