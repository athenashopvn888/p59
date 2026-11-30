import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { JsonLd } from "../../lib/jsonLd";
import layoutStyles from "../resources.module.css";
import styles from "./article.module.css";

const TITLE = "Foxtailing Weed: Why Some Buds Grow Spiky Towers (and What That Shape Tells You)";
const CANONICAL = "https://www.planets59.com/resources/what-is-foxtailing-weed";
const DESCRIPTION =
  "Foxtailing weed is a nug with little spires stacked up its sides, like a tiny rock formation.";

const ARTICLE_MARKDOWN = `# Foxtailing Weed: Why Some Buds Grow Spiky Towers (and What That Shape Tells You)

Last checked: 2026-11-25

Most buds look like buds: a rounded cone, maybe a spear. Then one day you open a jar and see a nug with little spires stacked up its sides, like a tiny rock formation. That's **foxtailing weed**, and the name makes sense once you squint. Planets 59 runs it the reference-sheet way: what it is, how to spot it, why growers say it happens, and what the shape doesn't tell you. For adults 19+.

## What is foxtailing?

Foxtailing is when buds grow in stacked, spiky towers of calyxes instead of filling out into one smooth, rounded shape, so the flower looks a bit like a fox's tail. That's the observation, nothing more.

KushScan's cultivation guide calls foxtailing "informal cultivation language, not a precisely standardized botanical diagnosis" and describes it as narrow spires of flower tissue stacking above or around a bud. THCFarmer's grow guide puts it in grower terms: a tower of new calyxes stacking on top of a bud that already looked finished, often with fresh white pistils.

## What does foxtailing mean?

Foxtailing means a bud's outline is built from stacked spires instead of one smooth mass. Here's the quick sheet:

| Feature | Typical bud | Foxtailed bud |
|---|---|---|
| Outline | Rounded cone or spear | Bumpy, with spires or towers |
| Tips | One main point | Several small points, stacked |
| Surface | Fills in as one mass | Looks layered, like steps |
| Where it shows | Whole bud | Whole bud, or only the top |

So when people ask what foxtailing means, the answer is a shape. Four rows, zero verdicts.

## How to spot foxtailing weed in the jar

Dried and trimmed, foxtail buds are easy to pick out once you know the pattern:

1. **Look at the outline.** Spires poking up from the main body of the bud.
2. **Check the tips.** Several small peaks instead of one.
3. **Rotate it.** If the towers repeat all the way around, the shape is part of the bud's build.
4. **Don't confuse it with leaf.** Small leaves sticking out of a bud are something else. Our [sugar leaf vs fan leaf guide](/resources/sugar-leaf-vs-fan-leaf) shows the difference between leaf material and flower.

One line on density, since people ask: a foxtailed bud can look airy or tight, and its outline alone doesn't settle that.

## Why growers say foxtailing happens

Grower sources point to two broad causes. This is grower talk, reported as-is, not a growing guide.

| Cause growers name | What it tends to look like | Source |
|---|---|---|
| Genetics | Spires repeat evenly across the whole plant, lower buds included | Grow Weed Easy; KushScan; THCFarmer |
| Heat or light stress | Spires appear late, mostly on the tops nearest the light or the hottest spot | Grow Weed Easy; KushScan; THCFarmer |

Grow Weed Easy says some cannabis has been bred so that foxtailing is the norm, and in that case the whole bud joins in, so it looks more uniform. It also describes a second type that shows up on the parts of the plant closest to a strong grow light.

A 2025 Wageningen University & Research study (Holweg and colleagues, in Environmental and Experimental Botany) backs up the heat side: in its climate-chamber trial, high temperatures caused abnormal flower clusters to grow on top of older buds. THCFarmer's guide adds that genetic foxtails are common in some sativa-leaning plants.

KushScan makes the key point for anyone holding a jar instead of a grow tent: the two causes aren't mutually exclusive, and a single dried bud rarely reveals which one was at work.

## Is foxtailing bad?

No verdict comes with the shape: foxtailing is an observation about how a bud grew, not a ruling on the jar. KushScan states it directly: foxtailing "is not automatically good or bad, and it does not identify a strain."

What you can observe:

- **Is:** a bud outline with stacked spires.
- **Is:** sometimes a family trait, sometimes a sign of how the grow environment ran.
- **Isn't:** a THC reading. The label prints the numbers.
- **Isn't:** a strain ID. Similar shapes turn up in unrelated plants.
- **Isn't:** a freshness check. Look for the packaging date on the label.

So, is foxtailing weed bad? Not by shape alone. It's a clue about growth, and that's where the information stops.

## Breaking up foxtail buds

Spiky buds break up like any other flower. The towers can make a nug look bigger or lumpier than it is, so take it apart by hand first, then grind as usual. Our guide on [how fine to grind weed](/resources/how-fine-to-grind-weed) covers the rest.

## Foxtail word list

| Term | Meaning |
|---|---|
| Foxtail | One spire or tower on a bud |
| Foxtailing | The pattern of buds growing those spires |
| Calyx | The small pod-like unit growers say the towers are built from (KushScan notes the botanical term is the perigonal bract) |
| Pistils | The hair-like strands; THCFarmer mentions fresh white ones on new towers |

## Quick answers

- **What is foxtailing?** Buds growing stacked, spiky towers, like a fox's tail.
- **What does foxtailing mean?** It describes a bud's shape.
- **Why does it happen?** Growers name genetics, heat or light stress.
- **Is foxtailing bad?** Not automatically. It's an observation, not a grade.

## Spot one? Bring the question

Now you can call out foxtailing weed when you see it, and you know what that spiky shape can and can't tell you. Planets 59 is at 8500 Torbram Rd, Brampton, L6T 5C6. Come by with your plant-anatomy questions. Adults 19+ only.

Bring government-issued photo ID.
`;

