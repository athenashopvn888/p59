import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

const page = read("app/native-cigarettes-torbram/page.tsx");
const pillars = read("app/lib/pillarPages.ts");
const sitemap = read("app/sitemap.ts");
const home = read("app/HomePage.tsx");
const footer = read("app/components/Footer.tsx");
const chrome = read("app/components/PillarLanding.tsx");

test("Torbram cigarette LP keeps URL, title, H1, and canonical", () => {
  assert.match(pillars, /path: PILLAR_PATHS\.nativeCig/);
  assert.match(pillars, /title: "Native Cigarettes on Torbram \| PLANETS 59"/);
  assert.match(pillars, /h1: "Native Cigarettes at PLANETS 59 on Torbram"/);
  assert.match(page, /canonical: pillarUrl\(NATIVE_CIG_PILLAR\.path\)/);
  assert.match(page, /h1=\{NATIVE_CIG_PILLAR\.h1\}/);
});

test("live cigarette grid uses the store menu loader and item links", () => {
  assert.match(page, /getLiveMenu/);
  assert.match(page, /CIGARETTE/);
  assert.match(page, /CIGARETTES/);
  assert.match(page, /\/item\/\$\{item\.slug\}/);
  assert.match(page, /PILLAR_PATHS\.cigMenu/);
  assert.match(page, /Packs &amp; Cartons Only/);
  assert.match(page, /no loose sales/);
  assert.match(page, /8500 Torbram Rd Unit 59|gbpLocation\.address/);
  assert.match(page, /tel:\$\{gbpLocation\.phoneIntl\}/);
  assert.match(page, /Open 24 hours daily/);
  assert.doesNotMatch(page, /single cigarette|loose cigarette sales/i);
});

test("FAQPage stays on PillarLanding and BreadcrumbList is added once", () => {
  assert.match(chrome, /faqPageJsonLd\(faqs, pageUrl\)/);
  assert.match(page, /NATIVE_CIG_FAQS/);
  assert.match(page, /"@type": "BreadcrumbList"/);
  assert.match(page, /name: "Home"/);
  assert.match(page, /name: "Native Cigarettes Torbram"/);
  assert.equal((page.match(/FAQPage/g) ?? []).length, 0);
  assert.match(pillars, /Are cigarette sales at PLANETS 59 on Torbram packs and cartons only\?/);
  assert.match(pillars, /What are the hours and street address for Native cigarettes at Unit 59\?/);
  assert.match(pillars, /Where do live cigarette pack and carton prices on this Torbram page come from\?/);
  assert.match(pillars, /Do adults need photo ID to buy cigarette packs and cartons at Unit 59\?/);
  assert.match(pillars, /Can I walk in 24 hours, or ask about delivery, for cigarette packs and cartons from Torbram Road\?/);
});

test("sitemap, homepage, and footer still point at the Torbram cigarette LP", () => {
  assert.match(sitemap, /\$\{BASE\}\/native-cigarettes-torbram/);
  assert.match(sitemap, /priority: 0\.9/);
  assert.match(home, /slug: "native-cigarettes-torbram"/);
  assert.match(footer, /href="\/native-cigarettes-torbram"/);
});
