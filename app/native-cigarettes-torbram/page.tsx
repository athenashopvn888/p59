import type { Metadata } from "next";
import Link from "next/link";
import { PillarLanding } from "../components/PillarLanding";
import SafeImage from "../components/SafeImage";
import styles from "../components/pillarLanding.module.css";
import { gbpLocation, STORE_ORIGIN } from "../lib/gbp-location";
import { getItemPriceDisplay } from "../lib/itemPricing";
import { JsonLd } from "../lib/jsonLd";
import { getLiveMenu } from "../lib/liveMenu";
import {
  NATIVE_CIG_FAQS,
  NATIVE_CIG_PILLAR,
  PILLAR_PATHS,
  pillarUrl,
} from "../lib/pillarPages";
import pageStyles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: NATIVE_CIG_PILLAR.title },
  description: NATIVE_CIG_PILLAR.description,
  alternates: { canonical: pillarUrl(NATIVE_CIG_PILLAR.path) },
  robots: { index: true, follow: true },
  openGraph: {
    title: NATIVE_CIG_PILLAR.title,
    description: NATIVE_CIG_PILLAR.description,
    url: pillarUrl(NATIVE_CIG_PILLAR.path),
  },
};

export const dynamic = "force-dynamic";

function isCigaretteCategory(category: string | undefined) {
  const key = String(category || "").trim().toUpperCase();
  return key === "CIGARETTE" || key === "CIGARETTES";
}

