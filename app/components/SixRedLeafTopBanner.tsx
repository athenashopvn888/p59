'use client';

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import styles from "./SixRedLeafTopBanner.module.css";
import { useSixRedLeafBannerConfig } from "./useSixRedLeafBannerConfig";

const IMAGE_ALT = "Native cigarette carton delivery Toronto - Six Red Leaf (Sponsored)";
const LINK_LABEL = "SixRedLeaf Smoke Shop - Native Smoke Delivery (Sponsored)";

function isTvBoardPath(pathname: string | null): boolean {
  if (!pathname) return false;
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return path === "/tv" || path === "/tv2" || path.startsWith("/tv/") || path.startsWith("/tv2/");
}

const NAV_CLEARANCE_MIN_PX = 80;

function collapseTopClearance(el: HTMLElement) {
  const style = window.getComputedStyle(el);
  const marginTop = Number.parseFloat(style.marginTop) || 0;
  const paddingTop = Number.parseFloat(style.paddingTop) || 0;
  if (marginTop >= NAV_CLEARANCE_MIN_PX) el.style.marginTop = "16px";
  if (paddingTop >= NAV_CLEARANCE_MIN_PX) el.style.paddingTop = "24px";
  return { marginTop, paddingTop };
}

function collapseLeftoverNavClearance(banner: HTMLElement) {
  const parent = banner.parentElement;
  if (parent) {
    const parentPad = Number.parseFloat(window.getComputedStyle(parent).paddingTop) || 0;
    if (parentPad >= NAV_CLEARANCE_MIN_PX) parent.style.paddingTop = "0px";
  }

  let next = banner.nextElementSibling as HTMLElement | null;
  while (next) {
    if (next.hasAttribute("data-cigarette-seasonal-wrap") || next.tagName === "SCRIPT" || next.tagName === "STYLE") {
      next = next.nextElementSibling as HTMLElement | null;
      continue;
    }
    const applied = collapseTopClearance(next);
    if (applied.marginTop < NAV_CLEARANCE_MIN_PX && applied.paddingTop < NAV_CLEARANCE_MIN_PX) {
      const child = next.firstElementChild as HTMLElement | null;
      if (child) collapseTopClearance(child);
    }
    break;
  }
}

export default function SixRedLeafTopBanner() {
  const pathname = usePathname();
  const wrapRef = useRef<HTMLElement>(null);
  const srl = useSixRedLeafBannerConfig();
  const hidden = isTvBoardPath(pathname);

  useLayoutEffect(() => {
    if (hidden) return;
    const banner = wrapRef.current;
    if (!banner) return;
    collapseLeftoverNavClearance(banner);
  }, [hidden, pathname]);

  if (hidden || !srl.visible) return null;

  return (
    <aside ref={wrapRef} className={styles.wrap} data-sixredleaf-top-banner="" aria-label={LINK_LABEL}>
      <a
        className={styles.link}
        href={srl.href}
        target="_blank"
        rel="sponsored noopener noreferrer"
        aria-label={LINK_LABEL}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={`${styles.image} ${styles.desktop}`}
          src={srl.desktopImage ?? "/images/sixredleaf-delivery-desktop.webp"}
          alt={IMAGE_ALT}
          width={1440}
          height={480}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={`${styles.image} ${styles.mobile}`}
          src={srl.mobileImage ?? "/images/sixredleaf-delivery-mobile.webp"}
          alt={IMAGE_ALT}
          width={800}
          height={800}
        />
      </a>
    </aside>
  );
}
