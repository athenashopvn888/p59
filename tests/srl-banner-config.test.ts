import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  HIDDEN_SRL_BANNER_CONFIG,
  resolveSixRedLeafBannerConfig,
  SRL_DEFAULT_HREF,
  SRL_STORE_IDS,
} from "../app/lib/sixRedLeafBannerConfig.ts";

test("banner stays hidden until config explicitly enables it", () => {
  assert.equal(HIDDEN_SRL_BANNER_CONFIG.visible, false);
  assert.equal(resolveSixRedLeafBannerConfig(null).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: false }]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: "true" }]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{}]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: "P59" }]).visible, false);
});

test("banner shows only when enabled and this store is not disabled", () => {
  const shown = resolveSixRedLeafBannerConfig(
    [{ enabled: true, disabled_stores: [], href: "https://example.com/srl", desktop_image: "https://cdn.example/d.webp", mobile_image: " https://cdn.example/m.webp " }],
    SRL_STORE_IDS,
  );
  assert.equal(shown.visible, true);
  assert.equal(shown.href, "https://example.com/srl");
  assert.equal(shown.desktopImage, "https://cdn.example/d.webp");
  assert.equal(shown.mobileImage, "https://cdn.example/m.webp");

  const defaults = resolveSixRedLeafBannerConfig([{ enabled: true }]);
  assert.equal(defaults.visible, true);
  assert.equal(defaults.href, SRL_DEFAULT_HREF);
  assert.equal(defaults.desktopImage, null);
  assert.equal(defaults.mobileImage, null);

  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: ["p59"] }]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: ["OTHER"] }]).visible, true);
});

test("banner component and hook default to hidden", () => {
  const hook = readFileSync("app/components/useSixRedLeafBannerConfig.ts", "utf8");
  const banner = readFileSync("app/components/SixRedLeafTopBanner.tsx", "utf8");
  assert.match(hook, /HIDDEN_SRL_BANNER_CONFIG/);
  assert.doesNotMatch(hook, /visible:\s*true/);
  assert.match(banner, /if \(hidden \|\| !srl\.visible\) return null;/);
});
