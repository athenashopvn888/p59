import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, test } from "node:test";
import { getDeliveryCatalog, resetDeliveryCatalogCache, resolveDeliveryCatalog } from "../app/lib/deliveryCatalog.ts";

const STORE = "P59";

function product(id: string) {
  return {
    publicProductId: id,
    name: `Strain ${id}`,
    tier: "Exotics",
    images: [`https://example.test/${id}.webp`],
    priceOptions: [{ key: "weight_28g", label: "28g", price: 100 }],
  };
}

function catalog(count: number, extra: Record<string, unknown> = {}) {
  return {
    ok: true,
    storeId: STORE,
    versionId: "fl-20261125000032-203af103",
    importedAt: "2026-11-25T00:00:13.239Z",
    products: Array.from({ length: count }, (_, index) => product(`p${index + 1}`)),
    ...extra,
  };
}

function mockFetch(body: unknown, status = 200) {
  return async () => new Response(typeof body === "string" ? body : JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

test("a 49-product same-store catalog is the live menu", () => {
  const snapshot = [product("snapshot")];
  const decided = resolveDeliveryCatalog({ status: 200, data: catalog(49), snapshot, saved: null });
  assert.equal(decided.remember, true);
  assert.equal(decided.products.length, 49);
  assert.equal(decided.products[0]?.publicProductId, "p1");
  assert.equal(decided.products[48]?.publicProductId, "p49");
});

describe("delivery catalog cache", { concurrency: 1 }, () => {
  test("a failed fetch keeps the last good menu, otherwise the shipped snapshot", async () => {
    resetDeliveryCatalogCache();
    const snapshot = [product("snapshot")];
    try {
      const live = await getDeliveryCatalog(snapshot, mockFetch(catalog(49)) as typeof fetch);
      assert.equal(live.length, 49);
      assert.equal(live[0]?.publicProductId, "p1");

      const kept = await getDeliveryCatalog(snapshot, (async () => {
        throw new Error("network");
      }) as typeof fetch);
      assert.equal(kept.length, 49);
      assert.equal(kept[0]?.publicProductId, "p1");

      resetDeliveryCatalogCache();
      const shipped = await getDeliveryCatalog(snapshot, (async () => {
        throw new Error("network");
      }) as typeof fetch);
      assert.equal(shipped.length, 1);
      assert.equal(shipped[0]?.publicProductId, "snapshot");
    } finally {
      resetDeliveryCatalogCache();
    }
  });

  test("an unusable payload does not replace the last good menu", async () => {
    resetDeliveryCatalogCache();
    const snapshot = [product("snapshot")];
    try {
      await getDeliveryCatalog(snapshot, mockFetch(catalog(49)) as typeof fetch);
      const wrongStore = await getDeliveryCatalog(snapshot, mockFetch(catalog(49, { storeId: "OTHER" })) as typeof fetch);
      assert.equal(wrongStore.length, 49);
      assert.equal(wrongStore[0]?.publicProductId, "p1");

      const empty = await getDeliveryCatalog(snapshot, mockFetch(catalog(0)) as typeof fetch);
      assert.equal(empty.length, 49);

      const broken = await getDeliveryCatalog(snapshot, mockFetch("{not json") as typeof fetch);
      assert.equal(broken.length, 49);
    } finally {
      resetDeliveryCatalogCache();
    }
  });
});

test("the delivery loader no longer rejects a catalog under 50 products", () => {
  const loader = readFileSync("app/lib/deliveryCatalog.ts", "utf8");
  const component = readFileSync("app/delivery/DeliveryCatalog.tsx", "utf8");
  const page = readFileSync("app/delivery/page.tsx", "utf8");
  assert.match(loader, /api\/catalog\?store=P59/);
  assert.match(page, /getDeliveryCatalog/);
  assert.doesNotMatch(`${loader}\n${component}`, /MIN_PRODUCTS|>=\s*50/);
  assert.match(page, /Weed Delivery Brampton \| PLANETS 59/);
  assert.match(page, /planets59\.com\/weed-delivery-brampton/);
});
