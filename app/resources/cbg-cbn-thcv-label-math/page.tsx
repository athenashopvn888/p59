import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { JsonLd } from "../../lib/jsonLd";
import layoutStyles from "../resources.module.css";
import styles from "./article.module.css";

const TITLE = "Minor Cannabinoids by the Numbers: CBG, CBN, THCV and the mg/g Line";
const CANONICAL = "https://www.planets59.com/resources/cbg-cbn-thcv-label-math";
const DESCRIPTION =
  "Labels and menus increasingly print CBG, CBN, THCV and CBC beyond THC and CBD.";

const ARTICLE_MARKDOWN = `# Minor Cannabinoids by the Numbers: CBG, CBN, THCV and the mg/g Line

Last checked: October 25, 2026

THC and CBD get the headlines. But labels and menus increasingly print three- and four-letter codes beyond them: CBG, CBN, THCV, CBC. Collectively, people call them **minor cannabinoids**. Planets 59, 8500 Torbram Rd, Brampton, breaks down the codes and the label math for adults 19+. Numbers first, no hype.

## Minor cannabinoids: the definition

Cannabinoids are compounds produced by the cannabis plant. THC and CBD are the "major" ones because they usually appear in the largest amounts. The rest, present in smaller amounts, are called minor cannabinoids. "Minor" refers to quantity, not importance.

## The code table

| Code | Full name | Note |
|---|---|---|
| CBG | Cannabigerol | Often called a precursor cannabinoid |
| CBN | Cannabinol | Can form as THC ages and oxidises |
| THCV | Tetrahydrocannabivarin | A variant related to THC |
| CBC | Cannabichromene | Another plant cannabinoid |

That's chemistry vocabulary. We're not attaching effects to any of them. Those claims don't belong on cannabis labels or in this article.

## Label math, step by step

Required on every legal label: Total THC and Total CBD. Minor cannabinoids are not on the required list. When they appear, the producer chose to add them.

Units you'll see:
- **mg/g** for dried flower and some extracts (milligrams per gram)
- **%** on some menus (1% = 10 mg/g)
- **mg per unit or package** for edibles and some formats

Worked conversion:
1. Label reads CBG 8 mg/g.
2. 8 mg/g ÷ 10 = 0.8%.
3. For a 3g package: 8 mg/g × 3 g = 24 mg CBG in the package.

Same arithmetic works for any cannabinoid printed in mg/g.

## Is / isn't

**Minor cannabinoids are:**
- Plant compounds present in smaller amounts
- Sometimes printed as optional label info

**They aren't:**
- Required label lines
- A grade or tier
- Evidence of any effect

## Why "Total" matters

Total THC on a label accounts for THCA converting to THC. Minor cannabinoids may be listed in similar "total" or individual forms. Read the exact wording on the package.

## Minor cannabinoids: unit conversion table

Labels and menus mix units. This table converts the common ones.

| mg/g | % | In a 1 g sample | In a 3g package |
|---|---|---|---|
| 1 | 0.1% | 1 mg | 3 mg |
| 5 | 0.5% | 5 mg | 15 mg |
| 10 | 1.0% | 10 mg | 30 mg |
| 20 | 2.0% | 20 mg | 60 mg |

Formula: mg/g × grams = mg in the package. % × 10 = mg/g.

## Acid forms and "Total"

Raw cannabis contains cannabinoid acids: THCA, CBDA, CBGA. Heat converts acids to their neutral forms. That's why Canadian labels print **Total** THC and **Total** CBD: the number accounts for the acid form converting.

Some minor cannabinoids appear in both forms on a lab sheet, for example CBGA and CBG. When a label lists only one, read the exact wording.

## Reading a minor cannabinoid line, step by step

1. Find the cannabinoid code (CBG, CBN, THCV, CBC).
2. Note the unit: mg/g, %, or mg per unit.
3. Convert if needed using the table above.
4. Multiply by net weight for the package total.
5. Remember: it's an optional measurement, not a required line.

## Why CBN numbers can change over time

CBN can form as THC ages and breaks down with heat, light and air. Practical takeaway: store cannabis sealed, cool and dark, and check the packaging date.

## What minor cannabinoid numbers can't tell you

- They don't rank products.
- They don't describe effects.
- They aren't comparable across products if the units differ. Convert first.

## Minor cannabinoids, quick FAQ

**Required on labels?** No. Total THC and Total CBD are.
**Same as terpenes?** No. Terpenes are aroma compounds.
**Why list them at all?** Some producers choose to share more lab data.

## Two-product comparison, worked

Product A: CBG 6 mg/g, net weight 3g. Product B: CBG 0.4%, net weight 7 g.
1. Convert B: 0.4% × 10 = 4 mg/g.
2. A total: 6 × 3 = 18 mg CBG.
3. B total: 4 × 7 = 28 mg CBG.
4. Per gram, A lists more. Per package, B lists more.

Same data, two answers, depending on the question. That's why units and net weight both matter. Neither result is a ranking or an effect.

## Keep going

Plan a stop on the [visit page](/visit), read more reference notes in the [guides](/guides), or find store details on the [Torbram weed dispensary](/weed-dispensary-torbram) page.

Minor cannabinoids: smaller amounts, optional label lines, simple math. Planets 59 is for adults 19 and over. Staff ask for ID from anyone who looks under 25.
`;

const ALLOWED_LINKS = ["/visit", "/guides", "/weed-dispensary-torbram"];

function assertArticle(markdown: string) {
  if (!markdown.startsWith("# " + TITLE + "\n")) {
    throw new Error("Article H1 does not match the title.");
  }
  if (!markdown.includes("Last checked: October 25, 2026")) {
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
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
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

export default function CbgCbnThcvLabelMathPage() {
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