export default async function NativeCigarettesTorbramPage() {
  const pageUrl = pillarUrl(NATIVE_CIG_PILLAR.path);
  const { items } = await getLiveMenu();
  const cigaretteItems = items.filter((item) => isCigaretteCategory(item.category));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: STORE_ORIGIN },
            {
              "@type": "ListItem",
              position: 2,
              name: "Native Cigarettes Torbram",
              item: pageUrl,
            },
          ],
        }}
      />
      <PillarLanding
        pageUrl={pageUrl}
        currentPath={NATIVE_CIG_PILLAR.path}
        kicker={NATIVE_CIG_PILLAR.kicker}
        h1={NATIVE_CIG_PILLAR.h1}
        lede={NATIVE_CIG_PILLAR.lede}
        faqs={NATIVE_CIG_FAQS}
        faqHeading="FAQ: Native cigarettes Torbram"
        primaryHref={PILLAR_PATHS.cigMenu}
        primaryLabel="Open the cigarette menu"
      >
        <section className={pageStyles.availability} aria-label="Packs and cartons availability">
          <h2 className={styles.sectionTitle}>Packs &amp; Cartons Only</h2>
          <p>
            Cigarette sales at PLANETS 59 are packs and cartons only. There are
            no loose sales. Adults 19+ need valid photo ID. Live names and
            posted prices on this page come from the same store menu that fills{" "}
            <Link href={PILLAR_PATHS.cigMenu}>/items/cigarettes</Link>.
          </p>
        </section>

        <section className={pageStyles.menuSection} aria-labelledby="live-cigarette-menu-heading">
          <h2 id="live-cigarette-menu-heading" className={styles.sectionTitle}>
            Live cigarette packs and cartons — Torbram Unit 59
          </h2>
          <p className={pageStyles.menuIntro}>
            These cards load the current cigarette category from the live store
            menu. Open a card for the item page, or use the full cigarette
            category if a listing is missing here.
          </p>
          {cigaretteItems.length > 0 ? (
            <div className={pageStyles.grid}>
              {cigaretteItems.map((item) => {
                const itemPrice = getItemPriceDisplay(item.price, item.sku);
                return (
                  <Link
                    key={item.sku}
                    href={`/item/${item.slug}`}
                    className={pageStyles.card}
                  >
                    <span className={pageStyles.cardMedia}>
                      {item.image ? (
                        <SafeImage
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className={pageStyles.cardImg}
                        />
                      ) : (
                        <span className={pageStyles.cardPlaceholder}>
                          {item.name[0]}
                        </span>
                      )}
                    </span>
                    <span className={pageStyles.cardBody}>
                      <span className={pageStyles.cardName}>{item.name}</span>
                      {itemPrice.display ? (
                        <span className={pageStyles.cardPrice}>{itemPrice.display}</span>
                      ) : (
                        <span className={pageStyles.cardPrice}>See live menu</span>
                      )}
                    </span>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className={pageStyles.emptyState}>
              <h3>Live cigarette cards are empty right now</h3>
              <p>
                Open the current cigarette category at{" "}
                <Link href={PILLAR_PATHS.cigMenu}>/items/cigarettes</Link> or
                call{" "}
                <a href={`tel:${gbpLocation.phoneIntl}`}>{gbpLocation.phone}</a>{" "}
                before you travel to Unit 59 for a pack or carton.
              </p>
            </div>
          )}
        </section>

        <section>
          <h2 className={styles.sectionTitle}>Visit Unit 59 for packs and cartons</h2>
          <div className={pageStyles.visitCard}>
            <p>
              <strong>{gbpLocation.storeName}</strong>
              <br />
              {gbpLocation.address}
              <br />
              Open 24 hours daily
              <br />
              <a href={`tel:${gbpLocation.phoneIntl}`}>{gbpLocation.phone}</a>
            </p>
            <p>
              Walk in at the Torbram-facing Unit 59 bay any hour. Plaza parking
              faces the numbered units at civic 8500. Airport Road reaches this
              door by Steeles Avenue East, then Torbram Road. Delivery is a
              separate 10 a.m.–10 p.m. courier and is not a 24-hour cigarette
              drop-off. Adults 19+ with valid photo ID.
            </p>
          </div>
        </section>

        <section>
          <h2 className={styles.sectionTitle}>Native cigarettes at the Unit 59 counter</h2>
          <p>
            PLANETS 59 at {gbpLocation.streetAddress} lists Native cigarettes in
            the cigarette category. Neighbours on Torbram Road, Airport Road, and
            Steeles Avenue East can walk in at {gbpLocation.address} any hour —
            open 24 hours daily. This is a retail counter page for adults 19+,
            not a medical page and not a ranking claim.
          </p>
          <p>
            Tobacco and nicotine products are addictive. Bring valid government
            photo ID. Brand names, carton notes, and posted prices can change. Use
            the <Link href={PILLAR_PATHS.cigMenu}>cigarette menu</Link> for
            today’s listings, then confirm at the Torbram counter.
          </p>
        </section>

        <section>
          <h2 className={styles.sectionTitle}>The numbered bay, not the arterial</h2>
          <p>
            After you park in the Torbram-facing lot at civic 8500, walk the
            unit numbers until the bay marked 59. That single counter is the
            only cigarette door this page describes. Airport Road gets you to
            Steeles Avenue East; it does not host a second PLANETS 59 cigarette
            counter. A pin that lands on a neighbouring bay in the same building
            is the wrong door.
          </p>
        </section>

        <section>
          <h2 className={styles.sectionTitle}>How to shop the Torbram cigarette category</h2>
          <p>
            Open the cigarette category first. Listings may include carton-style
            Native smoke names such as BB Lights, BB Full, Canadian Lights,
            Canadian Full, or Canadian Classics Silver when those lines are
            posted. Only trust what the live menu still shows.
          </p>
          <p>
            Keep flower, pre-rolls, edibles, THC vapes, and concentrates on
            separate lists. Nicotine pouches and grabba, when listed, sit on the
            same cigarette category rather than a second neighbourhood LP. Call{" "}
            {gbpLocation.phone} if one carton or brand is the whole reason for
            the trip.
          </p>
        </section>

        <section>
          <h2 className={styles.sectionTitle}>Walk-in hours versus delivery</h2>
          <p>
            Cigarette walk-in is 24 hours at Unit 59. Delivery is a separate 10
            a.m.–10 p.m. courier and is not a 24-hour smoke drop-off. A late-night
            cigarette visit should use the{" "}
            <Link href={PILLAR_PATHS.hours}>24-hour Torbram FAQ</Link> for hours
            truth, then this page for the category path.
          </p>
          <p>
            An older product-card resource still lives at{" "}
            <Link href={PILLAR_PATHS.cigInfo}>Native Cigarettes Brampton</Link>.
            Nicotine vapes stay on the{" "}
            <Link href={PILLAR_PATHS.nicVape}>Torbram nicotine vape page</Link>.
            Neighbourhood weed-dispensary identity stays on the{" "}
            <Link href={PILLAR_PATHS.weedDispensary}>Torbram weed dispensary page</Link>.
          </p>
        </section>
      </PillarLanding>
    </>
  );
}