const ALLOWED_LINKS = ["/resources/sugar-leaf-vs-fan-leaf", "/resources/how-fine-to-grind-weed"];

function assertArticle(markdown: string) {
  if (!markdown.startsWith("# " + TITLE + "\n")) {
    throw new Error("Article H1 does not match the title.");
  }
  if (!markdown.includes("Last checked: 2026-11-25")) {
    throw new Error("Last checked line is missing.");
  }
  if (DESCRIPTION.length > 155 || !DESCRIPTION.endsWith(".")) {
    throw new Error("Meta description must be one sentence of at most 155 characters.");
  }
  const blob = markdown + "\n" + TITLE + "\n" + DESCRIPTION;
  if (blob.includes("3.5") || blob.toLowerCase().includes("farmers link")) {
    throw new Error("Forbidden copy in the article.");
  }
  const links = [...markdown.matchAll(/\]\(([^)]+)\)/g)].map((match) => match[1]);
  if (links.length !== ALLOWED_LINKS.length || links.some((href, index) => href !== ALLOWED_LINKS[index])) {
    throw new Error("Article links do not match the approved internal links.");
  }
}

assertArticle(ARTICLE_MARKDOWN);

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESCRIPTION,
  mainEntityOfPage: {
    "@type": "WebPage",
    url: CANONICAL,
  },
  url: CANONICAL,
  datePublished: "2026-11-30",
  dateModified: "2026-11-30",
  author: { "@type": "Organization", name: "Planets 59" },
  publisher: { "@type": "Organization", name: "Planets 59" },
};

type Block =
  | { type: "h"; level: number; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; rows: string[][] };

function parseMarkdown(markdown: string): Block[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) {
      index += 1;
      continue;
    }
    const heading = /^(#{1,4})\s+(.+)$/.exec(line);
    if (heading) {
      blocks.push({ type: "h", level: heading[1].length, text: heading[2] });
      index += 1;
      continue;
    }
    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (index < lines.length && lines[index].startsWith("|")) {
        const cells = lines[index].split("|").slice(1, -1).map((cell) => cell.trim());
        const separator = cells.length > 0 && cells.every((cell) => /^:?-+:?$/.test(cell));
        if (!separator) rows.push(cells);
        index += 1;
      }
      blocks.push({ type: "table", rows });
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^[-*]\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^[-*]\s+/, ""));
        index += 1;
      }
      blocks.push({ type: "ul", items });
      continue;
    }
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\d+\.\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\d+\.\s+/, ""));
        index += 1;
      }
      blocks.push({ type: "ol", items });
      continue;
    }
    blocks.push({ type: "p", text: line });
    index += 1;
  }
  return blocks;
}

function inlineMarkdown(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let part = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const token = match[0];
    if (token.startsWith("**")) {
      nodes.push(<strong key={`${keyPrefix}-s${part}`}>{token.slice(2, -2)}</strong>);
    } else {
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (!link || !ALLOWED_LINKS.includes(link[2])) {
        throw new Error("Unexpected article link.");
      }
      nodes.push(
        <a key={`${keyPrefix}-a${part}`} href={link[2]}>
          {link[1]}
        </a>,
      );
    }
    last = match.index + token.length;
    part += 1;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function ArticleBlocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, index) => {
    const key = `block-${index}`;
    if (block.type === "h") {
      if (block.level === 1) return null;
      return <h2 key={key}>{inlineMarkdown(block.text, key)}</h2>;
    }
    if (block.type === "p") {
      return <p key={key}>{inlineMarkdown(block.text, key)}</p>;
    }
    if (block.type === "ul") {
      return (
        <ul key={key}>
          {block.items.map((item, itemIndex) => (
            <li key={`${key}-${itemIndex}`}>{inlineMarkdown(item, `${key}-${itemIndex}`)}</li>
          ))}
        </ul>
      );
    }
    if (block.type === "ol") {
      return (
        <ol key={key}>
          {block.items.map((item, itemIndex) => (
            <li key={`${key}-${itemIndex}`}>{inlineMarkdown(item, `${key}-${itemIndex}`)}</li>
          ))}
        </ol>
      );
    }
    const [header, ...rows] = block.rows;
    return (
      <div key={key} className={styles.tableWrap}>
        <table>
          {header ? (
            <thead>
              <tr>
                {header.map((cell, cellIndex) => (
                  <th key={`${key}-h${cellIndex}`} scope="col">
                    {inlineMarkdown(cell, `${key}-h${cellIndex}`)}
                  </th>
                ))}
              </tr>
            </thead>
          ) : null}
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={`${key}-r${rowIndex}`}>
                {row.map((cell, cellIndex) => (
                  <td key={`${key}-r${rowIndex}-c${cellIndex}`}>{inlineMarkdown(cell, `${key}-c${rowIndex}-${cellIndex}`)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  });
}

export default function WhatIsFoxtailingWeedPage() {
  const blocks = parseMarkdown(ARTICLE_MARKDOWN);
  const heading = blocks.find((block) => block.type === "h" && block.level === 1);
  if (!heading || heading.type !== "h" || heading.text !== TITLE) {
    throw new Error("Visible H1 does not match the title.");
  }
  return (
    <main className={layoutStyles.main}>
      <JsonLd data={articleJsonLd} />
      <Navbar />
      <section className={layoutStyles.hero}>
        <div className={layoutStyles.wrap}>
          <h1>{heading.text}</h1>
        </div>
      </section>
      <article className={styles.body}>
        <ArticleBlocks blocks={blocks.filter((block) => block !== heading)} />
      </article>
      <Footer />
    </main>
  );
}
