/**
 * Delivery menu for this store only.
 * A non-empty, well-formed, priced catalog for this store is the menu.
 * A count floor of 50 rejected the live 49-product catalog.
 * A failed fetch or an unusable payload keeps the last good menu in this
 * process, then the shipped snapshot. The page does not switch to an
 * unavailable notice.
 */

export const DELIVERY_STORE_ID = "P59";
export const DELIVERY_CATALOG_URL = "https://milestone-1-demo.vercel.app/api/catalog?store=P59";

type CacheSlot = { products: unknown[] };

const memory = globalThis as typeof globalThis & { __p59DeliveryLastGood?: CacheSlot };

export function resetDeliveryCatalogCache(): void {
  memory.__p59DeliveryLastGood = undefined;
}

function readSaved<T>(): T[] | null {
  const products = memory.__p59DeliveryLastGood?.products;
  return Array.isArray(products) && products.length > 0 ? (products as T[]) : null;
}

function remember<T>(products: T[]): void {
  if (products.length > 0) memory.__p59DeliveryLastGood = { products };
}

function isPricedProduct(entry: unknown): boolean {
  if (!entry || typeof entry !== "object") return false;
  const product = entry as {
    publicProductId?: unknown;
    name?: unknown;
    tier?: unknown;
    images?: unknown;
    priceOptions?: unknown;
  };
  if (typeof product.publicProductId !== "string" || product.publicProductId.length === 0) return false;
  if (typeof product.name !== "string" || product.name.trim().length === 0) return false;
  if (typeof product.tier !== "string" || product.tier.length === 0) return false;
  if (!Array.isArray(product.images)) return false;
  if (!Array.isArray(product.priceOptions) || product.priceOptions.length === 0) return false;
  return product.priceOptions.every((option) => {
    if (!option || typeof option !== "object") return false;
    const price = (option as { price?: unknown }).price;
    return typeof price === "number" && Number.isFinite(price);
  });
}

export function validDeliveryProducts<T>(raw: unknown): T[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((entry): entry is T => isPricedProduct(entry));
}

export function resolveDeliveryCatalog<T>(input: {
  status: number;
  data: Record<string, unknown> | null;
  snapshot: readonly T[];
  saved: readonly T[] | null;
}): { products: T[]; remember: boolean } {
  const keep = () => {
    if (input.saved && input.saved.length > 0) return { products: [...input.saved], remember: false };
    return { products: [...input.snapshot], remember: false };
  };
  const { status, data } = input;
  if (!data || data.code === "STORE_NOT_FOUND" || status < 200 || status >= 300 || data.ok === false) return keep();
  if (data.storeId !== DELIVERY_STORE_ID) return keep();
  const products = validDeliveryProducts<T>(data.products);
  if (products.length === 0) return keep();
  return { products, remember: true };
}

function warnFallback(hasSaved: boolean): void {
  console.warn(hasSaved
    ? "[delivery] catalog fetch failed; serving the last good menu"
    : "[delivery] catalog fetch failed; serving the shipped menu");
}

/** Server loader. Never throws. A bad read returns the last good menu, or the shipped snapshot. */
export async function getDeliveryCatalog<T>(snapshot: readonly T[], fetchImpl: typeof fetch = fetch): Promise<T[]> {
  const saved = readSaved<T>();
  let status = 0;
  let data: Record<string, unknown> | null = null;
  try {
    const init: RequestInit = { signal: AbortSignal.timeout(15000) };
    if (process.env.NEXT_RUNTIME) Object.assign(init, { next: { revalidate: 300 } });
    const response = await fetchImpl(DELIVERY_CATALOG_URL, init);
    status = response.status;
    try {
      data = JSON.parse(await response.text()) as Record<string, unknown>;
    } catch {
      data = null;
    }
  } catch {
    warnFallback(Boolean(saved && saved.length > 0));
    return saved && saved.length > 0 ? [...saved] : [...snapshot];
  }
  const decided = resolveDeliveryCatalog({ status, data, snapshot, saved });
  if (decided.remember) remember(decided.products);
  else warnFallback(Boolean(saved && saved.length > 0));
  return decided.products;
}
